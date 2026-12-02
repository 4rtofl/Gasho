// How this gasho-daemon was installed: from a clone of the repository (TypeScript run as is), as the npm package from
// GitHub Packages run through npx (kept in npx's cache, which npm may clear), as that package installed for good
// (npm install -g), or by `service install` in a folder of its own per version (see Layout), which Gasho can update.
// The commands it suggests and the service that keeps it running depend on it.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/** The package on GitHub Packages (npm.pkg.github.com); its scope is the repository's owner. */
export const PACKAGE_NAME = "@4rtofl/gasho-daemon";

export type Install =
  | { kind: "repo"; repo: string }
  | { kind: "npx" }
  | { kind: "package"; cli: string }
  /** Installed by `service install` (or by an update) in `versions/<version>` of the layout. */
  | { kind: "managed"; version: string };

/**
 * Where `service install` and updates put gasho-daemon: each version in a folder of its own (an npm prefix:
 * versions/0.15.0/node_modules/@4rtofl/gasho-daemon), and `current`, a link to the one the service runs. Switching
 * versions changes the link alone; the service's file stays as it is.
 */
export interface Layout {
  root: string;
  versions: string;
  /** The link to the version in use (versions/<version>). */
  current: string;
  /** The last update: { from, to, at } (see self-update.ts). */
  updateFile: string;
  /** An update on trial: { from, to, at, starts } (see self-update.ts). */
  trialFile: string;
  /** The last update that went back by itself: { from, to, error, at }. */
  rollbackFile: string;
  /** Why the version on trial ended: { message, at }. */
  lastErrorFile: string;
}

export function layoutOf(env: NodeJS.ProcessEnv = process.env): Layout {
  const root = env.GASHO_DAEMON_HOME || path.join(env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share"), "gasho", "daemon");
  const at = (name: string) => path.join(root, name);
  return {
    root,
    versions: at("versions"),
    current: at("current"),
    updateFile: at("update.json"),
    trialFile: at("trial.json"),
    rollbackFile: at("rollback.json"),
    lastErrorFile: at("last-error.json"),
  };
}

/** A version as the package registry has it, and as a folder of `versions` is named: x.y.z. */
export const VERSION_RE = /^\d{1,9}\.\d{1,9}\.\d{1,9}$/;

/** The folder of a version, the package inside it, and the package's cli.js. */
export function versionDir(layout: Layout, version: string): string {
  return path.join(layout.versions, version);
}

export function packageIn(dir: string): string {
  return path.join(dir, "node_modules", ...PACKAGE_NAME.split("/"));
}

export function cliIn(dir: string): string {
  return path.join(packageIn(dir), "lib", "cli.js");
}

/**
 * Where a package has gasho-daemon built for this machine, from the package's folder: the Rust gasho-daemon has it in
 * place of lib/cli.js. This machine as Node.js names it, as pack.ts names the folders of native/.
 */
export const BINARY_PATH = path.join("native", `${process.platform}-${process.arch}`, "gasho-daemon");

export function binaryIn(dir: string): string {
  return path.join(packageIn(dir), BINARY_PATH);
}

function executable(file: string): boolean {
  try {
    fs.accessSync(file, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

/**
 * What runs the version installed in `dir`: its binary for this machine if it has one that may be run (as the
 * service's SERVICE_SCRIPT chooses, with `[ -x ]`), else its cli.js on Node.js; undefined when it has neither (not a whole install, or none for this machine).
 */
export function programIn(dir: string, node: string = process.execPath): string[] | undefined {
  if (executable(binaryIn(dir))) return [binaryIn(dir)];
  if (fs.existsSync(cliIn(dir))) return [node, cliIn(dir)];
  return undefined;
}

/**
 * `cli`: the path of the running cli.ts (from a clone) or cli.js (from the package). Node.js runs a file through its
 * real path, so one started through `current` is seen in its own folder of `versions`. `versionsDirs`: the layout's
 * `versions` folder, as configured and as its real path (they differ when a folder above it is a link).
 */
export function installOf(cli: string, versionsDirs: string[] = []): Install {
  for (const dir of versionsDirs) {
    const rel = path.relative(dir, cli);
    if (rel.startsWith("..") || path.isAbsolute(rel)) continue;
    const version = rel.split(path.sep)[0] ?? "";
    if (VERSION_RE.test(version) && cliIn(path.join(dir, version)) === cli) return { kind: "managed", version };
  }
  const parts = cli.split(path.sep);
  if (parts.includes("_npx")) return { kind: "npx" };
  if (parts.includes("node_modules")) return { kind: "package", cli };
  return { kind: "repo", repo: path.resolve(path.dirname(cli), "../../..") };
}

/** The command to type for gasho-daemon, in messages ("… register", "… run"). */
export function commandOf(i: Install): string {
  switch (i.kind) {
    case "repo":
      return "node apps/daemon/src/cli.ts";
    case "npx":
    case "managed":
      return `npx ${PACKAGE_NAME}`;
    case "package":
      return "gasho-daemon";
  }
}

/**
 * What the service set up by `service install` runs: /bin/sh -c SERVICE_SCRIPT gasho-daemon <node> <package> BINARY_PATH
 * run, the package being the one in `current`. It runs the package's binary for this machine if it has one, else its
 * lib/cli.js on Node.js, so that one file starts both gasho-daemon in TypeScript and in Rust, and a version that goes
 * back by switching `current` starts as it is. The values are arguments, never quoted into it; the Rust gasho-daemon
 * writes the same.
 */
export const SERVICE_SCRIPT = 'n=$1 d=$2 b=$2/$3; shift 3; [ -x "$b" ] && exec "$b" "$@"; exec "$n" "$d/lib/cli.js" "$@"';

/** What the service set up by `service install` runs (before "run"), with `node` for a version without the binary. */
export function managedArgv(node: string, layout: Layout): string[] {
  return ["/bin/sh", "-c", SERVICE_SCRIPT, "gasho-daemon", node, packageIn(layout.current), BINARY_PATH];
}

/**
 * What the service runs (before "run") and in which folder. npx's cache is not a place to point at, so a service set
 * up from npx runs npx again for the same version, from its cache when it is there (--prefer-offline). One set up by
 * `service install` runs the version that `current` links to (SERVICE_SCRIPT).
 */
export function serviceCommand(i: Install, node: string, version: string, home: string, layout: Layout): { argv: string[]; cwd: string } {
  switch (i.kind) {
    case "repo":
      return { argv: [node, path.join(i.repo, "apps/daemon/src/cli.ts")], cwd: i.repo };
    case "npx":
      return { argv: [path.join(path.dirname(node), "npx"), "--yes", "--prefer-offline", `${PACKAGE_NAME}@${version}`], cwd: home };
    case "package":
      return { argv: [node, i.cli], cwd: home };
    case "managed":
      return { argv: managedArgv(node, layout), cwd: home };
  }
}
