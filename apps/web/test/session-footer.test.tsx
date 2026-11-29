import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import type { CodexUsage, SessionInfo } from "@gasho/protocol";
import { SessionFooter } from "@/components/session-footer";
import { connectHub, machine, session } from "./hub";

beforeEach(() => {
  // A desktop-wide screen.
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
});

const limits = { fiveHour: { percent: 18, resetsAt: Date.now() + 3600_000 }, at: Date.now() };
const context = { used: 72_000, size: 200_000, percent: 36, at: Date.now() };
const claude = session("claude-1", { limits });

async function footer(shown: SessionInfo, codexUsage?: CodexUsage) {
  const m = machine("m1", [claude, shown], { canReadUsage: true, agents: { codex: { status: "available", canReadUsage: true } } });
  const hub = await connectHub({ machines: [m] });
  if (codexUsage) await hub.say({ type: "machine.codexUsage", machine: "m1", usage: { usage: codexUsage } });
  render(<SessionFooter machine={m} session={shown} />);
  return (type: "usage.get" | "codex.usage.get" = "usage.get") => hub.sent.filter((c) => c.type === type);
}

test("Claude Code's session shows the plan's usage limits and asks for them", async () => {
  const asked = await footer(claude);
  expect(screen.getByRole("button", { name: /5時間の上限 18%/ })).toBeTruthy();
  expect(asked().length).toBe(1);
});

test("a session of Codex shows its own context window and Codex's limits, none of Claude's", async () => {
  const asked = await footer(session("other", { agent: "codex", context }), {
    at: Date.now(),
    available: true,
    planType: "plus",
    primary: { percent: 3, minutes: 300, resetsAt: Date.now() + 3600_000 },
    secondary: { percent: 21, minutes: 43_200 },
  });
  expect(screen.getByRole("button", { name: /コンテキスト 36% 使用/ })).toBeTruthy();
  expect(screen.getByRole("button", { name: /5時間の上限 3%/ })).toBeTruthy();
  expect(screen.getByRole("button", { name: /30日の上限 21%/ })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /18%/ })).toBeNull();
  expect(asked().length).toBe(0);
  expect(asked("codex.usage.get").length).toBe(1);
  screen.getByRole("button", { name: /コンテキスト/ }).click();
  expect(await screen.findByText("ChatGPT のプラン：Plus")).toBeTruthy();
  expect(screen.getByText(/Codex から読んだ値/)).toBeTruthy();
});

test("a login of Codex without a ChatGPT plan says it has no limits", async () => {
  await footer(session("other", { agent: "codex", context }), { at: Date.now(), available: false });
  expect(screen.queryByRole("button", { name: /上限/ })).toBeNull();
  screen.getByRole("button", { name: /コンテキスト/ }).click();
  expect(await screen.findByText(/ChatGPT のプランで使っていないので/)).toBeTruthy();
});

test("a plan of Codex that has no name of its own is not shown", async () => {
  await footer(session("other", { agent: "codex", context }), { at: Date.now(), available: true, planType: "self_serve_business_usage_based", primary: { percent: 3, minutes: 300 } });
  screen.getByRole("button", { name: /コンテキスト/ }).click();
  expect(await screen.findByText(/Codex から読んだ値/)).toBeTruthy();
  expect(screen.queryByText(/ChatGPT のプラン/)).toBeNull();
});
