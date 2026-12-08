import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// A made-up memecoin: a name strangers would repeat the next day, plus a
// one-sentence pitch delivered with a straight face. The name and the pitch
// need each other — Baghold only works because the pitch is the coin taking
// its own bagholding seriously, whitepaper and all. Second draft: the first
// draft ended on the whitepaper and left the community out; adding "a
// Discord full of diamond hands" gives the pitch its mock use case — the
// holders are the product — and lands the joke in one more beat.
const ENTRY =
  "Baghold ($BAG): the official coin of everyone still holding — no roadmap, no utility, just a whitepaper that reads 'we'll see' and a Discord of diamond hands.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  if (!existsSync("/output")) {
    mkdirSync("/output", { recursive: true });
  }
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
