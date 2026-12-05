// Keeps a WebSocket connection to gasho-hub, reconnecting with backoff.
// Uses the WebSocket client built into Node.js.
import type { DaemonToHub, HubToDaemon } from "@gasho/protocol";
import { daemonUrl, discoverHub } from "./credentials.ts";
import { log } from "./util.ts";

/** Close code the Gasho server uses for unknown or revoked registrations. */
const CLOSE_INVALID_CREDENTIALS = 4001;

export interface HubClientOptions {
  url: string;
  hello: () => DaemonToHub;
  onReady: () => void;
  onMessage: (m: HubToDaemon) => void;
  /** Called instead of reconnecting when the Gasho server rejects the registration. */
  onRejected: (reason: string) => void;
  /**
   * The Gasho server's URL in daemon.json (http(s)://host:port), absent when GASHO_HUB_URL names the connection. When
   * `url` opens no WebSocket, this URL's /.well-known/gasho-hub is asked where the Gasho server went: once the screen
   * (gasho-web) has taken over the port the daemon registered with, it answers there (4rtofl/Gasho.Epic#4).
   */
  server?: string;
  /** Told the Gasho server's new URL once the Gasho server there has welcomed the daemon: daemon.json is rewritten. */
  onMoved?: (server: string) => void;
}

export class HubClient {
  private opts: HubClientOptions;
  /** The WebSocket connected to: `opts.url`, then the one of the Gasho server found at /.well-known/gasho-hub. */
  private url: string;
  private server: string | undefined;
  /** The Gasho server that /.well-known/gasho-hub named, being tried: its URL and its WebSocket's. */
  private trying: { server: string; url: string } | undefined;
  private ws: WebSocket | undefined;
  private ready = false;
  private backoff = 1000;
  /** Hook events are kept while disconnected; other messages are rebuilt on reconnect. */
  private queue: DaemonToHub[] = [];

  constructor(opts: HubClientOptions) {
    this.opts = opts;
    this.url = opts.url;
    this.server = opts.server;
  }

  connect(): void {
    const target = this.trying?.url ?? this.url;
    const ws = new WebSocket(target);
    this.ws = ws;
    let opened = false;
    ws.addEventListener("open", () => {
      opened = true;
      ws.send(JSON.stringify(this.opts.hello()));
    });
    ws.addEventListener("message", (ev) => {
      let msg: HubToDaemon;
      try {
        msg = JSON.parse(String(ev.data)) as HubToDaemon;
      } catch {
        return;
      }
      if (msg.type === "welcome") {
        this.ready = true;
        this.backoff = 1000;
        log(`hub: connected to ${target}`);
        const moved = this.trying;
        if (moved) {
          this.trying = undefined;
          log(`hub: the Gasho server moved from ${this.server} to ${moved.server}`);
          this.server = moved.server;
          this.url = moved.url;
          this.opts.onMoved?.(moved.server);
        }
        this.opts.onReady();
        for (const m of this.queue.splice(0)) this.send(m);
        return;
      }
      this.opts.onMessage(msg);
    });
    ws.addEventListener("close", (ev) => {
      if (this.ready) log(`hub: disconnected (${ev.code} ${ev.reason})`);
      this.ready = false;
      this.ws = undefined;
      void this.closed(ev.code, ev.reason, opened);
    });
    ws.addEventListener("error", () => {
      // A close event follows and schedules the reconnect.
    });
  }

  private async closed(code: number, reason: string, opened: boolean): Promise<void> {
    // The Gasho server that was named did not take the daemon: back to the URL in daemon.json, which is left as it is.
    const named = this.trying;
    this.trying = undefined;
    if (named) {
      log(`hub: ${named.server} did not take this machine (${code} ${reason}); trying ${this.url} again`);
    } else if (!opened && this.server) {
      // A WebSocket that opened and then closed is the Gasho server's: it is not looked for again.
      const server = this.server;
      const found = await discoverHub(server).catch((e: unknown) => {
        log(`hub: ${e instanceof Error ? e.message : String(e)}`);
        return undefined;
      });
      const url = found && daemonUrl(found);
      if (found && url && url !== this.url) {
        log(`hub: ${server} says the Gasho server is at ${found}`);
        this.trying = { server: found, url };
        this.connect();
        return;
      }
    }
    if (code === CLOSE_INVALID_CREDENTIALS && !named) {
      this.opts.onRejected(reason || "invalid credentials");
      return;
    }
    setTimeout(() => this.connect(), this.backoff);
    this.backoff = Math.min(this.backoff * 2, 30_000);
  }

  get connected(): boolean {
    return this.ready;
  }

  send(m: DaemonToHub): void {
    if (this.ready && this.ws) {
      this.ws.send(JSON.stringify(m));
    } else if (m.type === "hook") {
      this.queue.push(m);
      if (this.queue.length > 500) this.queue.shift();
    }
  }
}
