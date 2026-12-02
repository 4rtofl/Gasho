// Updating gasho-daemon from Gasho: the versions are installed with a fake npm (which "installs" a cli.js that prints
// its version), in a layout in a temporary folder; nothing is downloaded and no process ends.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import type { DaemonUpdateInfo, HubToDaemon } from "@gasho/protocol";
import { loadConfig } from "../src/config.ts";
import { DAEMON_VERSION, Daemon, TRIAL_START_LIMIT_MS } from "../src/daemon.ts";
import { BINARY_PATH, cliIn, type Install, layoutOf, type Layout, serviceCommand } from "../src/install.ts";
import {
  beginTrial,
  currentVersion,
  installedVersions,
  readTrial,
  runServiceCommands,
  serviceCommandsArgv,
  type ServiceUndo,
  startOnTrial,
  stoppedOnTrial,
  switchTo,
  TRIAL_MS,
  UPDATE_EXIT_CODE,
  Updater,
  versionsInUse,
} from "../src/self-update.ts";
import { LAUNCHD_LABEL, launchdPlist, launchdReplaceCommands, type ServiceStep, systemdUnit } from "../src/setup.ts";

/**
 * A stand-in for npm: `install <name>@<version>` makes node_modules/<name>/lib/cli.js in the folder it runs in, which
 * prints the version (FAKE_PRINTS: another one; FAKE_NPM_FAIL: npm fails instead; FAKE_BINARY: a binary at that path
 * of the package instead of lib/cli.js, as the Rust gasho-daemon's package has).
 */
const FAKE_NPM = `#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
if (process.env.FAKE_NPM_FAIL) {
  console.error("npm error code E404");
  console.error("npm error 404 Not Found - GET https://npm.pkg.github.com/@4rtofl%2fgasho-daemon");
  process.exit(1);
}
const spec = process.argv[process.argv.length - 1];
const at = spec.lastIndexOf("@");
const name = spec.slice(0, at);
const version = process.env.FAKE_PRINTS || spec.slice(at + 1);
const pkg = path.join(process.cwd(), "node_modules", ...name.split("/"));
if (process.env.FAKE_BINARY) {
  const binary = path.join(pkg, process.env.FAKE_BINARY);
  fs.mkdirSync(path.dirname(binary), { recursive: true });
  fs.writeFileSync(binary, "#!/bin/sh\\necho " + version + "\\n", { mode: 0o755 });
  process.exit(0);
}
const lib = path.join(pkg, "lib");
fs.mkdirSync(lib, { recursive: true });
fs.writeFileSync(path.join(lib, "cli.js"), "console.log(" + JSON.stringify(version) + ");\\n");
`;

async function setup(): Promise<{ dir: string; layout: Layout; npm: string }> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gasho-update-"));
  const layout = layoutOf({ GASHO_DAEMON_HOME: path.join(dir, "daemon") });
  const npm = path.join(dir, "npm");
  await fs.writeFile(npm, FAKE_NPM, { mode: 0o755 });
  return { dir, layout, npm };
}

/** A version installed as an update would have installed it. */
async function installed(layout: Layout, version: string): Promise<void> {
  const cli = cliIn(path.join(layout.versions, version));
  await fs.mkdir(path.dirname(cli), { recursive: true });
  await fs.writeFile(cli, `console.log(${JSON.stringify(version)});\n`);
}

interface Run {
  updater: Updater;
  /** The update's state at each change. */
  states: DaemonUpdateInfo[];
  exited: Promise<number>;
}

function updater(
  o: {
    layout: Layout;
    npm: string;
    version?: string;
    install?: Install;
    service?: boolean;
    env?: NodeJS.ProcessEnv;
    waiting?: () => number;
    waitMs?: number;
    now?: () => number;
    serviceFile?: { path: string; home: string };
    platform?: NodeJS.Platform;
    serviceCommands?: (steps: ServiceStep[], detached: boolean, undo?: ServiceUndo) => Promise<void>;
    log?: (s: string) => void;
  },
): Run {
  const states: DaemonUpdateInfo[] = [];
  let exit: (code: number) => void = () => undefined;
  const exited = new Promise<number>((resolve) => (exit = resolve));
  const version = o.version ?? "0.14.0";
  const u = new Updater({
    install: o.install ?? { kind: "managed", version },
    layout: o.layout,
    version,
    service: o.service ?? true,
    npm: o.npm,
    node: process.execPath,
    env: { ...process.env, ...o.env },
    waiting: o.waiting ?? (() => 0),
    changed: () => states.push(u.info()),
    exit: (code) => exit(code),
    log: o.log ?? (() => undefined),
    waitMs: o.waitMs,
    pollMs: 10,
    now: o.now,
    serviceFile: o.serviceFile,
    platform: o.platform,
    serviceCommands: o.serviceCommands,
  });
  return { updater: u, states, exited };
}

/** Waits until the update has ended, by failing or by ending the process. */
async function settled(r: Run): Promise<"exited" | "failed"> {
  for (let i = 0; i < 500; i++) {
    if (r.states.at(-1)?.failed) return "failed";
    if (r.states.at(-1)?.progress?.step === "restart") {
      assert.equal(await r.exited, UPDATE_EXIT_CODE);
      return "exited";
    }
    await new Promise((res) => setTimeout(res, 10));
  }
  throw new Error("the update did not end");
}

test("only a gasho-daemon installed by service install and run as its service can be updated from Gasho", async () => {
  const { layout, npm } = await setup();
  const repo = updater({ layout, npm, install: { kind: "repo", repo: "/r" } }).updater.info();
  assert.equal(repo.canUpdate, false);
  assert.match(repo.reason ?? "", /git pull/);
  assert.equal(repo.command, undefined);

  const npx = updater({ layout, npm, install: { kind: "npx" } }).updater.info();
  assert.equal(npx.canUpdate, false);
  assert.equal(npx.command, "npx @4rtofl/gasho-daemon@latest service install");

  const foreground = updater({ layout, npm, service: false }).updater.info();
  assert.equal(foreground.canUpdate, false);
  assert.match(foreground.reason ?? "", /常駐させずに/);
  assert.equal(foreground.command, "npx @4rtofl/gasho-daemon@latest service install");

  const r = updater({ layout, npm });
  assert.deepEqual(r.updater.info(), {
    canUpdate: true,
    installed: undefined,
    previous: undefined,
    progress: undefined,
    failed: undefined,
    rolledBack: undefined,
    trialMs: 60_000,
  });
  assert.deepEqual(r.updater.start("latest"), { ok: false, error: "版の指定が正しくありません。" });
  assert.deepEqual(r.updater.start("0.14.0"), { ok: false, error: "すでに 0.14.0 で動いています。" });
  assert.equal(updater({ layout, npm, install: { kind: "npx" } }).updater.start("0.15.0").ok, false);
});

test("an update installs the version beside the running one, checks it, switches current and ends for the service to start it", async () => {
  const { layout, npm } = await setup();
  await installed(layout, "0.14.0");
  await switchTo(layout, "0.14.0");
  const r = updater({ layout, npm });
  await r.updater.load();
  assert.deepEqual(r.updater.start("0.15.0"), { ok: true });
  assert.equal(r.updater.start("0.15.1").error, "0.15.0 に更新している途中です。");
  assert.equal(await settled(r), "exited");
  assert.deepEqual(
    r.states.map((s) => s.progress?.step),
    ["install", "check", "restart"],
  );
  assert.equal(await currentVersion(layout), "0.15.0");
  assert.equal(await fs.readlink(layout.current), path.join("versions", "0.15.0"));
  assert.deepEqual(await installedVersions(layout), ["0.14.0", "0.15.0"]);
  // Nothing half-done is left in versions.
  assert.deepEqual((await fs.readdir(layout.versions)).sort(), ["0.14.0", "0.15.0"]);

  // The new version is on trial: its starts are counted.
  const trial = readTrial(layout.trialFile);
  assert.deepEqual([trial?.from, trial?.to, trial?.starts], ["0.14.0", "0.15.0", 0]);

  // The new version knows the one it replaced, to go back to; going back installs nothing, also while on trial.
  const next = updater({ layout, npm, version: "0.15.0", env: { FAKE_NPM_FAIL: "1" } });
  await next.updater.load();
  assert.equal(next.updater.info().progress?.step, "trial");
  assert.equal(next.updater.info().previous, "0.14.0");
  assert.deepEqual(next.updater.info().installed, ["0.14.0"]);
  assert.deepEqual(next.updater.start("0.14.0"), { ok: true });
  assert.equal(await settled(next), "exited");
  assert.equal(await currentVersion(layout), "0.14.0");
  // The version on trial was replaced as if it had been confirmed: going back is on trial in turn.
  const back = readTrial(layout.trialFile);
  assert.deepEqual([back?.from, back?.to], ["0.15.0", "0.14.0"]);
});

test("a version on trial counts its first start, is tried again after a stop, and is confirmed after its check", async () => {
  const { layout, npm } = await setup();
  for (const v of ["0.13.0", "0.14.0", "0.15.0"]) await installed(layout, v);
  await switchTo(layout, "0.14.0");
  await beginTrial(layout, "0.14.0", "0.15.0", 5);
  await fs.writeFile(layout.updateFile, JSON.stringify({ from: "0.14.0", to: "0.15.0", at: 5 }));
  assert.equal(await currentVersion(layout), "0.15.0");

  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined), undefined);
  assert.equal(readTrial(layout.trialFile)?.starts, 1);
  // Stopped before gasho-daemon got going (cli.ts): tried again, too.
  stoppedOnTrial(layout, "0.15.0");
  assert.equal(readTrial(layout.trialFile)?.starts, 0);
  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined), undefined);
  assert.equal(readTrial(layout.trialFile)?.starts, 1);
  const r = updater({ layout, npm, version: "0.15.0" });
  await r.updater.load();
  assert.ok(r.updater.onTrial());
  assert.deepEqual(r.updater.info().progress, { version: "0.15.0", step: "trial", at: 5 });
  assert.equal(r.updater.info().previous, "0.14.0");
  // Started by hand rather than by the service: not on trial.
  const byHand = updater({ layout, npm, version: "0.15.0", service: false });
  await byHand.updater.load();
  assert.ok(!byHand.updater.onTrial());

  // A stop is not a failure: the next start tries it again rather than going back.
  r.updater.stoppedOnTrial();
  assert.equal(readTrial(layout.trialFile)?.starts, 0);
  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined), undefined);
  assert.equal(await currentVersion(layout), "0.15.0");

  await r.updater.confirm(async () => "");
  assert.ok(!r.updater.onTrial());
  assert.ok(!existsSync(layout.trialFile));
  assert.equal(r.updater.info().progress, undefined);
  assert.equal(r.updater.info().previous, "0.14.0");
  assert.deepEqual((await fs.readdir(layout.versions)).sort(), ["0.14.0", "0.15.0"]);
  // Confirmed, its starts are no longer counted.
  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined), undefined);
  assert.ok(!existsSync(layout.trialFile));
});

test("a GASHO_DAEMON_PROBATION_MS that is no length of time, or over an hour, leaves the trial at its default", () => {
  const creds = { server: "http://127.0.0.1:1", machineId: "m", token: "t", name: "n" };
  // Empty or not a number would confirm a version at once, without the screen saying it would go back.
  // Over an hour, the Gasho server does not take it; over about 24 days, setTimeout would end the trial at once.
  for (const v of ["", "soon", "0", "-5", "Infinity", "3600001", "3000000000"]) {
    assert.equal(loadConfig(creds, { GASHO_DAEMON_PROBATION_MS: v }).trialMs, TRIAL_MS, v);
  }
  assert.equal(loadConfig(creds, { GASHO_DAEMON_PROBATION_MS: "20000" }).trialMs, 20_000);
  assert.equal(loadConfig(creds, { GASHO_DAEMON_PROBATION_MS: "3600000" }).trialMs, 3600_000);
  // A fraction is rounded to whole milliseconds; one that rounds to 0 is no length of time.
  assert.equal(loadConfig(creds, { GASHO_DAEMON_PROBATION_MS: "20000.6" }).trialMs, 20_001);
  assert.equal(loadConfig(creds, { GASHO_DAEMON_PROBATION_MS: "1.5" }).trialMs, 2);
  assert.equal(loadConfig(creds, { GASHO_DAEMON_PROBATION_MS: "0.4" }).trialMs, TRIAL_MS);
});

test("a version on trial is confirmed even when the versions no longer used cannot be removed", async (t) => {
  const { layout, npm } = await setup();
  for (const v of ["0.13.0", "0.14.0", "0.15.0"]) await installed(layout, v);
  await switchTo(layout, "0.14.0");
  await beginTrial(layout, "0.14.0", "0.15.0", 5);
  await startOnTrial(layout, "0.15.0", () => undefined);
  const r = updater({ layout, npm, version: "0.15.0" });
  await r.updater.load();
  // 0.13.0 cannot be removed (EACCES): the process must not end for it, as its trial is over.
  await fs.chmod(layout.versions, 0o555);
  t.after(() => fs.chmod(layout.versions, 0o755));
  await r.updater.confirm(async () => "");
  assert.ok(!r.updater.onTrial());
  assert.ok(!existsSync(layout.trialFile));
  assert.ok(existsSync(path.join(layout.versions, "0.13.0")));
});

/**
 * This version of gasho-daemon, just started by an update from 0.14.0 and on trial, with its timers moved by the test.
 * How it would end is recorded in `exits`; what it serves is the test's to set.
 */
async function daemonOnTrial(t: TestContext): Promise<{ d: Record<string, any>; exits: number[]; layout: Layout; npm: string }> {
  const { dir, layout, npm } = await setup();
  for (const v of ["0.14.0", DAEMON_VERSION]) await installed(layout, v);
  await switchTo(layout, "0.14.0");
  await beginTrial(layout, "0.14.0", DAEMON_VERSION, 5);
  await startOnTrial(layout, DAEMON_VERSION, () => undefined);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const before = process.listeners("uncaughtException");
  t.after(() => {
    for (const l of process.listeners("uncaughtException")) if (!before.includes(l)) process.off("uncaughtException", l);
  });
  const d = new Daemon(
    {
      hubUrl: "ws://127.0.0.1:1",
      machineId: "m",
      token: "t",
      hookPort: 0,
      claudeDir: path.join(dir, "claude-dir"),
      claudeBin: "claude",
      ghBin: "gh",
      pollIntervalMs: 60_000,
      stateDir: dir,
      attachmentsDir: path.join(dir, "attachments"),
      trialMs: 60_000,
    } as ConstructorParameters<typeof Daemon>[0],
    { update: { install: { kind: "managed", version: DAEMON_VERSION }, layout, service: true } },
  ) as unknown as Record<string, any>;
  const exits: number[] = [];
  d.exit = async (code: number) => void exits.push(code);
  return { d, exits, layout, npm };
}

/** Why 0.14.0, gone back to at the next start, says the version on trial did not start well. */
async function wentBackFor(layout: Layout, npm: string): Promise<string | undefined> {
  assert.equal(await startOnTrial(layout, DAEMON_VERSION, () => undefined), "0.14.0");
  const back = updater({ layout, npm, version: "0.14.0" });
  await back.updater.load();
  return back.updater.info().rolledBack?.error;
}

/** Lets what is under way run until `done`, as timers do not move by themselves. */
async function until(done: () => boolean): Promise<void> {
  while (!done()) await new Promise((resolve) => setImmediate(resolve));
}

test("a version on trial that fails to start ends at once, and the version before says why", async (t) => {
  const { d, exits, layout, npm } = await daemonOnTrial(t);
  // The end of the trial is not reached: the reason must be the start's own, not that the hook server did not answer.
  d.serve = async () => {
    throw new Error("repos.json を読めませんでした");
  };
  await d.start();
  assert.deepEqual(exits, [1]);
  assert.equal(await wentBackFor(layout, npm), "repos.json を読めませんでした");
});

test("a version on trial whose start takes longer than the trial is confirmed once it has been up for the trial", async (t) => {
  const { d, exits, layout } = await daemonOnTrial(t);
  // As a start that waits for terminals that do not answer: the hook server answers only once it is over.
  let up = false;
  let finish: (() => void) | undefined;
  d.serve = () => new Promise<void>((resolve) => (finish = resolve));
  d.trialProblem = async () => (up ? undefined : "hooks の待ち受けが答えませんでした");
  const confirm = d.updater.confirm.bind(d.updater);
  let confirmed = false;
  d.updater.confirm = async () => {
    await confirm(async () => "");
    confirmed = true;
  };
  let rewritten = false;
  d.updater.rewriteService = async () => void (rewritten = confirmed);
  const starting = d.start();
  await until(() => finish !== undefined);
  // Past the trial, still starting: a check of the hook server now would end it.
  t.mock.timers.tick(2 * 60_000);
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(exits, []);
  up = true;
  finish?.();
  await starting;
  t.mock.timers.tick(60_000);
  await until(() => confirmed || exits.length > 0);
  assert.deepEqual(exits, []);
  assert.ok(!existsSync(layout.trialFile));
  // Then, the service's file of the form before is rewritten.
  await until(() => rewritten);
});

test("a version on trial whose start does not end in the limit ends, and the version before says why", async (t) => {
  const { d, exits, layout, npm } = await daemonOnTrial(t);
  let called = false;
  d.serve = () => {
    called = true;
    return new Promise<void>(() => undefined);
  };
  void d.start();
  await until(() => called);
  t.mock.timers.tick(TRIAL_START_LIMIT_MS);
  assert.deepEqual(exits, [1]);
  assert.equal(await wentBackFor(layout, npm), "起動が5分のうちに終わりませんでした。");
});

test("a version on trial that ended before it was confirmed goes back at its next start, and the version before says why for a week", async () => {
  const { layout, npm } = await setup();
  for (const v of ["0.14.0", "0.15.0"]) await installed(layout, v);
  await switchTo(layout, "0.14.0");
  await beginTrial(layout, "0.14.0", "0.15.0", 5);
  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined), undefined);
  const r = updater({ layout, npm, version: "0.15.0" });
  await r.updater.load();
  r.updater.recordFailure("Cannot read properties of undefined");

  const logged: string[] = [];
  assert.equal(await startOnTrial(layout, "0.15.0", (s) => logged.push(s), 1000), "0.14.0");
  assert.equal(await currentVersion(layout), "0.14.0");
  assert.ok(!existsSync(layout.trialFile));
  assert.ok(!existsSync(layout.lastErrorFile));
  assert.match(logged.join("\n"), /0\.15\.0 did not start well; went back to 0\.14\.0/);
  const at = (now: number) => {
    const back = updater({ layout, npm, version: "0.14.0", now: () => now });
    return back.updater.load().then(() => back.updater.info().rolledBack);
  };
  assert.deepEqual(await at(1000 + 3600_000), { from: "0.15.0", to: "0.14.0", error: "Cannot read properties of undefined", at: 1000 });
  assert.equal(await at(1000 + 8 * 24 * 3600_000), undefined);

  // One that ended without saying why (killed) goes back all the same.
  await beginTrial(layout, "0.14.0", "0.15.0", 2000);
  await startOnTrial(layout, "0.15.0", () => undefined);
  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined, 3000), "0.14.0");
  assert.equal((await at(3000))?.error, "起動したあと、確かめが済む前に止まりました。");

  // A trial of another version than current (a switch that did not finish) is forgotten.
  await fs.writeFile(layout.trialFile, JSON.stringify({ from: "0.14.0", to: "0.16.0", at: 1, starts: 1 }));
  assert.equal(await startOnTrial(layout, "0.14.0", () => undefined), undefined);
  assert.ok(!existsSync(layout.trialFile));
  assert.equal(await currentVersion(layout), "0.14.0");

  // With the version before gone, there is nothing to go back to.
  await beginTrial(layout, "0.14.0", "0.15.0", 4000);
  await startOnTrial(layout, "0.15.0", () => undefined);
  await fs.rm(path.join(layout.versions, "0.14.0"), { recursive: true });
  assert.equal(await startOnTrial(layout, "0.15.0", () => undefined), undefined);
  assert.equal(await currentVersion(layout), "0.15.0");
  assert.ok(!existsSync(layout.trialFile));
});

test("a failed install or a version that does not start changes nothing, and says why", async () => {
  const { layout, npm } = await setup();
  await installed(layout, "0.14.0");
  await switchTo(layout, "0.14.0");

  const notFound = updater({ layout, npm, env: { FAKE_NPM_FAIL: "1" } });
  notFound.updater.start("0.15.0");
  assert.equal(await settled(notFound), "failed");
  const failed = notFound.states.at(-1)?.failed;
  assert.equal(failed?.version, "0.15.0");
  assert.match(failed?.error ?? "", /npm で @4rtofl\/gasho-daemon@0\.15\.0 を入れられませんでした/);
  assert.match(failed?.error ?? "", /404 Not Found/);
  assert.equal(notFound.states.at(-1)?.progress, undefined);
  assert.equal(await currentVersion(layout), "0.14.0");
  assert.deepEqual(await fs.readdir(layout.versions), ["0.14.0"]);

  const wrong = updater({ layout, npm, env: { FAKE_PRINTS: "0.13.9" } });
  wrong.updater.start("0.15.0");
  assert.equal(await settled(wrong), "failed");
  assert.equal(wrong.states.at(-1)?.failed?.error, "入れた gasho-daemon が 0.15.0 ではなく 0.13.9 でした。");
  assert.equal(await currentVersion(layout), "0.14.0");
  // A new update clears the failure.
  const again = updater({ layout, npm });
  await again.updater.load();
  assert.deepEqual(again.updater.info().installed, ["0.15.0"]);
});

test("an update waits for the inputs still to be typed, and gives up when they stay", async () => {
  const { layout, npm } = await setup();
  await installed(layout, "0.14.0");
  await switchTo(layout, "0.14.0");

  let left = 3;
  const waits = updater({ layout, npm, waiting: () => (left > 0 ? left-- : 0) });
  waits.updater.start("0.15.0");
  assert.equal(await settled(waits), "exited");
  assert.deepEqual(
    waits.states.map((s) => s.progress?.step),
    ["install", "check", "wait", "restart"],
  );

  await switchTo(layout, "0.14.0");
  const stuck = updater({ layout, npm, waiting: () => 2, waitMs: 50 });
  stuck.updater.start("0.15.1");
  assert.equal(await settled(stuck), "failed");
  assert.match(stuck.states.at(-1)?.failed?.error ?? "", /送るのを待っている入力が 2 件残っているので、更新をやめました/);
  assert.equal(await currentVersion(layout), "0.14.0");
  assert.ok(existsSync(cliIn(path.join(layout.versions, "0.15.1"))), "the installed version stays, for the next try");
});

/** A service's file running `argv` in the form `service install` writes on `platform`. */
function serviceText(platform: "linux" | "darwin", argv: string[], home: string): string {
  const input = { node: process.execPath, argv, cwd: home, path: "/usr/bin:/bin", home };
  return platform === "linux" ? systemdUnit(input) : launchdPlist(input);
}

/** The service's file as `service install` writes it now, and as it wrote it before (Node.js on lib/cli.js). */
function serviceTexts(platform: "linux" | "darwin", layout: Layout, home: string): { now: string; before: string } {
  const argv = serviceCommand({ kind: "managed", version: "0.40.0" }, process.execPath, "0.40.0", home, layout).argv;
  return { now: serviceText(platform, argv, home), before: serviceText(platform, [process.execPath, cliIn(layout.current)], home) };
}

test("a version without lib/cli.js is installed when it has the binary for this machine, which checks it, once the service's file starts it", async () => {
  const { dir, layout, npm } = await setup();
  await installed(layout, "0.40.0");
  await switchTo(layout, "0.40.0");
  const file = path.join(dir, "gasho-daemon.service");
  const { now, before } = serviceTexts("linux", layout, dir);
  const serviceFile = { path: file, home: dir };
  const binary = { FAKE_BINARY: BINARY_PATH };

  // The service's file of the form before would start lib/cli.js, which is not there: refused before the switch.
  await fs.writeFile(file, before);
  const refused = updater({ layout, npm, version: "0.40.0", env: binary, serviceFile });
  refused.updater.start("0.41.0");
  assert.equal(await settled(refused), "failed");
  assert.match(refused.states.at(-1)?.failed?.error ?? "", /0\.41\.0 には lib\/cli\.js が無いので.*npx @4rtofl\/gasho-daemon@latest service install/);
  assert.equal(await currentVersion(layout), "0.40.0");

  await fs.writeFile(file, now);
  // The binary is what is checked: one that says another version is refused.
  const wrong = updater({ layout, npm, version: "0.40.0", env: { ...binary, FAKE_PRINTS: "0.41.9" }, serviceFile });
  wrong.updater.start("0.42.0");
  assert.equal(await settled(wrong), "failed");
  assert.equal(wrong.states.at(-1)?.failed?.error, "入れた gasho-daemon が 0.42.0 ではなく 0.41.9 でした。");
  // Neither lib/cli.js nor a binary for this machine: not installed.
  const other = updater({ layout, npm, version: "0.40.0", env: { FAKE_BINARY: path.join("native", "plan9-mips", "gasho-daemon") }, serviceFile });
  other.updater.start("0.43.0");
  assert.equal(await settled(other), "failed");
  assert.match(other.states.at(-1)?.failed?.error ?? "", /lib\/cli\.js も、このマシンの実行できる native\/.+\/gasho-daemon もありません/);

  const r = updater({ layout, npm, version: "0.40.0", env: binary, serviceFile });
  r.updater.start("0.41.0");
  assert.equal(await settled(r), "exited");
  assert.equal(await currentVersion(layout), "0.41.0");
  // 0.42.0 stays installed after its check failed, as any.
  assert.deepEqual(await installedVersions(layout), ["0.40.0", "0.41.0", "0.42.0"]);

  // A version that has gone on from it, on trial and ended unconfirmed, goes back to it.
  await installed(layout, "0.44.0");
  await beginTrial(layout, "0.41.0", "0.44.0", 5);
  await startOnTrial(layout, "0.44.0", () => undefined);
  assert.equal(await startOnTrial(layout, "0.44.0", () => undefined), "0.41.0");
  assert.equal(await currentVersion(layout), "0.41.0");
});

test("once confirmed as the service, a service's file of the form before is rewritten once: systemd reads it again, launchd once no input is left to type, apart", async () => {
  const { dir, layout, npm } = await setup();
  await installed(layout, "0.40.0");
  await switchTo(layout, "0.40.0");
  const file = path.join(dir, "service");
  const calls: { argv: string[][]; detached: boolean }[] = [];
  const serviceCommands = async (steps: ServiceStep[], detached: boolean) => void calls.push({ argv: steps.map((s) => s.argv), detached });

  // systemd: read again at once; the inputs still to be typed do not matter, as nothing restarts.
  const linux = serviceTexts("linux", layout, dir);
  await fs.writeFile(file, linux.before);
  const onLinux = updater({ layout, npm, version: "0.40.0", platform: "linux", serviceFile: { path: file, home: dir }, serviceCommands, waiting: () => 3 });
  await onLinux.updater.rewriteService();
  assert.equal(await fs.readFile(file, "utf8"), linux.now);
  assert.equal(await fs.readFile(`${file}.bak`, "utf8"), linux.before);
  assert.deepEqual(calls, [{ argv: [["systemctl", "--user", "daemon-reload"]], detached: false }]);
  // Once: a file of the form it writes now is left as it is.
  await onLinux.updater.rewriteService();
  assert.equal(calls.length, 1);

  // launchd: loading the agent again restarts gasho-daemon, so it waits for the inputs, and runs apart.
  const mac = serviceTexts("darwin", layout, dir);
  await fs.writeFile(file, mac.before);
  let left = 3;
  const onMac = updater({ layout, npm, version: "0.40.0", platform: "darwin", serviceFile: { path: file, home: dir }, serviceCommands, waiting: () => (left > 0 ? left-- : 0) });
  await onMac.updater.rewriteService();
  assert.equal(left, 0);
  assert.equal(await fs.readFile(file, "utf8"), mac.now);
  assert.deepEqual(calls.at(-1), { argv: launchdReplaceCommands(LAUNCHD_LABEL, file, process.getuid?.() ?? 0).map((s) => s.argv), detached: true });

  // An update begun while it waits leaves the file to the next version.
  await fs.writeFile(file, mac.before);
  calls.length = 0;
  const logged: string[] = [];
  const waits = updater({ layout, npm, version: "0.40.0", platform: "darwin", serviceFile: { path: file, home: dir }, serviceCommands, waiting: () => 1, waitMs: 50, log: (s) => logged.push(s) });
  const rewrite = waits.updater.rewriteService();
  await new Promise((r) => setTimeout(r, 30));
  waits.updater.start("0.41.0");
  await rewrite;
  assert.equal(await fs.readFile(file, "utf8"), mac.before);
  assert.deepEqual(calls, []);
  assert.match(logged.join("\n"), /an update began/);
  await settled(waits);

  // A file changed by hand is left as it is; one not read again goes back as it was.
  const byHand = mac.before.replace("<key>KeepAlive</key>", "<key>Nice</key>\n  <integer>5</integer>\n  <key>KeepAlive</key>").replace("<array>", "<array>\n    <string>/usr/bin/caffeinate</string>");
  await fs.writeFile(file, byHand);
  await onMac.updater.rewriteService();
  assert.equal(await fs.readFile(file, "utf8"), byHand);
  assert.deepEqual(calls, []);
  // So is one whose command is as service install wrote it, but with more put in by hand: it is not rewritten whole.
  const handLogged: string[] = [];
  const proxied = mac.before.replace("<key>PATH</key>", "<key>HTTPS_PROXY</key>\n    <string>http://proxy:8080</string>\n    <key>PATH</key>");
  const onLinuxByHand = updater({ layout, npm, version: "0.40.0", platform: "linux", serviceFile: { path: file, home: dir }, serviceCommands, log: (s) => handLogged.push(s) });
  const onMacByHand = updater({ layout, npm, version: "0.40.0", platform: "darwin", serviceFile: { path: file, home: dir }, serviceCommands, log: (s) => handLogged.push(s) });
  for (const [text, run] of [
    [proxied, onMacByHand],
    [linux.before.replace("Restart=on-failure", "Restart=always"), onLinuxByHand],
    [linux.before.replace(/^(Environment=.*)$/m, '$1\nEnvironment="HTTPS_PROXY=http://proxy:8080"'), onLinuxByHand],
  ] as const) {
    await fs.writeFile(file, text);
    await run.updater.rewriteService();
    assert.equal(await fs.readFile(file, "utf8"), text);
  }
  assert.deepEqual(calls, []);
  assert.equal(handLogged.filter((s) => /is not as service install wrote it, so it is left as it is/.test(s)).length, 3);
  await fs.writeFile(file, linux.before);
  const failing = updater({ layout, npm, version: "0.40.0", platform: "linux", serviceFile: { path: file, home: dir }, serviceCommands: async () => {
    throw new Error("Failed to connect to bus");
  } });
  await assert.rejects(failing.updater.rewriteService(), /Failed to connect to bus/);
  assert.equal(await fs.readFile(file, "utf8"), linux.before);

  // Not run as the service: nothing is rewritten.
  const byHandRun = updater({ layout, npm, version: "0.40.0", platform: "linux", service: false, serviceFile: { path: file, home: dir }, serviceCommands });
  await byHandRun.updater.rewriteService();
  assert.equal(await fs.readFile(file, "utf8"), linux.before);
});

test("the service manager's commands that stop gasho-daemon run in a process group of their own, in turn", async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gasho-steps-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const out = path.join(dir, "pgid");
  await runServiceCommands(
    [
      { argv: ["/bin/sh", "-c", "exit 3"], mayFail: true },
      { argv: ["/bin/sh", "-c", 'ps -o pgid= -p $$ > "$1.tmp" && mv "$1.tmp" "$1"', "sh", out] },
    ],
    true,
  );
  for (let i = 0; i < 500 && !existsSync(out); i++) await new Promise((r) => setTimeout(r, 10));
  const theirs = Number((await fs.readFile(out, "utf8")).trim());
  const ours = Number(execFileSync("ps", ["-o", "pgid=", "-p", String(process.pid)], { encoding: "utf8" }).trim());
  assert.ok(theirs > 0);
  assert.notEqual(theirs, ours);

  // Waited for: a step that fails stops them, with why.
  await assert.rejects(runServiceCommands([{ argv: ["/bin/sh", "-c", "echo 'Failed to connect to bus' >&2; exit 1"] }], false), /Failed to connect to bus/);
  await runServiceCommands([{ argv: ["/bin/sh", "-c", "exit 1"], mayFail: true }], false);
});

/**
 * A stand-in for launchctl: the agent it has loaded is the file FAKE_LAUNCHD (a copy of the plist bootstrapped; none
 * when it is not there). FAKE_BOOTOUT_FAILS: bootout fails and the agent stays; FAKE_REFUSE: bootstrap fails for a
 * plist with that text. With a sleep that does not wait, as launchdReplaceCommands' scripts sleep.
 */
const FAKE_LAUNCHCTL = `#!/bin/sh
case "$1" in
  print) [ -f "$FAKE_LAUNCHD" ] ;;
  bootout) [ -n "$FAKE_BOOTOUT_FAILS" ] && exit 5; rm -f "$FAKE_LAUNCHD" ;;
  bootstrap)
    if [ -f "$FAKE_LAUNCHD" ] || { [ -n "$FAKE_REFUSE" ] && grep -qF -- "$FAKE_REFUSE" "$3"; }; then
      echo "Bootstrap failed: 5: Input/output error" >&2
      exit 5
    fi
    cp "$3" "$FAKE_LAUNCHD" ;;
esac
`;

test("when launchd cannot load the rewritten agent, its file goes back and launchd loads that, so gasho-daemon is neither left stopped nor run in the form before against its file", async () => {
  const { dir, layout, npm } = await setup();
  await installed(layout, "0.40.0");
  await switchTo(layout, "0.40.0");
  const file = path.join(dir, `${LAUNCHD_LABEL}.plist`);
  const loaded = path.join(dir, "loaded");
  const bin = path.join(dir, "bin");
  await fs.mkdir(bin);
  await fs.writeFile(path.join(bin, "launchctl"), FAKE_LAUNCHCTL, { mode: 0o755 });
  await fs.writeFile(path.join(bin, "sleep"), "#!/bin/sh\n", { mode: 0o755 });
  const mac = serviceTexts("darwin", layout, dir);

  /** rewriteService on launchd, with the agent of the form before loaded; its steps run as their own process would. */
  async function rewrite(fake: NodeJS.ProcessEnv): Promise<{ file: string; loaded?: string; status: number | null; stderr: string }> {
    await fs.writeFile(file, mac.before);
    await fs.writeFile(loaded, mac.before);
    let ran: { status: number | null; stderr: string } = { status: null, stderr: "" };
    const serviceCommands = async (steps: ServiceStep[], detached: boolean, undo?: ServiceUndo) => {
      assert.equal(detached, true);
      const [cmd = "", ...args] = serviceCommandsArgv(steps, undo);
      const env = { ...process.env, PATH: `${bin}:${process.env.PATH}`, FAKE_LAUNCHD: loaded, ...fake };
      ran = spawnSync(cmd, args, { env, encoding: "utf8" });
    };
    const r = updater({ layout, npm, version: "0.40.0", platform: "darwin", serviceFile: { path: file, home: dir }, serviceCommands });
    await r.updater.rewriteService();
    return { file: await fs.readFile(file, "utf8"), loaded: await fs.readFile(loaded, "utf8").catch(() => undefined), ...ran };
  }

  const done = await rewrite({});
  assert.deepEqual([done.file, done.loaded, done.status], [mac.now, mac.now, 0]);

  // bootstrap fails for the file now, after bootout: the file goes back, and launchd loads it (not left stopped).
  const refused = await rewrite({ FAKE_REFUSE: "<string>/bin/sh</string>" });
  assert.deepEqual([refused.file, refused.loaded, refused.status], [mac.before, mac.before, 1]);
  assert.match(refused.stderr, /launchctl bootstrap .* failed: [\s\S]*put .* back as it was[\s\S]*has loaded .* again/);
  assert.equal(await fs.readFile(`${file}.bak`, "utf8"), mac.before);

  // bootout fails quietly and the agent of the form before stays: its file goes back to that form too, so that a
  // version without lib/cli.js is still refused (checkServiceStartsBinary reads the file).
  const stayed = await rewrite({ FAKE_BOOTOUT_FAILS: "1" });
  assert.deepEqual([stayed.file, stayed.loaded, stayed.status], [mac.before, mac.before, 1]);
  assert.match(stayed.stderr, /put .* back as it was/);
});

test("the versions no longer used are removed, but not the one to go back to nor one a session's terminal runs from", async () => {
  const { layout, npm } = await setup();
  for (const v of ["0.12.0", "0.13.0", "0.14.0", "0.15.0"]) await installed(layout, v);
  await fs.mkdir(path.join(layout.versions, ".0.16.0-123-abc"));
  await switchTo(layout, "0.15.0");
  await fs.writeFile(layout.updateFile, JSON.stringify({ from: "0.14.0", to: "0.15.0", at: 1 }));
  const terminal = `${process.execPath} ${path.join(layout.versions, "0.12.0", "node_modules/@4rtofl/gasho-daemon/lib/terminal-host.js")} /x/y.json`;
  const ps = async () => ["/usr/bin/zsh", terminal, ""].join("\n");
  assert.deepEqual(await versionsInUse(layout, ps), new Set(["0.12.0"]));

  const r = updater({ layout, npm, version: "0.15.0" });
  await r.updater.load();
  assert.deepEqual(await r.updater.prune(ps), ["0.13.0"]);
  assert.deepEqual((await fs.readdir(layout.versions)).sort(), ["0.12.0", "0.14.0", "0.15.0"]);
  assert.deepEqual(r.updater.info().installed, ["0.12.0", "0.14.0"]);

  // When the processes cannot be listed, nothing is removed.
  assert.deepEqual(
    await r.updater.prune(async () => {
      throw new Error("no ps");
    }),
    [],
  );
});

test("gasho-daemon answers daemon.update and tells the Gasho server whether it can be updated", async () => {
  const { dir, layout } = await setup();
  const make = (update?: ConstructorParameters<typeof Daemon>[1]) => {
    const d = new Daemon(
      {
        hubUrl: "ws://127.0.0.1:1",
        machineId: "m",
        token: "t",
        hookPort: 0,
        claudeDir: path.join(dir, "claude-dir"),
        claudeBin: "claude",
        ghBin: "gh",
        pollIntervalMs: 60_000,
        stateDir: dir,
        attachmentsDir: path.join(dir, "attachments"),
      } as ConstructorParameters<typeof Daemon>[0],
      update,
    ) as unknown as Record<string, any>;
    const sent: unknown[] = [];
    d.hub = { connected: true, send: (m: unknown) => sent.push(m) };
    return { d, sent };
  };
  // Run from a clone (as in these tests): not updatable from Gasho.
  const repo = make();
  repo.d.emitCapabilities();
  assert.equal((repo.sent[0] as { update: DaemonUpdateInfo }).update.canUpdate, false);
  await repo.d.onHubMessage({ type: "daemon.update", requestId: "r1", version: "9.9.9" } satisfies HubToDaemon);
  const result = repo.sent.at(-1) as { type: string; requestId: string; result: { ok: boolean; error?: string } };
  assert.equal(result.type, "command.result");
  assert.equal(result.requestId, "r1");
  assert.equal(result.result.ok, false);
  assert.match(result.result.error ?? "", /git pull/);

  // Installed by service install and run as its service: it can be.
  const managed = make({ update: { install: { kind: "managed", version: "0.14.0" }, layout, service: true } });
  managed.d.emitCapabilities();
  assert.equal((managed.sent[0] as { update: DaemonUpdateInfo }).update.canUpdate, true);
  await fs.rm(dir, { recursive: true, force: true });
});

test("a version installed under the package's name from before the rename is neither offered nor gone back to, and is removed once unused", async () => {
  const { layout, npm } = await setup();
  await installed(layout, "0.22.0");
  // As a version from before the GitHub organization was renamed (#85) lies: under another scope.
  const old = path.join(layout.versions, "0.21.0", "node_modules", "@old-owner", "gasho-daemon", "lib", "cli.js");
  await fs.mkdir(path.dirname(old), { recursive: true });
  await fs.writeFile(old, 'console.log("0.21.0");\n');
  await switchTo(layout, "0.22.0");
  await fs.writeFile(layout.updateFile, JSON.stringify({ from: "0.21.0", to: "0.22.0", at: 1 }));
  assert.deepEqual(await installedVersions(layout), ["0.22.0"]);

  const r = updater({ layout, npm, version: "0.22.0" });
  await r.updater.load();
  assert.equal(r.updater.info().previous, undefined);
  assert.equal(r.updater.info().installed, undefined);
  // A session's terminal still running from it keeps it.
  const terminal = `${process.execPath} ${path.join(layout.versions, "0.21.0", "node_modules/@old-owner/gasho-daemon/lib/terminal-host.js")} /x/y.json`;
  assert.deepEqual(await r.updater.prune(async () => terminal), []);
  assert.deepEqual(await r.updater.prune(async () => ""), ["0.21.0"]);
  assert.deepEqual(await fs.readdir(layout.versions), ["0.22.0"]);
});
