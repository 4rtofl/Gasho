// What Codex's app-server says, in Gasho's terms: a thread's status, the items of its conversation, and the approvals it
// asks for. Only the fields used here are typed; `codex app-server generate-ts` gives the whole protocol.
import type { AskedQuestion, CodexUsage, CodexUsageWindow, PermissionDecision, PermissionRequestInfo, QuestionAnswer, SessionStatus, TokenUsage, TranscriptEntry } from "@gasho/protocol";
import { clip } from "./util.ts";

/** As for Claude Code's transcripts (transcript.ts). */
const MAX_TEXT = 40000;
const MAX_TOOL = 2000;
const MAX_SUMMARY = 300;

export interface CodexThreadStatus {
  type: string;
  activeFlags?: string[];
}

export interface CodexItem {
  type: string;
  id: string;
  startedAtMs?: number | null;
  completedAtMs?: number | null;
  [field: string]: unknown;
}

export interface CodexTurn {
  id: string;
  status: string;
  error?: { message?: string } | null;
  startedAt?: number | null;
  completedAt?: number | null;
  items?: CodexItem[];
}

/** idle, busy, or waiting for an answer. After a system error the thread takes the next input, as an idle one does. */
export function sessionStatusOf(status: CodexThreadStatus | undefined): SessionStatus {
  switch (status?.type) {
    case "idle":
    case "systemError":
      return "idle";
    case "active":
      return status.activeFlags?.some((f) => f === "waitingOnApproval" || f === "waitingOnUserInput") ? "waiting" : "busy";
    default:
      return "unknown";
  }
}

/** What turn/start takes as the text of an input. */
export function textInput(text: string): { type: "text"; text: string; text_elements: never[] }[] {
  return [{ type: "text", text, text_elements: [] }];
}

const tsOf = (ms: number | null | undefined): string | undefined => (typeof ms === "number" ? new Date(ms).toISOString() : undefined);
const withTs = (ts: string | undefined) => (ts ? { ts } : {});

function toolUse(item: CodexItem, name: string, input: unknown): TranscriptEntry {
  return {
    uuid: `${item.id}:use`,
    ...withTs(tsOf(item.startedAtMs)),
    role: "assistant",
    blocks: [{ type: "tool_use", id: item.id, name, input: clip(JSON.stringify(input), MAX_TOOL) }],
  };
}

function toolResult(item: CodexItem, content: string, isError: boolean): TranscriptEntry {
  return {
    uuid: `${item.id}:result`,
    ...withTs(tsOf(item.completedAtMs ?? item.startedAtMs)),
    role: "user",
    blocks: [{ type: "tool_result", toolUseId: item.id, content: clip(content, MAX_TOOL), isError }],
  };
}

interface FileChange {
  path?: unknown;
  kind?: { type?: unknown } | null;
  diff?: unknown;
}

const changesOf = (item: CodexItem): FileChange[] => (Array.isArray(item.changes) ? (item.changes as FileChange[]) : []);

function fileChangeInput(item: CodexItem): unknown {
  return { changes: changesOf(item).map((c) => ({ path: c.path, kind: c.kind?.type, diff: c.diff })) };
}

const refused = (status: unknown) => status === "failed" || status === "declined";
const commandFailed = (item: CodexItem) => refused(item.status) || (typeof item.exitCode === "number" && item.exitCode !== 0);

/**
 * A command of the person's own shell ("!") as typed. Codex records it as `<shell> -lc <the command quoted for a POSIX
 * shell>`; its `commandActions` cut it short ("ls | head" becomes "ls").
 */
export function userShellCommand(recorded: string): string {
  const quoted = /^\S+ -l?c ([\s\S]*)$/.exec(recorded)?.[1];
  if (quoted === undefined) return recorded;
  return quoted.replace(
    /'([^']*)'|"((?:\\[\s\S]|[^"\\])*)"|\\([\s\S])/g,
    (_, single?: string, double?: string, escaped?: string) => single ?? double?.replace(/\\([\\"$`\n])/g, "$1") ?? escaped ?? "",
  );
}

/** The person's own shell command and what it printed, in the form of Claude Code's shell mode, which the screen shows. */
function shellEntries(item: CodexItem, ended: boolean): TranscriptEntry[] {
  const said = (id: string, ts: string | undefined, text: string): TranscriptEntry => ({ uuid: id, ...withTs(ts), role: "user", blocks: [{ type: "text", text }] });
  const use = said(`${item.id}:use`, tsOf(item.startedAtMs), `<bash-input>${clip(userShellCommand(String(item.command)), MAX_TEXT)}</bash-input>`);
  if (!ended) return [use];
  const output = clip(typeof item.aggregatedOutput === "string" ? item.aggregatedOutput : "", MAX_TEXT);
  const failed = commandFailed(item);
  return [use, said(`${item.id}:result`, tsOf(item.completedAtMs ?? item.startedAtMs), `<bash-stdout>${failed ? "" : output}</bash-stdout><bash-stderr>${failed ? output : ""}</bash-stderr>`)];
}

/**
 * The entries of an item. A command and a file change show as a call when they start, and their result when they end;
 * the rest shows once it is complete. Reasoning is not shown.
 */
export function entriesOfItem(item: CodexItem, phase: "started" | "completed"): TranscriptEntry[] {
  const ts = withTs(tsOf(item.startedAtMs));
  switch (item.type) {
    case "commandExecution": {
      const ended = phase === "completed" && item.status !== "inProgress";
      if (item.source === "userShell") return shellEntries(item, ended);
      const use = toolUse(item, "Bash", { command: item.command });
      if (!ended) return [use];
      return [use, toolResult(item, typeof item.aggregatedOutput === "string" ? item.aggregatedOutput : "", commandFailed(item))];
    }
    case "contextCompaction":
      // The screen shows the mark as a line, not its text: a "/compact" sent from there is found recorded by it. An
      // interrupted compaction leaves no completed item.
      return phase === "started" ? [] : [{ uuid: item.id, ...ts, role: "system", blocks: [{ type: "text", text: "/compact" }], compaction: "mark" }];
    case "fileChange": {
      const use = toolUse(item, "apply_patch", fileChangeInput(item));
      if (phase === "started" || item.status === "inProgress") return [use];
      return [use, toolResult(item, changesOf(item).map((c) => String(c.path)).join("\n"), refused(item.status))];
    }
    case "userMessage": {
      if (phase === "started") return [];
      const content = Array.isArray(item.content) ? (item.content as { type?: unknown; text?: unknown }[]) : [];
      const text = content.flatMap((c) => (c.type === "text" && typeof c.text === "string" ? [c.text] : [])).join("\n");
      return text ? [{ uuid: item.id, ...ts, role: "user", blocks: [{ type: "text", text: clip(text, MAX_TEXT) }] }] : [];
    }
    case "agentMessage": {
      if (phase === "started" || typeof item.text !== "string" || !item.text) return [];
      return [{ uuid: item.id, ...ts, role: "assistant", blocks: [{ type: "text", text: clip(item.text, MAX_TEXT) }] }];
    }
    case "reasoning":
      return [];
    default: {
      if (phase === "started") return [];
      const { type: _type, id: _id, startedAtMs: _started, completedAtMs: _completed, ...input } = item;
      return [{ ...toolUse(item, item.type, input), uuid: item.id }];
    }
  }
}

/** What a turn's end adds to the conversation: the mark of an interrupted turn, the error of a failed one. */
export function entriesOfTurnEnd(turn: CodexTurn): TranscriptEntry[] {
  const ts = withTs(tsOf(typeof turn.completedAt === "number" ? turn.completedAt * 1000 : undefined));
  if (turn.status === "interrupted") {
    return [{ uuid: `${turn.id}:interrupted`, ...ts, role: "user", blocks: [{ type: "text", text: "[Request interrupted by user]" }], interrupted: true }];
  }
  if (turn.status === "failed" && turn.error?.message) {
    return [{ uuid: `${turn.id}:error`, ...ts, role: "system", blocks: [{ type: "text", text: clip(turn.error.message, MAX_TEXT) }] }];
  }
  return [];
}

/** A whole conversation, from its turns and its items (each of them in order). */
export function transcriptOf(turns: CodexTurn[], items: { turnId: string; item: CodexItem }[]): TranscriptEntry[] {
  const ofTurn = new Map<string, CodexItem[]>();
  for (const { turnId, item } of items) ofTurn.set(turnId, [...(ofTurn.get(turnId) ?? []), item]);
  const entries: TranscriptEntry[] = [];
  for (const turn of turns) {
    for (const item of ofTurn.get(turn.id) ?? []) entries.push(...entriesOfItem(item, "completed"));
    entries.push(...entriesOfTurnEnd(turn));
  }
  return entries;
}

/** The last thing the agent said in a turn. */
export function lastAgentText(items: CodexItem[] | undefined): string | undefined {
  const said = (items ?? []).filter((i) => i.type === "agentMessage" && typeof i.text === "string" && i.text);
  return said.at(-1)?.text as string | undefined;
}

export const eventSummary = (text: string | undefined): string | undefined => (text ? clip(text, MAX_SUMMARY) : undefined);

/** An approval or a question Codex waits for an answer to. */
export interface CodexRequest {
  /** The JSON-RPC id to answer. */
  id: string | number;
  method: string;
  params: Record<string, unknown>;
  info: PermissionRequestInfo;
}

interface AskedInput {
  id: string;
  header?: string;
  question: string;
  options?: { label: string; description?: string }[] | null;
}

const asked = (params: Record<string, unknown>): AskedInput[] => (Array.isArray(params.questions) ? (params.questions as AskedInput[]) : []);

/**
 * The request as Gasho's cards show it; undefined for one they cannot answer. `item`: the item it is about, as it
 * started (a file change's request does not say what it changes).
 */
export function requestOf(id: string | number, method: string, params: Record<string, unknown>, item: CodexItem | undefined, now: number): CodexRequest | undefined {
  const base = { id: `codex-${id}`, at: now };
  const reason = typeof params.reason === "string" && params.reason ? { reason: params.reason } : {};
  const made = (info: PermissionRequestInfo): CodexRequest => ({ id, method, params, info });
  switch (method) {
    case "item/commandExecution/requestApproval": {
      const command = typeof params.command === "string" ? params.command : "";
      const always = commandAlways(params)?.label;
      return made({ ...base, toolName: "Bash", input: clip(JSON.stringify({ command, cwd: params.cwd, ...reason }, null, 2), MAX_TOOL), summary: clip(command, MAX_SUMMARY), ...(always ? { always } : {}) });
    }
    case "item/fileChange/requestApproval": {
      const changes = item ? changesOf(item) : [];
      const summary = changes.map((c) => String(c.path)).join(", ");
      const always = typeof params.grantRoot === "string" ? `${params.grantRoot} への書き込み、このセッションのみ` : "同じファイル、このセッションのみ";
      return made({ ...base, toolName: "apply_patch", input: clip(JSON.stringify({ ...(item ? (fileChangeInput(item) as object) : {}), ...reason }, null, 2), MAX_TOOL), ...(summary ? { summary: clip(summary, MAX_SUMMARY) } : {}), always });
    }
    case "item/permissions/requestApproval": {
      const summary = typeof params.reason === "string" ? params.reason : "";
      const input = JSON.stringify({ permissions: params.permissions, cwd: params.cwd, ...reason }, null, 2);
      // What the person cannot read whole is not allowed beyond this once.
      const always = input.length <= MAX_TOOL ? { always: "このセッションのみ" } : {};
      return made({ ...base, toolName: "Permissions", input: clip(input, MAX_TOOL), ...(summary ? { summary: clip(summary, MAX_SUMMARY) } : {}), ...always });
    }
    case "item/tool/requestUserInput": {
      const questions: AskedQuestion[] = asked(params).map((q) => ({
        question: q.question,
        ...(q.header ? { header: q.header } : {}),
        options: (q.options ?? []).map((o) => ({ label: o.label, ...(o.description ? { description: o.description } : {}) })),
      }));
      return made({ ...base, toolName: "AskUserQuestion", input: clip(JSON.stringify({ questions }, null, 2), MAX_TOOL), summary: clip(questions[0]?.question ?? "", MAX_SUMMARY), questions });
    }
    default:
      return undefined;
  }
}

/** A decision of `availableDecisions` that carries a rule (the others are plain strings). */
interface RuleDecision {
  acceptWithExecpolicyAmendment?: { execpolicy_amendment: string[] };
  applyNetworkPolicyAmendment?: { network_policy_amendment: { host: string; action: string } };
}

/**
 * What "allow from now on" means for a command: the first of these that Codex offers for it (a rule for the command,
 * a rule for the host it wants to reach, the rest of the session); undefined when it offers none. Codex 0.172.0 sends
 * `availableDecisions` although its stable schema leaves it out.
 */
function commandAlways(params: Record<string, unknown>): { label: string; decision: unknown } | undefined {
  const offered = (params.availableDecisions ?? []) as (string | RuleDecision)[];
  const rules = offered.filter((d) => typeof d === "object");
  const command = rules.find((d) => d.acceptWithExecpolicyAmendment);
  if (command) return { label: command.acceptWithExecpolicyAmendment!.execpolicy_amendment.join(" "), decision: command };
  const network = rules.find((d) => d.applyNetworkPolicyAmendment?.network_policy_amendment.action === "allow");
  if (network) return { label: `${network.applyNetworkPolicyAmendment!.network_policy_amendment.host} への接続`, decision: network };
  return offered.includes("acceptForSession") ? { label: "このセッションのみ", decision: "acceptForSession" } : undefined;
}

/** What to answer a request with, for Gasho's answer; `error` when that answer cannot be given to this request. */
export function replyOf(r: CodexRequest, decision: PermissionDecision, answers: QuestionAnswer[] | undefined): { result: unknown } | { error: string } {
  if (decision === "always" && r.info.always === undefined) return { error: "この確認には「今後も許可」を使えません。" };
  switch (r.method) {
    case "item/commandExecution/requestApproval":
      return { result: { decision: decision === "allow" ? "accept" : decision === "deny" ? "decline" : commandAlways(r.params)!.decision } };
    case "item/fileChange/requestApproval":
      return { result: { decision: decision === "allow" ? "accept" : decision === "deny" ? "decline" : "acceptForSession" } };
    case "item/permissions/requestApproval": {
      if (decision === "deny") return { result: { permissions: {}, scope: "turn" } };
      const wanted = (r.params.permissions ?? {}) as Record<string, unknown>;
      return { result: { permissions: Object.fromEntries(Object.entries(wanted).filter(([, v]) => v !== null && v !== undefined)), scope: decision === "always" ? "session" : "turn" } };
    }
    case "item/tool/requestUserInput": {
      if (decision === "deny") return { result: { answers: {} } };
      const replies = asked(r.params).map((q, i) => {
        const a = answers?.[i];
        const chosen = (a?.picked ?? []).flatMap((k) => (q.options?.[k] ? [q.options[k].label] : []));
        return [q.id, { answers: [...chosen, ...(a?.text?.trim() ? [a.text.trim()] : [])] }] as const;
      });
      return { result: { answers: Object.fromEntries(replies) } };
    }
    default:
      return { error: "この確認には答えられません。" };
  }
}

/** The tokens of `thread/tokenUsage/updated`. `inputTokens` holds the cached and the cache-written ones. */
export interface CodexTokenBreakdown {
  totalTokens: number;
  inputTokens: number;
  cachedInputTokens: number;
  cacheWriteInputTokens?: number;
  outputTokens: number;
}

export interface CodexTokenUsage {
  /** Every reply of the thread added up. */
  total: CodexTokenBreakdown;
  /** The latest reply: what its `totalTokens` counts is in the context now. */
  last: CodexTokenBreakdown;
  modelContextWindow?: number | null;
}

/** A breakdown in Gasho's kinds, which do not overlap. */
export function usageOfBreakdown(b: CodexTokenBreakdown): TokenUsage {
  const cacheWrite = b.cacheWriteInputTokens ?? 0;
  return { input: b.inputTokens - b.cachedInputTokens - cacheWrite, output: b.outputTokens, cacheWrite, cacheRead: b.cachedInputTokens };
}

interface CodexRateWindow {
  usedPercent: number;
  windowDurationMins?: number | null;
  /** Seconds since the epoch. */
  resetsAt?: number | null;
}

export interface CodexRateLimits {
  limitId?: string | null;
  planType?: string | null;
  primary?: CodexRateWindow | null;
  secondary?: CodexRateWindow | null;
}

const windowOfRate = (w: CodexRateWindow): CodexUsageWindow => ({
  percent: w.usedPercent,
  ...(w.resetsAt ? { resetsAt: w.resetsAt * 1000 } : {}),
  ...(w.windowDurationMins ? { minutes: w.windowDurationMins } : {}),
});

/** The limits Codex gave. An update leaves out what it does not know: that stays as it was `before`. */
export function usageOfRateLimits(r: CodexRateLimits, before: CodexUsage | undefined, now: number): CodexUsage {
  const planType = r.planType ?? before?.planType;
  const primary = r.primary ? windowOfRate(r.primary) : before?.primary;
  const secondary = r.secondary ? windowOfRate(r.secondary) : before?.secondary;
  return { at: now, available: true, ...(planType ? { planType } : {}), ...(primary ? { primary } : {}), ...(secondary ? { secondary } : {}) };
}
