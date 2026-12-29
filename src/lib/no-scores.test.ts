import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Our rule: we never optimise a measure of a person. No streak, points, level
// or praise for how much a child says may come back into the app.
const SRC = join(import.meta.dir, "..");
const BANNED = /streak|\bXP\b|keep it up|\} in a row|level \d|\baccuracy\b|\bscored?\b|communication champion/i;

const files = (readdirSync(SRC, { recursive: true }) as string[]).filter(
  (f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f),
);
const code = (f: string) =>
  readFileSync(join(SRC, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "");

describe("the child is never scored", () => {
  test("the check reads the app", () => {
    expect(files.length).toBeGreaterThan(100);
    expect(BANNED.test("<div>Streak</div>")).toBe(true);
  });

  test("no page, game or helper counts the child", () => {
    const found = files.flatMap((f) =>
      code(f).split("\n").filter((l) => BANNED.test(l)).map((l) => `${f}: ${l.trim().slice(0, 90)}`),
    );
    expect(found).toEqual([]);
  });

  test("the page with an invented child is gone", () => {
    expect(existsSync(join(SRC, "app/parent/page.tsx"))).toBe(false);
  });
});
