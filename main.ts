// The Alarm Clock's Funniest Excuse — make.fun entry.
// Writes one line, spoken by the alarm clock, to /output/entry.txt.
// Deterministic: no randomness, no input, same bytes on every run.
// The line is 98 characters (gate: 1-100), written with NO trailing newline
// so the file is exactly 98 bytes of UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "I rang. You hit snooze nine times, mumbled 'five more minutes,' and still blamed me. I did my job.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, TEXT, "utf8");
