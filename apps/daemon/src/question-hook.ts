// The PermissionRequest hook of the sessions Gasho starts, for Claude's questions (hooks.ts: questionHooks). Claude Code
// runs it with the question as JSON on stdin; it passes that to gasho-daemon's hook server, waits until the question is
// answered in Gasho, and prints the reply. It prints nothing when gasho-daemon is away or gives no decision: Claude
// Code's own dialog then stays. A command, not an HTTP hook: on a machine with Claude Code's sandbox on, HTTP hooks to
// 127.0.0.1 were answered 403 and never reached gasho-daemon (2.1.332).
import http from "node:http";

const chunks: Buffer[] = [];
for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
const secret = process.env.GASHO_STATUSLINE_SECRET;
const headers = { "content-type": "application/json", ...(secret ? { "x-gasho-secret": secret } : {}) };
// Not fetch: it gives up after 5 minutes without a response, and a question waits up to an hour.
const req = http.request(process.argv[2] ?? "", { method: "POST", headers, agent: false }, (res) => {
  if (res.statusCode === 200) res.pipe(process.stdout);
  else res.resume();
});
req.on("error", () => undefined);
req.end(Buffer.concat(chunks));
