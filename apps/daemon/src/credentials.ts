// The working server's registration with the Gasho server, stored in ~/.config/gasho/daemon.json (mode 0600).
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { PairRequest, PairResponse } from "@gasho/protocol";

export interface Credentials {
  /** Base URL of the Gasho server, e.g. http://192.168.1.10:7740 */
  server: string;
  machineId: string;
  token: string;
  name: string;
}

export function credentialsPath(env: NodeJS.ProcessEnv = process.env): string {
  return env.GASHO_DAEMON_CONFIG ?? path.join(os.homedir(), ".config", "gasho", "daemon.json");
}

export async function loadCredentials(file: string): Promise<Credentials> {
  let raw: string;
  try {
    raw = await fs.readFile(file, "utf8");
  } catch {
    throw new Error(`${file} not found. Register this machine first: node src/cli.ts register --server <url> --code <code>`);
  }
  const c = JSON.parse(raw) as Partial<Credentials>;
  if (!c.server || !c.machineId || !c.token) throw new Error(`${file} is incomplete; register this machine again`);
  return { server: c.server, machineId: c.machineId, token: c.token, name: c.name ?? "" };
}

export async function saveCredentials(file: string, c: Credentials): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
  await fs.writeFile(file, `${JSON.stringify(c, null, 2)}\n`, { mode: 0o600 });
  await fs.chmod(file, 0o600);
}

/**
 * Writes `server` into the registration in `file`, keeping the rest: the token and the machine id are the same on the
 * Gasho server's new port. Only when the registration there is still the one for `machineId`.
 */
export async function moveServer(file: string, machineId: string, server: string): Promise<void> {
  const c = await loadCredentials(file);
  if (c.machineId !== machineId) throw new Error(`${file} now holds another registration`);
  await saveCredentials(file, { ...c, server });
}

/**
 * Where `server` says the Gasho server now is: its /.well-known/gasho-hub answers `{"hub":"http://<host>:7742"}` once the
 * screen (gasho-web) has taken over its port (4rtofl/Gasho.Epic#4). The origin of that URL; throws why there is none.
 */
export async function discoverHub(server: string, timeoutMs = 5000): Promise<string> {
  const at = new URL("/.well-known/gasho-hub", new URL(server).origin);
  let text: string;
  try {
    const res = await fetch(at, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) throw new Error(String(res.status));
    text = await res.text();
  } catch (e) {
    throw new Error(`${at.href}: ${e instanceof Error ? e.message : String(e)}`);
  }
  let v: unknown;
  try {
    v = JSON.parse(text);
  } catch {
    throw new Error(`${at.href}: not JSON`);
  }
  const hub = v && typeof v === "object" ? (v as { hub?: unknown }).hub : undefined;
  if (typeof hub !== "string") throw new Error(`${at.href}: no hub in the answer`);
  let found: URL;
  try {
    found = new URL(hub);
  } catch {
    throw new Error(`${at.href}: not a URL: ${hub}`);
  }
  if (found.protocol !== "http:" && found.protocol !== "https:") throw new Error(`${at.href}: not an http(s) URL: ${hub}`);
  return found.origin;
}

/** http(s)://host:port -> ws(s)://host:port/ws/daemon */
export function daemonUrl(server: string): string {
  const u = new URL(server);
  u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
  u.pathname = "/ws/daemon";
  u.search = "";
  return u.toString();
}

/** Exchanges a registration code for this machine's id and token. */
export async function register(server: string, code: string, name: string): Promise<Credentials> {
  const base = new URL(server);
  const body: PairRequest = { code, kind: "machine", name };
  const res = await fetch(new URL("/api/pair", base), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Partial<PairResponse> & { error?: string };
  if (!res.ok || !data.deviceId || !data.token) {
    throw new Error(`registration failed (${res.status}): ${data.error ?? res.statusText}`);
  }
  return { server: base.origin, machineId: data.deviceId, token: data.token, name: data.name ?? name };
}
