// Codex's sessions, against a stand-in for its app-server on a Unix socket.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import type { CodexUsage, HookEvent, SessionInfo, TranscriptEntry } from "@gasho/protocol";
import { WebSocketServer, type WebSocket } from "ws";
import { CODEX_INSTRUCTIONS } from "../src/agent-worktrees.ts";
import { CodexConnectionClosed, CodexRpc, CodexRpcError } from "../src/codex-rpc.ts";
import { CodexSessions } from "../src/codex-sessions.ts";

const THREAD = "thread-1";
/** What Gasho adds to the threads it starts, where the person has no developer instructions. */
const GASHO = { developerInstructions: CODEX_INSTRUCTIONS };

interface Call {
  method: string;
  params: Record<string, unknown>;
}

type Handler = (params: Record<string, unknown>) => unknown;

/** Answers what gasho-daemon asks, and says what the test tells it to. */
class FakeAppServer {
  calls: Call[] = [];
  answers: { id: unknown; result?: unknown; error?: unknown }[] = [];
  clients = new Set<WebSocket>();
  handlers = new Map<string, Handler>();
  status: Record<string, unknown> = { type: "idle" };
  private http: http.Server;
  private wss: WebSocketServer;
  readonly socket: string;

  constructor(socket: string) {
    this.socket = socket;
    this.http = http.createServer();
    this.wss = new WebSocketServer({ server: this.http });
    this.wss.on("connection", (ws) => {
      this.clients.add(ws);
      ws.on("close", () => this.clients.delete(ws));
      ws.on("message", (data) => this.onMessage(ws, JSON.parse(String(data)) as Record<string, unknown>));
    });
  }

  listen(): Promise<void> {
    return new Promise((resolve) => this.http.listen(this.socket, resolve));
  }

  close(): Promise<void> {
    for (const c of this.clients) c.terminate();
    this.wss.close();
    return new Promise((resolve) => this.http.close(() => resolve()));
  }

  private onMessage(ws: WebSocket, m: Record<string, unknown>): void {
    if (typeof m.method !== "string") {
      this.answers.push({ id: m.id, result: m.result, error: m.error });
      return;
    }
    if (m.id === undefined) return;
    const params = (m.params ?? {}) as Record<string, unknown>;
    this.calls.push({ method: m.method, params });
    try {
      ws.send(JSON.stringify({ id: m.id, result: this.answer(m.method, params) }));
    } catch (e) {
      ws.send(JSON.stringify({ id: m.id, error: { code: -32600, message: (e as Error).message } }));
    }
  }

  private answer(method: string, params: Record<string, unknown>): unknown {
    const handler = this.handlers.get(method);
    if (handler) return handler(params);
    const thread = { id: params.threadId ?? THREAD, cwd: params.cwd ?? "/work", status: this.status, name: null, createdAt: 100, updatedAt: 200 };
    switch (method) {
      case "thread/start":
      case "thread/resume":
        return { thread, model: "gpt-test", modelProvider: "test-provider", reasoningEffort: "medium" };
      case "config/read":
        return { config: { model: "gpt-test", model_provider: "test-provider" } };
      case "model/list":
        return { data: [] };
      case "turn/start":
        return { turn: { id: `turn-${this.called("turn/start").length}`, status: "inProgress" } };
      case "thread/turns/list":
        return { data: [], nextCursor: null };
      case "thread/items/list":
        return { data: [], nextCursor: null };
      default:
        return {};
    }
  }

  called(method: string): Call[] {
    return this.calls.filter((c) => c.method === method);
  }

  notify(method: string, params: Record<string, unknown>): void {
    for (const c of this.clients) c.send(JSON.stringify({ method, params: { threadId: THREAD, ...params } }));
  }

  ask(id: string | number, method: string, params: Record<string, unknown>): void {
    for (const c of this.clients) c.send(JSON.stringify({ id, method, params: { threadId: THREAD, ...params } }));
  }

  dropClients(): void {
    for (const c of this.clients) c.terminate();
  }
}

async function until(what: string, ok: () => boolean, ms = 5000): Promise<void> {
  const end = Date.now() + ms;
  while (!ok()) {
    if (Date.now() > end) throw new Error(`timed out waiting: ${what}`);
    await new Promise((r) => setTimeout(r, 5));
  }
}

async function setup(t: TestContext) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-codex-"));
  const server = new FakeAppServer(path.join(dir, "s.sock"));
  const events: HookEvent[] = [];
  const appended: TranscriptEntry[] = [];
  const usages: CodexUsage[] = [];
  const file = path.join(dir, "codex-threads.json");
  const days = new Map<string, Map<string, number>>();
  const folder = { describe: async (): Promise<Partial<SessionInfo>> => ({ gitBranch: "main" }) };
  const make = () =>
    new CodexSessions({
      file,
      version: "0.0.0",
      startServer: async () => server.socket,
      describe: (_cwd) => folder.describe(),
      changed: () => undefined,
      event: (e) => events.push(e),
      append: (_id, entries) => appended.push(...entries),
      tokens: (id, counted) => void days.set(id, counted),
      usage: (u) => usages.push(u),
      log: () => undefined,
    });
  t.after(async () => {
    await server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  await server.listen();
  const sessions = make();
  const info = (s: CodexSessions = sessions): SessionInfo => {
    const found = s.sessions()[0];
    assert.ok(found);
    return found;
  };
  return { dir, server, sessions, events, appended, usages, days, file, folder, make, info, named: (name: string) => events.filter((e) => e.event === name) };
}

test("losing the reply to a Codex turn with a model switch leaves its outcome unknown", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-codex-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const starts: Record<string, unknown>[] = [];
  t.mock.method(CodexRpc, "connect", async () => ({
    open: true,
    async request(method: string, params: Record<string, unknown>) {
      switch (method) {
        case "thread/start":
          return { thread: { id: THREAD, status: { type: "idle" } }, model: "gpt-test" };
        case "model/list":
          return { data: [{ model: "gpt-pro", displayName: "Test Pro", supportedReasoningEfforts: [{ reasoningEffort: "deep" }] }] };
        case "turn/start":
          starts.push(params);
          throw new CodexConnectionClosed("Codex との接続が切れました。");
        default:
          assert.fail(method);
      }
    },
  }));
  const sessions = new CodexSessions({
    file: path.join(dir, "threads.json"), version: "test", startServer: async () => path.join(dir, "unused.sock"),
    describe: async () => ({}), changed: () => {}, event: () => {}, append: () => {}, tokens: () => {}, usage: () => {}, log: () => {},
  });
  await sessions.launch("/work", undefined);
  await until("model catalog", () => sessions.sessions()[0]?.agentConfig !== undefined);

  const result = await sessions.input(THREAD, "送った発言", { model: "gpt-pro", effort: "deep" });
  assert.deepEqual(result, { ok: false, unknown: true });
  assert.deepEqual(starts, [{
    threadId: THREAD, model: "gpt-pro", effort: "deep", input: [{ type: "text", text: "送った発言", text_elements: [] }],
  }]);
  assert.equal(sessions.waitingInputs(), 0);
  assert.equal(sessions.sessions()[0]?.agentConfig?.model?.current, "gpt-test");
});

test("the developer instructions the person set stay, before Gasho's", async (t) => {
  const { server, sessions } = await setup(t);
  server.handlers.set("config/read", () => ({ config: { developer_instructions: "利用者の指示" } }));
  await sessions.launch("/work", undefined);
  assert.equal(server.called("thread/start")[0]?.params.developerInstructions, `利用者の指示\n\n${CODEX_INSTRUCTIONS}`);
});

test("without the person's configuration, no developer instructions are given: they would replace theirs", async (t) => {
  const { server, sessions } = await setup(t);
  server.handlers.set("config/read", () => {
    throw new Error("cannot read the configuration");
  });
  await sessions.launch("/work", undefined);
  assert.deepEqual(server.called("thread/start")[0]?.params, { cwd: "/work" });
});

test("a session starts with its folder and what Gasho adds, and shows as a session of Codex", async (t) => {
  const { server, sessions, info } = await setup(t);
  const { sessionId: id } = await sessions.launch("/work", "調査");
  assert.equal(id, THREAD);
  assert.deepEqual(server.called("thread/start")[0]?.params, { cwd: "/work", ...GASHO });
  assert.deepEqual(server.called("thread/name/set")[0]?.params, { threadId: THREAD, name: "調査" });
  const s = info();
  assert.equal(s.agent, "codex");
  assert.equal(s.status, "idle");
  assert.equal(s.managed, true);
  assert.equal(s.rcMode, "none");
  assert.equal(s.model, "gpt-test");
  assert.equal(s.name, "調査");
  assert.equal(s.title, "調査");
  assert.equal(s.gitBranch, "main");
  assert.equal(s.pid, undefined);
});

test("Codex starts the thread with advertised model and effort, and can fall back to its own defaults", { timeout: 5000 }, async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-codex-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  let finishInitialList!: () => void;
  const initialList = new Promise<void>((resolve) => { finishInitialList = resolve; });
  let modelIds = ["gpt-test", "gpt-pro"];
  let lists = 0;
  const starts: Record<string, unknown>[] = [];
  t.mock.method(CodexRpc, "connect", async () => ({
    open: true,
    async request(method: string, params: Record<string, unknown>) {
      switch (method) {
        case "config/read":
          return { config: { model: "gpt-test", model_provider: "test-provider" } };
        case "model/list":
          lists++;
          await initialList;
          return { data: modelIds.map((model) => ({
            model, displayName: model, isDefault: model === "gpt-test",
            supportedReasoningEfforts: [{ reasoningEffort: "deep" }],
          })) };
        case "thread/start":
          starts.push(params);
          if (params.model === "gpt-test") throw new CodexRpcError("model rejected", -32602);
          return {
            thread: { id: `thread-${starts.length}`, status: { type: "idle" } },
            model: params.model ?? "gpt-test", modelProvider: "test-provider",
            reasoningEffort: (params.config as { model_reasoning_effort?: string } | undefined)?.model_reasoning_effort ?? "medium",
          };
        default:
          assert.fail(method);
      }
    },
  }));
  const sessions = new CodexSessions({
    file: path.join(dir, "threads.json"), version: "test", startServer: async () => path.join(dir, "unused.sock"),
    describe: async () => ({}), changed: () => {}, event: () => {}, append: () => {}, tokens: () => {}, usage: () => {}, log: () => {},
  });
  const config = () => sessions.sessions()[0]?.agentConfig;

  // With defaults, a launch before the list is read waits for it: what the list does not have is not passed on.
  const launching = sessions.launch("/work", undefined, { model: "gpt-gone", effort: "deep" });
  await until("the list asked for", () => lists === 1);
  await new Promise((r) => setImmediate(r));
  assert.equal(starts.length, 0);
  assert.equal(sessions.launchCatalog, undefined);
  finishInitialList();
  assert.match((await launching).warning ?? "", /既定のモデル（gpt-gone）.*候補にありません/);
  assert.equal(lists, 1);
  assert.deepEqual(starts[0], { cwd: "/work", ...GASHO, config: { model_reasoning_effort: "deep" } });

  const listed = await sessions.launch("/work", undefined, { model: "gpt-pro", effort: "deep" });
  assert.equal(listed.warning, undefined);
  assert.deepEqual(starts[1], { cwd: "/work", ...GASHO, model: "gpt-pro", config: { model_reasoning_effort: "deep" } });
  await until("configured effort", () => config()?.effort?.current === "deep");
  assert.equal(config()?.model?.current, "gpt-test");

  await until("launch catalog", () => sessions.launchCatalog !== undefined);
  const launchModelIds = () => sessions.launchCatalog?.model?.options.map((m) => m.id);
  assert.deepEqual(launchModelIds(), ["gpt-test", "gpt-pro"]);
  modelIds = ["gpt-test", "gpt-new"];
  await sessions.refreshLaunchCatalog();
  assert.equal(lists, 2);
  assert.deepEqual(launchModelIds(), ["gpt-test", "gpt-new"]);

  const unavailable = await sessions.launch("/work", undefined, { model: "gpt-pro", effort: "unknown" });
  assert.match(unavailable.warning ?? "", /既定のモデル（gpt-pro）.*候補にありません/);
  assert.match(unavailable.warning ?? "", /既定の Effort（unknown）.*候補にありません/);
  assert.deepEqual(starts[2], { cwd: "/work", ...GASHO });

  const rejected = await sessions.launch("/work", undefined, { model: "gpt-test" });
  assert.match(rejected.warning ?? "", /model rejected/);
  assert.deepEqual(starts.slice(-2), [
    { cwd: "/work", ...GASHO, model: "gpt-test" }, { cwd: "/work", ...GASHO },
  ]);
});

test("Codex lists page-by-page, validates Effort per model and sends overrides only when picked", async (t) => {
  const { server, sessions, info } = await setup(t);
  const listed = (model: string, displayName: string, defaultReasoningEffort: string, options: string[]) => ({
    id: `catalog-${model}`, model, displayName, description: "", isDefault: model === "gpt-test", hidden: false,
    defaultReasoningEffort, supportedReasoningEfforts: options.map((reasoningEffort) => ({ reasoningEffort, description: reasoningEffort })),
  });
  server.handlers.set("model/list", ({ cursor }) => cursor
    ? { data: [listed("gpt-pro", "Test Pro", "balanced", ["balanced", "maximum"])] }
    : {
      data: [listed("gpt-test", "Test Standard", "medium", ["medium"]), { ...listed("gpt-hidden", "Hidden", "medium", ["medium"]), hidden: true }],
      nextCursor: "next",
    });
  await sessions.launch("/work", undefined);
  const config = () => info().agentConfig;
  await until("model catalog", () => config() !== undefined);
  assert.deepEqual(server.called("model/list").map((c) => c.params), [{ modelProvider: "test-provider" }, { modelProvider: "test-provider", cursor: "next" }]);
  assert.deepEqual(config()?.model?.options.map((m) => [m.id, m.name, m.isDefault]), [
    ["gpt-test", "Test Standard", true], ["gpt-pro", "Test Pro", false],
  ]);
  assert.equal(config()?.model?.current, "gpt-test");
  assert.equal(config()?.effort?.current, "medium");
  // Gasho refuses these itself: they are not said to be Codex's refusal.
  assert.deepEqual(await sessions.input(THREAD, "bad model", { model: "gpt-hidden" }), { ok: false, error: "指定したモデルは選べません。" });
  assert.deepEqual(await sessions.input(THREAD, "bad effort", { model: "gpt-pro", effort: "medium" }), { ok: false, error: "このモデルでは指定した Effort を選べません。" });
  assert.equal(server.called("turn/start").length, 0);
  server.handlers.set("turn/start", () => { throw new Error("model is unavailable"); });
  const refused = await sessions.input(THREAD, "rejected", { model: "gpt-pro", effort: "maximum" });
  assert.equal(refused.ok, false);
  assert.match(refused.error ?? "", /model is unavailable/);
  assert.equal(config()?.model?.current, "gpt-test");
  assert.equal(info().pendingInputs, undefined);

  server.handlers.delete("turn/start");
  assert.equal((await sessions.input(THREAD, "switched", { model: "gpt-pro" })).ok, true);
  assert.equal(config()?.model?.current, "gpt-pro");
  assert.equal(config()?.effort?.current, "balanced");
  assert.equal((await sessions.input(THREAD, "too early", { effort: "maximum" })).ok, false);
  server.notify("turn/completed", { turn: { id: "turn-2", status: "completed" } });
  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("idle after model change", () => info().status === "idle");
  assert.equal((await sessions.input(THREAD, "effort only", { effort: "maximum" })).ok, true);
  assert.equal(config()?.effort?.current, "maximum");
  server.notify("turn/completed", { turn: { id: "turn-3", status: "completed" } });
  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("idle after effort change", () => info().status === "idle");
  assert.equal((await sessions.input(THREAD, "next turn")).ok, true);
  assert.deepEqual(server.called("turn/start").map((c) => [c.params.model, c.params.effort]), [
    ["gpt-pro", "maximum"], ["gpt-pro", "balanced"], [undefined, "maximum"], [undefined, undefined],
  ]);
});

test("a thread's status follows what Codex says, and the name Codex gives it is taken", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  server.notify("thread/status/changed", { status: { type: "active", activeFlags: ["waitingOnApproval"] } });
  await until("waiting", () => info().status === "waiting");
  server.notify("thread/name/updated", { threadName: "テストの追加" });
  await until("named", () => info().name === "テストの追加");
  assert.equal(info().title, "テストの追加");
});

test("an input to an idle session starts a turn; while it works, inputs wait and go one at a time", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  assert.deepEqual(await sessions.input(THREAD, "1つ目"), { ok: true, queued: false });
  assert.deepEqual(server.called("turn/start")[0]?.params.input, [{ type: "text", text: "1つ目", text_elements: [] }]);
  assert.equal(info().status, "busy");

  assert.deepEqual(await sessions.input(THREAD, "2つ目"), { ok: true, queued: true });
  assert.deepEqual(await sessions.input(THREAD, "3つ目"), { ok: true, queued: true });
  assert.equal(info().pendingInputs, 2);
  assert.equal(server.called("turn/start").length, 1);

  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("the second input", () => server.called("turn/start").length === 2);
  assert.equal((server.called("turn/start")[1]?.params.input as { text: string }[])[0]?.text, "2つ目");
  await until("one left", () => info().pendingInputs === 1);
  assert.equal(server.called("turn/start").length, 2);
});

test("an input that Codex refuses is said to be refused, and does not wait", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("turn/start", () => {
    throw new Error("thread is archived");
  });
  const r = await sessions.input(THREAD, "x");
  assert.equal(r.ok, false);
  assert.match(r.error ?? "", /thread is archived/);
  assert.equal(info().pendingInputs, undefined);
});

test("when Codex refuses a waiting input, the inputs after it are still sent", async (t) => {
  const { server, sessions, info, named } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.input(THREAD, "1つ目");
  await sessions.input(THREAD, "2つ目");
  await sessions.input(THREAD, "3つ目");
  let refused = false;
  server.handlers.set("turn/start", () => {
    if (refused) return { turn: { id: "turn-3", status: "inProgress" } };
    refused = true;
    throw new Error("too long");
  });
  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("the third input", () => server.called("turn/start").length === 3);
  assert.equal((server.called("turn/start")[2]?.params.input as { text: string }[])[0]?.text, "3つ目");
  await until("nothing waits", () => info().pendingInputs === undefined);
  assert.match(named("StopFailure")[0]?.summary ?? "", /too long/);
});

test("when a turn ends before turn/start is answered, the input waiting behind it is sent", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("turn/start", () => {
    const id = `fast-${server.called("turn/start").length}`;
    server.notify("thread/status/changed", { status: { type: "active", activeFlags: [] } });
    server.notify("turn/completed", { turn: { id, status: "completed" } });
    server.notify("thread/status/changed", { status: { type: "idle" } });
    return { turn: { id, status: "completed" } };
  });
  const first = sessions.input(THREAD, "1つ目");
  const second = sessions.input(THREAD, "2つ目");
  await Promise.all([first, second]);
  await until("the second input", () => server.called("turn/start").length === 2);
  await until("nothing waits", () => info().pendingInputs === undefined);
  assert.equal(info().status, "idle");
});

test("the events of a turn are those the Gasho server makes notifications from", async (t) => {
  const { server, sessions, named } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.input(THREAD, "お願いします");
  server.notify("turn/started", { turn: { id: "turn-1", status: "inProgress" } });
  await until("the start", () => named("UserPromptSubmit").length === 1);
  assert.equal(named("UserPromptSubmit")[0]?.summary, "お願いします");

  server.notify("item/completed", { item: { type: "agentMessage", id: "m1", text: "終わりました" } });
  server.notify("turn/completed", { turn: { id: "turn-1", status: "completed", items: [] } });
  await until("the end", () => named("Stop").length === 1);
  assert.equal(named("Stop")[0]?.summary, "終わりました");

  server.notify("turn/completed", { turn: { id: "turn-2", status: "failed", error: { message: "上限です" } } });
  await until("the failure", () => named("StopFailure").length === 1);
  assert.equal(named("StopFailure")[0]?.summary, "上限です");
});

test("an interrupted turn stops by its id, leaves its mark, and is no Stop", async (t) => {
  const { server, sessions, appended, named } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.input(THREAD, "x");
  assert.deepEqual(await sessions.interrupt(THREAD), { ok: true });
  assert.deepEqual(server.called("turn/interrupt")[0]?.params, { threadId: THREAD, turnId: "turn-1" });
  server.notify("turn/completed", { turn: { id: "turn-1", status: "interrupted" } });
  await until("the mark", () => appended.some((e) => e.interrupted === true));
  assert.equal(named("Stop").length, 0);
  assert.deepEqual(await sessions.interrupt(THREAD), { ok: false, error: "作業中ではありません。" });
});

test("an approval shows until it is answered, and the answer goes back to Codex", async (t) => {
  const { server, sessions, info, named } = await setup(t);
  await sessions.launch("/work", undefined);
  server.ask(11, "item/commandExecution/requestApproval", { command: "rm a", availableDecisions: ["accept", { acceptWithExecpolicyAmendment: { execpolicy_amendment: ["rm", "a"] } }, "cancel"] });
  await until("the request", () => info().permissionRequests?.length === 1);
  assert.equal(info().permissionRequests?.[0]?.always, "rm a");
  assert.equal(named("Notification")[0]?.notificationType, "permission_prompt");
  assert.equal(named("Notification")[0]?.toolName, "Bash");

  assert.equal(sessions.answer(THREAD, "codex-11", "always", undefined), undefined);
  await until("the answer", () => server.answers.length === 1);
  assert.deepEqual(server.answers[0]?.result, { decision: { acceptWithExecpolicyAmendment: { execpolicy_amendment: ["rm", "a"] } } });
  assert.equal(info().permissionRequests, undefined);
  assert.ok(sessions.answer(THREAD, "codex-11", "allow", undefined));
});

test("an approval answered elsewhere goes away", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  server.ask(12, "item/commandExecution/requestApproval", { command: "ls" });
  await until("the request", () => info().permissionRequests?.length === 1);
  server.notify("serverRequest/resolved", { requestId: 12 });
  await until("gone", () => info().permissionRequests === undefined);
  assert.equal(server.answers.length, 0);
});

test("what Gasho cannot answer is refused at once; another client's thread is left to that client", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  server.ask(13, "mcpServer/elicitation/request", {});
  await until("the refusal", () => server.answers.length === 1);
  assert.equal(server.answers[0]?.id, 13);
  assert.ok(server.answers[0]?.error);

  server.ask(14, "item/commandExecution/requestApproval", { threadId: "someone-elses", command: "ls" });
  server.notify("thread/status/changed", { threadId: "someone-elses", status: { type: "active", activeFlags: [] } });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(server.answers.length, 1);
  assert.equal(info().permissionRequests, undefined);
  assert.equal(info().status, "idle");
});

test("the conversation is read page by page, and what comes later is added once", async (t) => {
  const { server, sessions, appended } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("thread/turns/list", (p) =>
    p.cursor ? { data: [{ id: "t2", status: "interrupted" }], nextCursor: null } : { data: [{ id: "t1", status: "completed" }], nextCursor: "next-turns" },
  );
  server.handlers.set("thread/items/list", (p) =>
    p.cursor
      ? { data: [{ turnId: "t2", item: { type: "userMessage", id: "u2", content: [{ type: "text", text: "b" }] } }], nextCursor: null }
      : { data: [{ turnId: "t1", item: { type: "userMessage", id: "u1", content: [{ type: "text", text: "a" }] } }], nextCursor: "next-items" },
  );
  const last = await sessions.page(THREAD, undefined, 2);
  assert.deepEqual(last.entries.map((e) => e.uuid), ["u2", "t2:interrupted"]);
  assert.equal(last.start, 1);
  assert.equal(last.total, 3);
  assert.deepEqual((await sessions.page(THREAD, 1, 2)).entries.map((e) => e.uuid), ["u1"]);

  const item = { type: "agentMessage", id: "m9", text: "c" };
  server.notify("item/completed", { item });
  server.notify("item/completed", { item });
  await until("the new entry", () => appended.length > 0);
  await new Promise((r) => setTimeout(r, 30));
  assert.deepEqual(appended.map((e) => e.uuid), ["m9"]);
  assert.equal((await sessions.page(THREAD, undefined, 10)).total, 4);
});

test("a thread with no message yet has an empty conversation", async (t) => {
  const { server, sessions } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("thread/turns/list", () => {
    throw new Error("thread thread-1 is not materialized yet; thread/turns/list is unavailable before first user message");
  });
  assert.deepEqual(await sessions.page(THREAD, undefined, 80), { entries: [], start: 0, total: 0 });
  assert.equal(server.called("thread/items/list").length, 0);
});

test("after the connection ends, it connects again: the thread is loaded, waiting inputs go, and an approval is not told twice", async (t) => {
  const { server, sessions, info, named } = await setup(t);
  await sessions.launch("/work", undefined);
  server.ask(15, "item/commandExecution/requestApproval", { command: "ls" });
  await until("the request", () => info().permissionRequests?.length === 1);

  server.dropClients();
  await until("the end of the connection", () => info().status === "unknown");
  assert.equal(info().permissionRequests, undefined);
  assert.deepEqual(await sessions.input(THREAD, "待っている発言"), { ok: true, queued: true });

  await until("the thread loaded again", () => server.called("thread/resume").length === 1, 8000);
  assert.deepEqual(server.called("thread/resume")[0]?.params, { threadId: THREAD, excludeTurns: true, ...GASHO });
  await until("the input sent", () => server.called("turn/start").length === 1);

  await until("connected", () => server.clients.size === 1);
  server.ask(15, "item/commandExecution/requestApproval", { command: "ls" });
  await until("the request again", () => info().permissionRequests?.length === 1);
  assert.equal(named("Notification").length, 1);
});

test("a turn that ended while the connection was gone is told, and its messages reach the browsers", async (t) => {
  const { server, sessions, info, appended, named } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.page(THREAD, undefined, 80);
  await sessions.input(THREAD, "長い作業");
  assert.equal(info().status, "busy");

  server.handlers.set("thread/turns/list", () => ({ data: [{ id: "turn-1", status: "completed" }], nextCursor: null }));
  server.handlers.set("thread/items/list", () => ({ data: [{ turnId: "turn-1", item: { type: "agentMessage", id: "m1", text: "終わりました" } }], nextCursor: null }));
  server.dropClients();
  await until("the Stop", () => named("Stop").length === 1, 8000);
  assert.equal(named("Stop")[0]?.summary, "終わりました");
  assert.deepEqual(appended.map((e) => e.uuid), ["m1"]);
});

/** Makes the next reconnection stop while it reads the folder, and ends that connection there. */
async function dropWhileReadingTheFolder(server: FakeAppServer, folder: { describe: () => Promise<Partial<SessionInfo>> }) {
  let reading = false;
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  const describe = folder.describe;
  folder.describe = async () => {
    reading = true;
    await held;
    return {};
  };
  server.dropClients();
  await until("reading the folder", () => reading, 8000);
  folder.describe = describe;
  server.dropClients();
  await until("the connection ended", () => server.clients.size === 0);
  return release;
}

test("when the connection ends during a reconnection, a session with its conversation open connects again", async (t) => {
  const { server, sessions, folder, info } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.page(THREAD, undefined, 80);

  const release = await dropWhileReadingTheFolder(server, folder);
  release();
  await until("the thread loaded again", () => server.called("thread/resume").length === 2, 8000);
  await until("usable", () => info().status === "idle");
  assert.deepEqual(await sessions.page(THREAD, undefined, 80), { entries: [], start: 0, total: 0 });
});

test("when the retry comes during a reconnection that then fails, another retry follows", async (t) => {
  const { server, sessions, folder, info } = await setup(t);
  await sessions.launch("/work", undefined);

  const release = await dropWhileReadingTheFolder(server, folder);
  // The retry after the connection ended finds the reconnection still going on.
  await new Promise((r) => setTimeout(r, 1300));
  release();
  await until("the thread loaded again", () => server.called("thread/resume").length === 2, 8000);
  await until("usable", () => info().status === "idle");
});

test("after a restart of gasho-daemon, the sessions are loaded again from the file", async (t) => {
  const { server, sessions, make, info, file } = await setup(t);
  await sessions.launch("/work", "続きの作業");
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  server.dropClients();

  server.status = { type: "active", activeFlags: [] };
  server.handlers.set("thread/turns/list", () => ({ data: [{ id: "turn-7", status: "inProgress" }], nextCursor: null }));
  const again = make();
  await again.load();
  await until("loaded", () => again.sessions()[0]?.status === "busy");
  assert.equal(info(again).name, "続きの作業");
  assert.deepEqual(await again.interrupt(THREAD), { ok: true });
  assert.equal(server.called("turn/interrupt").at(-1)?.params.turnId, "turn-7");
});

test("a thread that could not be loaded is loaded again, and the input waiting for it goes", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  let failures = 1;
  server.handlers.set("thread/resume", (p) => {
    if (failures-- > 0) throw new Error("the thread is busy loading");
    return { thread: { id: p.threadId, cwd: "/work", status: { type: "idle" }, name: null, createdAt: 100, updatedAt: 200 }, model: "gpt-test" };
  });
  server.dropClients();
  await until("the failed load", () => server.called("thread/resume").length === 1, 8000);
  await until("not usable yet", () => info().status === "unknown");
  assert.deepEqual(await sessions.input(THREAD, "待っている発言"), { ok: true, queued: true });
  await until("loaded again", () => server.called("thread/resume").length === 2, 8000);
  // The input leaves the queue once the reply to turn/start is read, after the server has received the request.
  await until("the input sent", () => server.called("turn/start").length === 1 && info().pendingInputs === undefined);
});

test("a session removed while its thread waits to be loaded again is not loaded", async (t) => {
  const { server, sessions } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("thread/resume", () => {
    throw new Error("the thread is busy loading");
  });
  server.dropClients();
  await until("the failed load", () => server.called("thread/resume").length === 1, 8000);
  await sessions.remove(THREAD);
  await new Promise((r) => setTimeout(r, 1300));
  assert.equal(server.called("thread/resume").length, 1);
});

test("a thread Codex no longer has is taken off the list", async (t) => {
  const { server, sessions, make, named } = await setup(t);
  await sessions.launch("/work", undefined);
  server.dropClients();
  server.handlers.set("thread/resume", () => {
    throw new Error(`no rollout found for thread id ${THREAD}`);
  });
  const again = make();
  await again.load();
  // The thread leaves the list before the file is written, and its SessionEnd comes after.
  await until("gone and told", () => again.sessions().length === 0 && named("SessionEnd").length >= 1);
});

test("removing a session stops its turn and leaves the thread; the conversation stays with Codex", async (t) => {
  const { server, sessions, make, named, file } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.input(THREAD, "x");
  assert.deepEqual(await sessions.remove(THREAD), { ok: true });
  assert.deepEqual(server.called("turn/interrupt")[0]?.params, { threadId: THREAD, turnId: "turn-1" });
  assert.deepEqual(server.called("thread/unsubscribe")[0]?.params, { threadId: THREAD });
  assert.equal(sessions.has(THREAD), false);
  assert.equal(named("SessionEnd").length, 1);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), []);
  const again = make();
  await again.load();
  assert.equal(again.sessions().length, 0);
});

/** `thread/tokenUsage/updated` as the app-server says it: inputTokens holds the cached and the cache-written ones. */
function tokenUsage(total: [input: number, cached: number, written: number, output: number], context: number) {
  const [inputTokens, cachedInputTokens, cacheWriteInputTokens, outputTokens] = total;
  return {
    turnId: "turn-1",
    tokenUsage: {
      total: { totalTokens: inputTokens + outputTokens, inputTokens, cachedInputTokens, cacheWriteInputTokens, outputTokens, reasoningOutputTokens: 0 },
      last: { totalTokens: context, inputTokens: context, cachedInputTokens: 0, outputTokens: 0, reasoningOutputTokens: 0 },
      modelContextWindow: 200_000,
    },
  };
}

test("Codex's token usage gives the context window, and each report counts only what its total gained", async (t) => {
  const { server, sessions, days, make, info } = await setup(t);
  await sessions.launch("/work", undefined);
  assert.equal(info().context, undefined);
  assert.equal(info().tokens, undefined);
  const counted = (of: Map<string, number> | undefined) => [...(of?.values() ?? [])].reduce((a, b) => a + b, 0);

  server.notify("thread/tokenUsage/updated", tokenUsage([1000, 600, 100, 50], 1050));
  await until("first report", () => info().tokens !== undefined);
  assert.deepEqual(info().tokens, { input: 300, output: 50, cacheWrite: 100, cacheRead: 600 });
  assert.deepEqual([info().context?.used, info().context?.size, info().context?.percent], [1050, 200_000, 0]);
  assert.equal(counted(days.get(THREAD)), 1050);

  // The same total again (an update of the account's rate limits repeats it), then one more reply.
  server.notify("thread/tokenUsage/updated", tokenUsage([1000, 600, 100, 50], 1050));
  server.notify("thread/tokenUsage/updated", tokenUsage([3000, 2000, 100, 150], 2100));
  await until("second reply", () => info().context?.used === 2100);
  assert.equal(info().context?.percent, 1);
  assert.equal(counted(days.get(THREAD)), 3150);
  assert.deepEqual(info().tokenHours?.map(([, u]) => u.input + u.output + u.cacheWrite + u.cacheRead).reduce((a, b) => a + b, 0), 3150);

  // After a restart the kept total is the base: the days are told again, and only the new reply is added.
  await (sessions as unknown as { saving: Promise<void> }).saving;
  days.clear();
  const again = make();
  await again.load();
  assert.equal(counted(days.get(THREAD)), 3150);
  const used = () => Object.values(info(again).tokens ?? {}).reduce((a, b) => a + b, 0);
  assert.equal(used(), 3150);
  await until("loaded again", () => info(again).status === "idle");
  server.notify("thread/tokenUsage/updated", tokenUsage([4000, 2500, 100, 200], 3000));
  await until("reply after the restart", () => counted(days.get(THREAD)) === 4200);

  // A context overflow starts Codex's totals again: nothing is taken back, and what follows is counted.
  server.notify("thread/tokenUsage/updated", tokenUsage([0, 0, 0, 0], 200_000));
  server.notify("thread/tokenUsage/updated", tokenUsage([500, 0, 0, 20], 520));
  await until("reply after the overflow", () => counted(days.get(THREAD)) === 4720);
  // What the session has used is not taken back with Codex's totals.
  assert.equal(used(), 4720);
});

test("a thread kept without its tokens counts only what it uses from then on", async (t) => {
  const { server, file, days, make, info } = await setup(t);
  fs.writeFileSync(file, JSON.stringify([{ threadId: THREAD, cwd: "/work", launchedAt: 1 }]));
  const sessions = make();
  await sessions.load();
  await until("loaded", () => info(sessions).status === "idle");

  server.notify("thread/tokenUsage/updated", tokenUsage([9000, 0, 0, 100], 9100));
  await until("first report", () => info(sessions).tokens !== undefined);
  assert.equal(days.size, 0);

  server.notify("thread/tokenUsage/updated", tokenUsage([9200, 0, 0, 130], 9330));
  await until("next reply", () => days.has(THREAD));
  assert.deepEqual([...days.get(THREAD)!.values()], [230]);
  // What it had used before is in the session's total, though not in any day.
  assert.deepEqual(info(sessions).tokens, { input: 9200, output: 130, cacheWrite: 0, cacheRead: 0 });
});

test("the plan's usage limits are read from the app-server, and a login without a plan has none", async (t) => {
  const { server, sessions } = await setup(t);
  server.handlers.set("account/rateLimits/read", () => ({
    rateLimits: {
      limitId: "codex",
      planType: "plus",
      primary: { usedPercent: 3, windowDurationMins: 300, resetsAt: 1_800_000_000 },
      secondary: { usedPercent: 21, windowDurationMins: 10_080, resetsAt: null },
    },
  }));
  const { at, ...read } = await sessions.readUsage();
  assert.ok(at > 0);
  assert.deepEqual(read, {
    available: true,
    planType: "plus",
    primary: { percent: 3, minutes: 300, resetsAt: 1_800_000_000_000 },
    secondary: { percent: 21, minutes: 10_080 },
  });

  server.handlers.set("account/rateLimits/read", () => {
    throw new Error("chatgpt authentication required to read rate limits");
  });
  assert.equal((await sessions.readUsage()).available, false);

  // Not logged in is no plan without limits: it is said as a failure.
  server.handlers.set("account/rateLimits/read", () => {
    throw new Error("codex account authentication required to read rate limits");
  });
  await assert.rejects(sessions.readUsage(), /codex account authentication required/);

  server.handlers.set("account/rateLimits/read", () => {
    throw new Error("failed to fetch codex rate limits: offline");
  });
  await assert.rejects(sessions.readUsage(), /offline/);
});

test("a change of the limits told during a turn is merged with those read, and passed on once", async (t) => {
  const { server, sessions, usages } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("account/rateLimits/read", () => ({
    rateLimits: { limitId: "codex", planType: "plus", primary: { usedPercent: 3 }, secondary: { usedPercent: 21 } },
  }));
  // An update names no thread, and leaves out what it does not know.
  const told = (rateLimits: Record<string, unknown>) => server.notify("account/rateLimits/updated", { threadId: undefined, rateLimits });
  // Before any read there is nothing to add it to: alone, it would replace what the Gasho server has.
  told({ primary: { usedPercent: 50 } });
  await sessions.readUsage();
  assert.equal(usages.length, 0);

  // A model's own limits are not the plan's.
  told({ limitId: "codex_other", primary: { usedPercent: 99 } });
  told({ limitId: "codex", planType: null, primary: { usedPercent: 4 }, secondary: null });
  told({ limitId: "codex", primary: { usedPercent: 4 } });
  told({ primary: { usedPercent: 5 } });
  await until("two changes", () => usages.length === 2);
  assert.deepEqual(
    usages.map(({ at: _at, ...u }) => u),
    [4, 5].map((percent) => ({ available: true, planType: "plus", primary: { percent }, secondary: { percent: 21 } })),
  );
});

test("the images of an input go to Codex with its text, also when it waits for the turn going on", async (t) => {
  const { server, sessions } = await setup(t);
  await sessions.launch("/work", undefined);
  await sessions.input(THREAD, "見て\n\n@/att/a.png", undefined, ["/att/a.png"]);
  await sessions.input(THREAD, "@/att/b.jpg\n@/att/c.pdf", undefined, ["/att/b.jpg"]);
  assert.equal(server.called("turn/start").length, 1);
  server.notify("turn/completed", { turn: { id: "turn-1", status: "completed" } });
  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("the next input", () => server.called("turn/start").length === 2);
  assert.deepEqual(server.called("turn/start").map((c) => c.params.input), [
    [{ type: "text", text: "見て\n\n@/att/a.png", text_elements: [] }, { type: "localImage", path: "/att/a.png" }],
    [{ type: "text", text: "@/att/b.jpg\n@/att/c.pdf", text_elements: [] }, { type: "localImage", path: "/att/b.jpg" }],
  ]);
});

test('"/" offers compaction and the enabled skills of the folder that "$<name>" can call', async (t) => {
  const { server, sessions } = await setup(t);
  await sessions.launch("/work", undefined);
  const skill = (name: string, extra: Record<string, unknown> = {}) => ({ name, enabled: true, description: `${name} の説明`, path: `/skills/${name}`, scope: "user", ...extra });
  server.handlers.set("skills/list", () => ({
    data: [{ cwd: "/work", errors: [], skills: [skill("review", { interface: { shortDescription: "短い\n説明" } }), skill("off", { enabled: false }), skill("twice"), skill("twice", { scope: "repo" })] }],
  }));
  assert.deepEqual(await sessions.skills(THREAD), [
    { name: "compact", description: "会話を要約して、コンテキストを空ける" },
    { name: "review", prefix: "$", description: "短い 説明" },
  ]);
  assert.deepEqual(server.called("skills/list")[0]?.params, { cwds: ["/work"], forceReload: true });
});

test('"!" and "/compact" are not messages to the model, and what comes after them waits until Codex is idle', async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  assert.deepEqual(await sessions.input(THREAD, "! ls | head"), { ok: true, queued: false });
  assert.equal(info().status, "busy");
  assert.deepEqual(await sessions.input(THREAD, "/compact"), { ok: true, queued: true });
  assert.deepEqual(await sessions.input(THREAD, "続けて"), { ok: true, queued: true });
  assert.deepEqual(server.called("thread/shellCommand").map((c) => c.params), [{ threadId: THREAD, command: " ls | head" }]);
  assert.equal(server.called("thread/compact/start").length, 0);
  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("the compaction", () => server.called("thread/compact/start").length === 1);
  assert.deepEqual(server.called("thread/compact/start")[0]?.params, { threadId: THREAD });
  assert.equal(server.called("turn/start").length, 0);
  server.notify("thread/status/changed", { status: { type: "idle" } });
  await until("the message", () => server.called("turn/start").length === 1);
});

test("a shell command that Codex refuses leaves the session idle", async (t) => {
  const { server, sessions, info } = await setup(t);
  await sessions.launch("/work", undefined);
  server.handlers.set("thread/shellCommand", () => {
    throw new Error("no shell");
  });
  assert.deepEqual(await sessions.input(THREAD, "!ls"), { ok: false, error: "Codex が発言を受け付けませんでした：no shell" });
  assert.equal(info().status, "idle");
});
