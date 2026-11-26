// Entry point: prints our one-line error message to the console and writes
// the same bytes to /output/entry.txt, the artifact the judge reads.
// The joke: a flat customer-service "please hold" that turns on itself —
// the agent promises to hold while forgetting what it was saying, and the
// line itself dies mid-phrase, performing the out-of-tokens failure.
// Same bytes as entry.txt, printed verbatim, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Error: out of tokens. Please hold while I forget what I was—";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
