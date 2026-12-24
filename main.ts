// Santa's Backup Reindeer: The One-Line Naming Contest — Make.fun entry.
// A program that writes exactly one line naming Santa's backup reindeer
// to /output/entry.txt. The name is deliberately ordinary — Norma — and
// the joke is her purse: Rudolph's spare nose tucked between the mints
// and a folded list of naughty addresses, ready the moment she is called.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Meet Norma, Santa's backup reindeer, who keeps Rudolph's spare nose tucked in her purse between the mints and a folded list of naughty addresses.";

// The gate requires 1-160 characters of UTF-8 text, not only whitespace,
// and the judge requires the line to stay one line.
const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}
if (line !== line.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
