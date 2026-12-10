import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Phone Dies at 1%: One-Line Joke Contest.
// v2 (FINAL — revises v1 with a genuinely different angle, after weighing
// it against v3 as well). The lived-in paradox: 1% lasts forever until
// the one second you actually need the phone. The phone survives a whole
// two-hour meeting on 1% — the reader expects it to die mid-meeting —
// then dies at the exact second the OTP arrives, the worst possible
// instant. That reversal is the turn the judge's brief asks for, and the
// OTP is instantly recognisable to everyone who has ever logged in.
// Why v2 beats v1: v1's deathbed farewell ("tell the group chat I loved
// them", 108 chars) is warm but its shape is a familiar trope and its
// punchline pads the ending; v2 is tighter and its joke is built from
// the battery's own lie — 1% that outlasts a meeting, then betrays you.
// Why v2 beats v3: v3's boarding-gate lock-screen-as-passport (101 chars)
// is a vivid visual, but it narrows the moment to travellers; v2's
// meeting + OTP is universal, and its two-beat structure (endurance,
// then betrayal) lands in one breath. Ruled-out cliches avoided: no
// "died like my hopes", no generic low-battery moan, no charger three
// feet away, no dying mid-text to someone important. 89 characters,
// 17 words, one sentence.
const ENTRY =
  "My phone sat on 1% through a two-hour meeting, then died the exact second my OTP arrived.";

// Gate (competition.yaml, sealed scorer): /output/entry.txt must be UTF-8
// text of 1-140 characters, not only white space, and a single line —
// the joke itself, nothing else. Each rule is its own named check so
// a bad entry can never slip through silently.
function checkIsString(text: unknown): asserts text is string {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
}

function checkLength(text: string): void {
  if (text.length < 1 || text.length > 140)
    throw new Error(`gate: entry must be 1-140 characters, got ${text.length}`);
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
}

function validate(text: string): void {
  checkIsString(text);
  checkLength(text);
  checkNotBlank(text);
  checkSingleLine(text);
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

// Resolve the output file from the environment, defaulting to the kit's
// /output directory, so the same program runs locally and in the sandbox.
function entryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  return join(outDir, "entry.txt");
}

const outPath = entryPath();
writeVerified(outPath, ENTRY);

const words = ENTRY.split(/\s+/).length;
console.log(`wrote ${outPath} (${ENTRY.length} chars, ${words} words)`);
console.log(ENTRY);
