import assert from "node:assert/strict";
import { test } from "node:test";
import { appJwt, dispatch, type Env, importPrivateKey, installationToken, runCron } from "../src/index.ts";

const DAILY = "0 20 * * *";
const CLIENT_ID = "Iv23liFXQyM9f7I8rrbi";
const INSTALLATION_ID = "188211228";
const TOKEN_URL = `https://api.github.com/app/installations/${INSTALLATION_ID}/access_tokens`;
const INSTALLATION_TOKEN = "ghs_installation";

// A key made for the tests only, in the form the Worker's secret holds: a PKCS#8 PEM.
const keys = (await crypto.subtle.generateKey(
	{ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
	true,
	["sign", "verify"],
)) as CryptoKeyPair;
const der = new Uint8Array(await crypto.subtle.exportKey("pkcs8", keys.privateKey));
const PEM = `-----BEGIN PRIVATE KEY-----\n${Buffer.from(der).toString("base64").match(/.{1,64}/g)!.join("\n")}\n-----END PRIVATE KEY-----\n`;

const env: Env = {
	DISPATCHES: {
		"*/15 * * * *": [{ repo: "4rtofl/Gasho", workflow: "release.yml", ref: "main" }],
		[DAILY]: [
			{ repo: "4rtofl/Gasho", workflow: "e2e.yml", ref: "main" },
			{ repo: "4rtofl/GashoPlugins", workflow: "e2e.yml", ref: "main", mayBeMissing: true },
		],
	},
	GITHUB_APP_CLIENT_ID: CLIENT_ID,
	GITHUB_APP_INSTALLATION_ID: INSTALLATION_ID,
	GITHUB_APP_PRIVATE_KEY: PEM,
};

function decode(part: string): Record<string, unknown> {
	return JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
}

/** Checks the JWT's signature with the test key's public half, and returns its header and payload. */
async function verifyJwt(jwt: string) {
	const [header, payload, signature] = jwt.split(".");
	const ok = await crypto.subtle.verify(
		"RSASSA-PKCS1-v1_5",
		keys.publicKey,
		Buffer.from(signature!, "base64url"),
		new TextEncoder().encode(`${header}.${payload}`),
	);
	assert.ok(ok, "the JWT's signature verifies with the public key");
	return { header: decode(header!), payload: decode(payload!) };
}

/**
 * Plays GitHub: hands out the installation token (with the status given as "token", 201 by default), answers each
 * dispatch with the status given for its repository (204 by default), and records the requests.
 */
function github(status: Record<string, number> = {}) {
	const tokenRequests: { headers: Record<string, string>; body: unknown }[] = [];
	const urls: string[] = [];
	const dispatchAuth: string[] = [];
	const fetcher = (async (url: string, init: RequestInit) => {
		const headers = init.headers as Record<string, string>;
		if (url === TOKEN_URL) {
			tokenRequests.push({ headers, body: JSON.parse(init.body as string) });
			const s = status.token ?? 201;
			return new Response(s === 201 ? JSON.stringify({ token: INSTALLATION_TOKEN, expires_at: "2026-12-02T01:00:00Z" }) : '{"message":"A JSON web token could not be decoded"}', { status: s });
		}
		urls.push(url);
		dispatchAuth.push(headers.Authorization!);
		const repo = /repos\/([^/]+\/[^/]+)\//.exec(url)?.[1] ?? "";
		const s = status[repo] ?? 204;
		return new Response(s === 204 ? null : '{"message":"Not Found"}', { status: s });
	}) as typeof fetch;
	return { tokenRequests, urls, dispatchAuth, fetcher };
}

test("the App's JWT is RS256, issued a minute ago, expires within 10 minutes, and verifies with the public key", async () => {
	const now = Date.UTC(2026, 11, 2, 0, 0, 0);
	const jwt = await appJwt(CLIENT_ID, await importPrivateKey(PEM), now);
	const { header, payload } = await verifyJwt(jwt);
	assert.deepEqual(header, { alg: "RS256", typ: "JWT" });
	const sec = now / 1000;
	assert.equal(payload.iat, sec - 60);
	assert.equal(payload.iss, CLIENT_ID);
	assert.ok((payload.exp as number) > sec && (payload.exp as number) < sec + 600, `exp ${payload.exp} is within 10 minutes of ${sec}`);
});

test("the key may come without its BEGIN/END lines, in one line, or with spaces around it", async () => {
	const body = PEM.replace(/-----[A-Z ]+-----/g, "").replace(/\s+/g, "");
	for (const pem of [body, `  ${PEM.replace(/\n/g, "\r\n")}  `, `-----BEGIN PRIVATE KEY-----${body}-----END PRIVATE KEY-----`]) {
		await verifyJwt(await appJwt(CLIENT_ID, await importPrivateKey(pem)));
	}
});

test("a PKCS#1 key is refused with how to convert it", async () => {
	await assert.rejects(importPrivateKey("-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA\n-----END RSA PRIVATE KEY-----\n"), /PKCS#1.*openssl pkcs8 -topk8 -nocrypt/);
	await assert.rejects(runCron("*/15 * * * *", { ...env, GITHUB_APP_PRIVATE_KEY: "-----BEGIN RSA PRIVATE KEY-----\nMIIE\n-----END RSA PRIVATE KEY-----" }, github().fetcher), /PKCS#1/);
	await assert.rejects(importPrivateKey("not a key"), /not a PKCS#8 PEM RSA key/);
});

test("the installation token is asked for with the JWT, for the cron's repositories and Actions: write only", async () => {
	const gh = github();
	const now = Date.UTC(2026, 11, 2, 0, 0, 0);
	await runCron(DAILY, env, gh.fetcher, () => undefined, () => now);
	assert.equal(gh.tokenRequests.length, 1);
	const { headers, body } = gh.tokenRequests[0]!;
	const jwt = /^Bearer (.+)$/.exec(headers.Authorization!)?.[1];
	assert.ok(jwt);
	const { payload } = await verifyJwt(jwt);
	assert.equal(payload.iss, CLIENT_ID);
	assert.equal(payload.iat, now / 1000 - 60);
	assert.deepEqual(body, { repositories: ["Gasho", "GashoPlugins"], permissions: { actions: "write" } });
	// Both dispatches use the installation token, not the JWT.
	assert.deepEqual(gh.dispatchAuth, [`Bearer ${INSTALLATION_TOKEN}`, `Bearer ${INSTALLATION_TOKEN}`]);

	const every15 = github();
	await runCron("*/15 * * * *", env, every15.fetcher);
	assert.deepEqual(every15.tokenRequests[0]!.body, { repositories: ["Gasho"], permissions: { actions: "write" } });
});

test("no workflow is dispatched when GitHub gives no installation token, and the cron fails with GitHub's answer", async () => {
	const gh = github({ token: 401 });
	await assert.rejects(runCron(DAILY, env, gh.fetcher), /installation token of Gasho, GashoPlugins failed: HTTP 401 .*JSON web token/);
	assert.deepEqual(gh.urls, []);
	await assert.rejects(
		installationToken(INSTALLATION_ID, "jwt", ["Gasho"], (async () => new Response("{}", { status: 201 })) as typeof fetch),
		/HTTP 201/,
	);
});

test("a cron whose workflows belong to more than one owner fails before asking for a token", async () => {
	const gh = github();
	const mixed: Env = { ...env, DISPATCHES: { [DAILY]: [...env.DISPATCHES[DAILY]!, { repo: "someone/Other", workflow: "e2e.yml", ref: "main" }] } };
	await assert.rejects(runCron(DAILY, mixed, gh.fetcher), /more than one owner \(4rtofl, someone\)/);
	assert.equal(gh.tokenRequests.length, 0);
});

test("dispatches the workflow on the branch with the token", async () => {
	const calls: { url: string; init: RequestInit }[] = [];
	await dispatch({ repo: "4rtofl/Gasho", workflow: "release.yml", ref: "main" }, "token", (async (url: string, init: RequestInit) => {
		calls.push({ url, init });
		return new Response(null, { status: 204 });
	}) as typeof fetch);
	assert.equal(calls.length, 1);
	assert.equal(calls[0].url, "https://api.github.com/repos/4rtofl/Gasho/actions/workflows/release.yml/dispatches");
	assert.equal(calls[0].init.method, "POST");
	const headers = calls[0].init.headers as Record<string, string>;
	assert.equal(headers.Authorization, "Bearer token");
	assert.ok(headers["User-Agent"]);
	assert.deepEqual(JSON.parse(calls[0].init.body as string), { ref: "main" });
});

test("throws with GitHub's answer when the dispatch is refused", async () => {
	await assert.rejects(
		dispatch({ repo: "4rtofl/Gasho", workflow: "release.yml", ref: "main" }, "token", (async () => new Response('{"message":"Bad credentials"}', { status: 401 })) as typeof fetch),
		/HTTP 401 .*Bad credentials/,
	);
});

test("each cron dispatches its own workflows", async () => {
	const every15 = github();
	await runCron("*/15 * * * *", env, every15.fetcher);
	assert.deepEqual(every15.urls, ["https://api.github.com/repos/4rtofl/Gasho/actions/workflows/release.yml/dispatches"]);
	const daily = github();
	await runCron(DAILY, env, daily.fetcher);
	assert.deepEqual(daily.urls.sort(), [
		"https://api.github.com/repos/4rtofl/Gasho/actions/workflows/e2e.yml/dispatches",
		"https://api.github.com/repos/4rtofl/GashoPlugins/actions/workflows/e2e.yml/dispatches",
	]);
	await assert.rejects(runCron("0 0 * * *", env, daily.fetcher), /nothing to dispatch/);
});

test("a workflow that may be missing is only logged when GitHub has none; any other failure still throws", async () => {
	const logs: string[] = [];
	await runCron(DAILY, env, github({ "4rtofl/GashoPlugins": 404 }).fetcher, (s) => logs.push(s));
	assert.deepEqual(logs, ["4rtofl/GashoPlugins has no e2e.yml yet (HTTP 404); not dispatched"]);
	await assert.rejects(runCron(DAILY, env, github({ "4rtofl/GashoPlugins": 401 }).fetcher, () => undefined), /GashoPlugins e2e.yml failed: HTTP 401/);
	// Gasho's own is not one that may be missing: the other is still dispatched, and the cron fails.
	const both = github({ "4rtofl/Gasho": 404 });
	await assert.rejects(runCron(DAILY, env, both.fetcher, () => undefined), /4rtofl\/Gasho e2e.yml failed: HTTP 404/);
	assert.equal(both.urls.length, 2);
});
