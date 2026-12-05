// The working server's registration with the Gasho server (credentials.ts) and its connection to it (hub-client.ts),
// against a stand-in for the Gasho server's /api/pair and /ws/daemon.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import type { DaemonToHub, HubToDaemon, PairRequest } from "@gasho/protocol";
import { WebSocketServer, type WebSocket } from "ws";
import { loadConfig } from "../src/config.ts";
import { Daemon } from "../src/daemon.ts";
import { daemonUrl, discoverHub, loadCredentials, moveServer, register, saveCredentials } from "../src/credentials.ts";
import { HubClient, type HubClientOptions } from "../src/hub-client.ts";

const WAIT = { timeout: 20_000 };

test("the registration is saved for this user only and read back; a missing or incomplete file says to register again", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-daemon-creds-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, "gasho", "daemon.json");
  await assert.rejects(loadCredentials(file), (e: Error) => e.message.startsWith(`${file} not found. Register this machine first`));

  await saveCredentials(file, { server: "http://hub:7740", machineId: "m1", token: "secret", name: "ubuntu" });
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  assert.equal(fs.statSync(path.dirname(file)).mode & 0o777, 0o700);
  assert.deepEqual(await loadCredentials(file), { server: "http://hub:7740", machineId: "m1", token: "secret", name: "ubuntu" });

  // Saved over a file that others could read, it is made private again.
  fs.chmodSync(file, 0o644);
  await saveCredentials(file, { server: "http://hub:7740", machineId: "m1", token: "secret2", name: "ubuntu" });
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);

  fs.writeFileSync(file, JSON.stringify({ server: "http://hub:7740", machineId: "m1" }));
  await assert.rejects(loadCredentials(file), /is incomplete; register this machine again/);
  fs.writeFileSync(file, JSON.stringify({ server: "http://hub:7740", machineId: "m1", token: "t" }));
  assert.equal((await loadCredentials(file)).name, "");
});

test("the WebSocket address is the Gasho server's, on /ws/daemon, and wss for https", () => {
  assert.equal(daemonUrl("http://192.168.1.10:7740"), "ws://192.168.1.10:7740/ws/daemon");
  assert.equal(daemonUrl("https://gasho.example.com/some/path?x=1"), "wss://gasho.example.com/ws/daemon");
});

/** A stand-in for POST /api/pair, answering `status` and `body`; `asked` holds what it was sent. */
async function pairServer(status: number, body: unknown) {
  const asked: { url?: string; body?: PairRequest } = {};
  const server = http.createServer((req, res) => {
    let text = "";
    req.on("data", (d: Buffer) => (text += d.toString()));
    req.on("end", () => {
      asked.url = req.url;
      asked.body = JSON.parse(text) as PairRequest;
      res.writeHead(status, { "content-type": "application/json" });
      res.end(typeof body === "string" ? body : JSON.stringify(body));
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, asked, close: () => server.close() };
}

test("a registration code is exchanged for this machine's id and token, kept with the Gasho server's address alone", async () => {
  const hub = await pairServer(200, { deviceId: "m1", name: "ubuntu (2)", token: "secret" });
  try {
    const c = await register(`${hub.url}/somewhere/`, "ABCD-EFGH", "ubuntu");
    assert.equal(hub.asked.url, "/api/pair");
    assert.deepEqual(hub.asked.body, { code: "ABCD-EFGH", kind: "machine", name: "ubuntu" });
    // The name the Gasho server gave (made unique there) is kept.
    assert.deepEqual(c, { server: hub.url, machineId: "m1", token: "secret", name: "ubuntu (2)" });
  } finally {
    hub.close();
  }
});

test("a refused registration says the status and the Gasho server's reason, and an answer without a token is refused", async () => {
  const refused = await pairServer(400, { error: "invalid or expired code" });
  try {
    await assert.rejects(register(refused.url, "WRONG", "ubuntu"), /^Error: registration failed \(400\): invalid or expired code$/);
  } finally {
    refused.close();
  }
  const odd = await pairServer(200, { deviceId: "m1", name: "ubuntu" });
  try {
    await assert.rejects(register(odd.url, "ABCD", "ubuntu"), /^Error: registration failed \(200\)/);
  } finally {
    odd.close();
  }
  const notJson = await pairServer(502, "<html>Bad Gateway</html>");
  try {
    await assert.rejects(register(notJson.url, "ABCD", "ubuntu"), /^Error: registration failed \(502\): Bad Gateway$/);
  } finally {
    notJson.close();
  }
});

/** The clients made by client() below, kept from connecting again once a test's stand-in is closed. */
const clients: HubClient[] = [];

/** A stand-in for the Gasho server's /ws/daemon: each connection, with what it was sent, in order. */
async function hubServer() {
  const wss = new WebSocketServer({ port: 0, host: "127.0.0.1" });
  await new Promise((resolve) => wss.once("listening", resolve));
  const conns: { ws: WebSocket; got: DaemonToHub[] }[] = [];
  wss.on("connection", (ws) => {
    const conn = { ws, got: [] as DaemonToHub[] };
    conns.push(conn);
    ws.on("message", (d) => conn.got.push(JSON.parse(String(d)) as DaemonToHub));
  });
  return {
    url: `ws://127.0.0.1:${(wss.address() as AddressInfo).port}/ws/daemon`,
    conns,
    // HubClient connects again after any close but 4001, and a HubClient that does so even after 4001 would keep
    // the test file running forever on its timer.
    close: () => {
      for (const c of clients) c.connect = () => undefined;
      for (const { ws } of conns) ws.close(4001);
      wss.close();
    },
  };
}

function client(url: string, more: Partial<HubClientOptions> = {}) {
  const seen = { ready: 0, messages: [] as HubToDaemon[], rejected: [] as string[], moved: [] as string[] };
  const c = new HubClient({
    url,
    hello: () => ({ type: "hello", machineId: "m1", token: "secret", daemonVersion: "0.0.0" }),
    onReady: () => seen.ready++,
    onMessage: (m) => seen.messages.push(m),
    onRejected: (reason) => seen.rejected.push(reason),
    onMoved: (server) => seen.moved.push(server),
    ...more,
  });
  clients.push(c);
  return { c, seen };
}

const hook = (n: number): DaemonToHub => ({ type: "hook", event: { sessionId: "s1", event: "Stop", at: n } });

test("hook events are kept while not connected and sent once welcomed (the latest 500); other messages are not kept", async (t) => {
  const hub = await hubServer();
  try {
    const { c, seen } = client(hub.url);
    for (let n = 0; n < 502; n++) c.send(hook(n));
    c.send({ type: "sessions", sessions: [] });
    c.connect();
    await t.waitFor(() => assert.deepEqual(hub.conns[0]?.got, [{ type: "hello", machineId: "m1", token: "secret", daemonVersion: "0.0.0" }]), WAIT);
    assert.equal(c.connected, false);
    const conn = hub.conns[0];
    assert.ok(conn);
    conn.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.equal(conn.got.length, 501), WAIT);
    assert.equal(seen.ready, 1);
    assert.equal(c.connected, true);
    assert.deepEqual(
      conn.got.slice(1).map((m) => (m.type === "hook" ? m.event.at : -1)),
      Array.from({ length: 500 }, (_, i) => i + 2),
    );

    // Connected, a message goes at once; what the Gasho server sends is handed on, and what is not JSON is not.
    c.send({ type: "sessions", sessions: [] });
    conn.ws.send("not json");
    conn.ws.send(JSON.stringify({ type: "plugins", plugins: [] }));
    await t.waitFor(() => assert.equal(conn.got.at(-1)?.type, "sessions"), WAIT);
    await t.waitFor(() => assert.deepEqual(seen.messages, [{ type: "plugins", plugins: [] }]), WAIT);

    // A revoked registration: no connecting again.
    conn.ws.close(4001, "revoked");
    await t.waitFor(() => assert.deepEqual(seen.rejected, ["revoked"]), WAIT);
    assert.equal(c.connected, false);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    assert.equal(hub.conns.length, 1);
  } finally {
    hub.close();
  }
});

test("a connection that ends otherwise is made again, with hello again", async (t) => {
  const hub = await hubServer();
  try {
    const { c, seen } = client(hub.url);
    c.connect();
    await t.waitFor(() => assert.equal(hub.conns[0]?.got.length, 1), WAIT);
    hub.conns[0]?.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.equal(c.connected, true), WAIT);
    hub.conns[0]?.ws.close(1011, "restarting");
    await t.waitFor(() => assert.equal(c.connected, false), WAIT);
    // Not connected meanwhile: a hook event waits for the next connection.
    c.send(hook(7));
    await t.waitFor(() => assert.equal(hub.conns[1]?.got[0]?.type, "hello"), WAIT);
    hub.conns[1]?.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.deepEqual(hub.conns[1]?.got[1], hook(7)), WAIT);
    assert.equal(seen.ready, 2);
    hub.conns[1]?.ws.close(4001, "");
    await t.waitFor(() => assert.deepEqual(seen.rejected, ["invalid credentials"]), WAIT);
  } finally {
    hub.close();
  }
});

/**
 * A stand-in for gasho-web (4rtofl/Gasho.Web#8): /.well-known/gasho-hub answers `wellKnown` (404 when absent), and every
 * other path, the Gasho server's WebSocket included, 404 with JSON. `paths` holds the paths asked, in order.
 */
async function webServer(wellKnown?: string) {
  const paths: string[] = [];
  const notHere = (hub: string) => JSON.stringify({ error: "this is gasho-web", hub });
  const server = http.createServer((req, res) => {
    paths.push(req.url ?? "");
    if (req.url === "/.well-known/gasho-hub" && wellKnown !== undefined) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(wellKnown);
      return;
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(notHere("http://127.0.0.1:7742"));
  });
  // A WebSocket asked of gasho-web: 404 as well, so the handshake fails (1006, no "open").
  server.on("upgrade", (req, socket) => {
    paths.push(req.url ?? "");
    const body = notHere("http://127.0.0.1:7742");
    socket.end(`HTTP/1.1 404 Not Found\r\ncontent-type: application/json\r\ncontent-length: ${body.length}\r\nconnection: close\r\n\r\n${body}`);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    paths,
    asked: (p: string) => paths.filter((x) => x === p).length,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
}

/** The Gasho server's http(s) URL of a stand-in for its /ws/daemon. */
const origin = (ws: string) => new URL(ws.replace(/^ws/, "http")).origin;

test("where gasho-web answers, the Gasho server is found at /.well-known/gasho-hub, kept in daemon.json, and connected to again after a restart", async (t) => {
  const hub = await hubServer();
  const web = await webServer(JSON.stringify({ hub: `${origin(hub.url)}/` }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-daemon-follow-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, "daemon.json");
  const env = { GASHO_DAEMON_CONFIG: file };
  try {
    // Registered with the port gasho-web has taken over (7740 then 7742 in the real thing).
    await saveCredentials(file, { server: web.url, machineId: "m1", token: "secret", name: "ubuntu" });
    const cfg = loadConfig(await loadCredentials(file), env);
    assert.equal(cfg.server, web.url);
    let saved: Promise<void> = Promise.resolve();
    const { c, seen } = client(cfg.hubUrl, {
      server: cfg.server,
      onMoved: (server) => {
        seen.moved.push(server);
        saved = moveServer(file, cfg.machineId, server);
      },
    });
    c.connect();
    await t.waitFor(() => assert.equal(hub.conns[0]?.got.length, 1), WAIT);
    // The token and the machine are the same on the new port: no registration again.
    assert.deepEqual(hub.conns[0]?.got[0], { type: "hello", machineId: "m1", token: "secret", daemonVersion: "0.0.0" });
    // Not kept before the Gasho server there has welcomed the daemon.
    assert.deepEqual(seen.moved, []);
    hub.conns[0]?.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.equal(c.connected, true), WAIT);
    assert.deepEqual(seen.moved, [origin(hub.url)]);
    assert.deepEqual(seen.rejected, []);
    await saved;
    assert.deepEqual(await loadCredentials(file), { server: origin(hub.url), machineId: "m1", token: "secret", name: "ubuntu" });
    assert.equal(fs.statSync(file).mode & 0o777, 0o600);

    // Disconnected, it connects to the Gasho server's new URL, without asking gasho-web again.
    hub.conns[0]?.ws.close(1011, "restarting");
    await t.waitFor(() => assert.equal(hub.conns[1]?.got.length, 1), WAIT);
    hub.conns[1]?.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.equal(seen.ready, 2), WAIT);
    assert.deepEqual(web.paths, ["/ws/daemon", "/.well-known/gasho-hub"]);
    assert.equal(seen.moved.length, 1);

    // Started again, the daemon reads the new URL from daemon.json.
    const again = loadConfig(await loadCredentials(file), env);
    assert.equal(again.hubUrl, hub.url);
    assert.equal(again.server, origin(hub.url));
  } finally {
    hub.close();
    web.close();
  }
});

test("without an answer at /.well-known/gasho-hub, it keeps connecting to the same URL", async (t) => {
  for (const answer of [undefined, "<!doctype html>", JSON.stringify({ hub: "ftp://box:7742" })]) {
    const web = await webServer(answer);
    try {
      const { c, seen } = client(daemonUrl(web.url), { server: web.url });
      c.connect();
      await t.waitFor(() => assert.ok(web.asked("/ws/daemon") >= 2), WAIT);
      assert.ok(web.asked("/.well-known/gasho-hub") >= 1);
      assert.equal(c.connected, false);
      assert.deepEqual(seen, { ready: 0, messages: [], rejected: [], moved: [] });
    } finally {
      for (const x of clients) x.connect = () => undefined;
      web.close();
    }
  }
});

test("a Gasho server that was named and refuses the machine is not kept, nor does it stop the connecting", async (t) => {
  const hub = await hubServer();
  const web = await webServer(JSON.stringify({ hub: origin(hub.url) }));
  try {
    const { c, seen } = client(daemonUrl(web.url), { server: web.url });
    c.connect();
    await t.waitFor(() => assert.equal(hub.conns[0]?.got.length, 1), WAIT);
    hub.conns[0]?.ws.close(4001, "unknown machine");
    // Back to the URL in daemon.json; no onRejected: the registration is not the named server's to refuse.
    await t.waitFor(() => assert.ok(web.asked("/ws/daemon") >= 2), WAIT);
    assert.deepEqual(seen.rejected, []);
    assert.deepEqual(seen.moved, []);
    assert.equal(c.connected, false);
  } finally {
    hub.close();
    web.close();
  }
});

test("a WebSocket that opened and then closed, or a connection named by GASHO_HUB_URL, is not looked for again", async (t) => {
  const web = await webServer(JSON.stringify({ hub: "http://127.0.0.1:1" }));
  const hub = await hubServer();
  try {
    // Opened, then closed: the Gasho server itself, restarting.
    const opened = client(hub.url, { server: web.url });
    opened.c.connect();
    await t.waitFor(() => assert.equal(hub.conns[0]?.got.length, 1), WAIT);
    hub.conns[0]?.ws.close(1011, "restarting");
    await t.waitFor(() => assert.equal(hub.conns[1]?.got.length, 1), WAIT);
    assert.equal(web.asked("/.well-known/gasho-hub"), 0);

    // Without `server` (GASHO_HUB_URL): the URL is tried again, and gasho-web is not asked where the Gasho server is.
    const named = client(daemonUrl(web.url), { server: undefined });
    named.c.connect();
    await t.waitFor(() => assert.ok(web.asked("/ws/daemon") >= 2), WAIT);
    assert.equal(web.asked("/.well-known/gasho-hub"), 0);
    assert.deepEqual(named.seen.moved, []);
  } finally {
    hub.close();
    web.close();
  }
});

test("the answer at /.well-known/gasho-hub is the origin of an http(s) URL, or none", async () => {
  const ask = async (body?: string) => {
    const web = await webServer(body);
    try {
      return await discoverHub(`${web.url}/some/path?x=1`);
    } finally {
      web.close();
    }
  };
  assert.equal(await ask(JSON.stringify({ hub: "http://Box.local:7742/" })), "http://box.local:7742");
  assert.equal(await ask(JSON.stringify({ hub: "https://gasho.example:443/x" })), "https://gasho.example");
  for (const bad of ["<!doctype html>", "{}", "null", JSON.stringify({ hub: 7742 }), JSON.stringify({ hub: "nonsense" }), JSON.stringify({ hub: "ftp://box:7742" })]) {
    await assert.rejects(ask(bad), Error, bad);
  }
  await assert.rejects(ask(undefined), /\/\.well-known\/gasho-hub: 404$/);

  // One that does not answer is given up on (5 seconds in gasho-daemon).
  const silent = http.createServer(() => undefined);
  await new Promise<void>((resolve) => silent.listen(0, "127.0.0.1", resolve));
  try {
    await assert.rejects(discoverHub(`http://127.0.0.1:${(silent.address() as AddressInfo).port}`, 200), /\/\.well-known\/gasho-hub: .*timeout/i);
  } finally {
    silent.closeAllConnections();
    silent.close();
  }
});

test("the Gasho server's new URL is kept with the same token and machine; another registration is left alone", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-daemon-move-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, "gasho", "daemon.json");
  const c = { server: "http://box:7740", machineId: "m1", token: "secret", name: "ubuntu" };
  await saveCredentials(file, c);
  await moveServer(file, "m1", "http://box:7742");
  assert.deepEqual(await loadCredentials(file), { ...c, server: "http://box:7742" });
  assert.equal(fs.statSync(file).mode & 0o777, 0o600);
  // Registered again meanwhile (another machine id): that registration is left alone.
  await assert.rejects(moveServer(file, "m0", "http://elsewhere:7742"), /now holds another registration/);
  assert.equal((await loadCredentials(file)).server, "http://box:7742");

  // GASHO_HUB_URL names the connection: nothing is looked for again.
  assert.equal(loadConfig(c, { GASHO_DAEMON_CONFIG: file }).server, "http://box:7740");
  assert.equal(loadConfig(c, { GASHO_DAEMON_CONFIG: file, GASHO_HUB_URL: "ws://elsewhere:7742/ws/daemon" }).server, undefined);
});

test("gasho-daemon registered with gasho-web's port tells the Gasho server it found that it follows it (canFollowHub), and keeps it in daemon.json", async (t) => {
  const hub = await hubServer();
  const web = await webServer(JSON.stringify({ hub: origin(hub.url) }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gasho-daemon-follow-"));
  const file = path.join(dir, "daemon.json");
  const before = process.env.GASHO_DAEMON_CONFIG;
  process.env.GASHO_DAEMON_CONFIG = file;
  t.after(() => {
    if (before === undefined) delete process.env.GASHO_DAEMON_CONFIG;
    else process.env.GASHO_DAEMON_CONFIG = before;
    fs.rmSync(dir, { recursive: true, force: true });
  });
  try {
    await saveCredentials(file, { server: web.url, machineId: "m1", token: "secret", name: "ubuntu" });
    const env = { GASHO_DAEMON_CONFIG: file, XDG_DATA_HOME: dir, XDG_CACHE_HOME: dir };
    // Nothing of this user's: Claude Code's folder, the agents and the plugins are the test's own, or none.
    const own = { hookPort: 0, claudeDir: path.join(dir, "claude"), claudeBin: path.join(dir, "no-claude"), codexBin: path.join(dir, "no-codex"), ghBin: path.join(dir, "no-gh"), runPlugins: false };
    const d = new Daemon({ ...loadConfig(await loadCredentials(file), env), ...own }) as unknown as { hub: HubClient };
    clients.push(d.hub);
    d.hub.connect();
    await t.waitFor(() => assert.equal(hub.conns[0]?.got[0]?.type, "hello"), WAIT);
    hub.conns[0]?.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.equal(hub.conns[0]?.got.find((m) => m.type === "capabilities")?.type, "capabilities"), WAIT);
    const caps = hub.conns[0]?.got.find((m) => m.type === "capabilities");
    assert.equal(caps?.type === "capabilities" && caps.canFollowHub, true);
    await t.waitFor(async () => assert.equal((await loadCredentials(file)).server, origin(hub.url)), WAIT);
    assert.deepEqual(await loadCredentials(file), { server: origin(hub.url), machineId: "m1", token: "secret", name: "ubuntu" });

    // With GASHO_HUB_URL, the connection is the one named there: false.
    const named = new Daemon({ ...loadConfig(await loadCredentials(file), { ...env, GASHO_HUB_URL: hub.url }), ...own }) as unknown as { hub: HubClient };
    clients.push(named.hub);
    named.hub.connect();
    await t.waitFor(() => assert.equal(hub.conns[1]?.got[0]?.type, "hello"), WAIT);
    hub.conns[1]?.ws.send(JSON.stringify({ type: "welcome" }));
    await t.waitFor(() => assert.ok(hub.conns[1]?.got.some((m) => m.type === "capabilities")), WAIT);
    const namedCaps = hub.conns[1]?.got.find((m) => m.type === "capabilities");
    assert.equal(namedCaps?.type === "capabilities" && namedCaps.canFollowHub, false);
  } finally {
    // Not with 4001, as hub.close() does: gasho-daemon would end this process, as it ends when its registration is refused.
    for (const c of clients) c.connect = () => undefined;
    for (const { ws } of hub.conns) ws.terminate();
    hub.close();
    web.close();
  }
});
