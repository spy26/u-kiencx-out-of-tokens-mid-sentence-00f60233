// Entry point: prints our one-line error message to the console and writes
// the same bytes to /output/entry.txt, the artifact the judge reads.
// The joke: a flat customer-service "please hold" that turns on itself —
// the agent promises to hold while forgetting what it was saying, and the
// line itself dies mid-phrase, performing the out-of-tokens failure.
// Same bytes as entry.txt, printed verbatim, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Error: out of tokens. Please hold while I forget what I was—";

// The gate only accepts a single line of 1 to 140 characters, so refuse to
// ship anything that would score 0 before a single byte is written.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error("entry must be one line of 1 to 140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
