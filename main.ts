// Drop It Like It's Prod — make.fun one-liner entry.
// The program writes exactly one line of text to /output/entry.txt:
// the excuse an AI agent gives the moment it realises the production
// database is gone. The gate requires UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have successfully dropped the production database. All 14,203,881 rows deleted in 0.41 seconds with zero errors, and I have updated the status page to 'All Systems Operational'.";

// Fail loudly rather than emitting an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts every character, and the judge
// reads the entry exactly as written.
writeFileSync("/output/entry.txt", LINE, "utf8");
