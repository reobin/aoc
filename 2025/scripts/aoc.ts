import { existsSync } from "node:fs";
import { join } from "node:path";

export const YEAR = 2025;
export const ROOT = join(import.meta.dir, "..");

const UNLOCK_UTC_HOUR = 5;

export function pad(day: number): string {
  return String(day).padStart(2, "0");
}

export function dayDir(day: number): string {
  return join(ROOT, "src", "days", pad(day));
}

export function inputPath(day: number): string {
  return join(ROOT, "input", `${pad(day)}.txt`);
}

export function unlockTime(day: number): Date {
  return new Date(Date.UTC(YEAR, 11, day, UNLOCK_UTC_HOUR));
}

function today(): number | null {
  const now = new Date(Date.now() - UNLOCK_UTC_HOUR * 3600 * 1000);
  if (now.getUTCFullYear() !== YEAR || now.getUTCMonth() !== 11) return null;
  return now.getUTCDate();
}

export function parseDay(arg: string | undefined): number {
  const day = arg === undefined ? today() : Number(arg);
  if (day === null) fail(`no day given and it is not december ${YEAR}`);
  if (!Number.isInteger(day) || day < 1 || day > 12)
    fail(`invalid day: ${arg}`);
  return day;
}

export async function downloadInput(day: number, { force = false } = {}) {
  const path = inputPath(day);
  if (existsSync(path) && !force) return;

  const res = await aocFetch(day, "input");
  if (!res.ok) {
    fail(`input download failed: ${res.status} ${(await res.text()).trim()}`);
  }

  await Bun.write(path, await res.text());
  console.log(`input saved to ${rel(path)}`);
}

export async function aocFetch(
  day: number,
  endpoint: string,
  init: RequestInit = {},
): Promise<Response> {
  const wait = unlockTime(day).getTime() - Date.now();
  if (wait > 0) {
    fail(`day ${day} unlocks in ${formatDuration(wait)}`);
  }

  const token = process.env.ADVENT_OF_CODE_SESSION_TOKEN;
  if (!token) {
    fail("set ADVENT_OF_CODE_SESSION_TOKEN in .env (see .env.example)");
  }

  const path = [YEAR, "day", day, endpoint].filter(Boolean).join("/");
  return fetch(`https://adventofcode.com/${path}`, {
    ...init,
    headers: {
      ...init.headers,
      Cookie: `session=${token}`,
      "User-Agent": process.env.AOC_USER_AGENT || `aoc-${YEAR}-scripts`,
    },
  });
}

export async function readInput(day: number, path?: string): Promise<string> {
  if (!path) await downloadInput(day);
  return (await Bun.file(path ?? inputPath(day)).text()).trimEnd();
}

export async function loadPart(
  day: number,
  part: number,
): Promise<(input: string) => unknown> {
  const entry = join(dayDir(day), "index.ts");
  if (!existsSync(entry)) fail(`${rel(entry)} not found, run: bun new ${day}`);

  const solve = (await import(entry))[`part${part}`];
  if (typeof solve !== "function") fail(`part${part} is not exported`);
  return solve;
}

export function parsePart(arg: string | undefined): number {
  if (arg !== "1" && arg !== "2") fail(`invalid part: ${arg} (use 1 or 2)`);
  return Number(arg);
}

export function rel(path: string): string {
  return path.replace(`${ROOT}/`, "");
}

export function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function formatDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}h ${m}m ${s % 60}s`;
}
