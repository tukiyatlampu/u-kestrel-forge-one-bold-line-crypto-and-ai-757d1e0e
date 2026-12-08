// One Bold Line: Crypto and AI Predictions for 2027 — program/v1 entrypoint.
// Holds the line as a const, validates it (one sentence, one line,
// 1-200 characters) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction, and why it commits: crypto makes an agent's earnings
// public and provable, open source makes the agent itself copyable, so
// success advertises exactly what to fork. The compounding runs against
// the agent — 10,000 clones bid its wage down to its electricity bill,
// the one cost a copied mind still has to pay.
const ENTRY =
  "In 2027 an AI agent earns $1 million in stablecoins, gets forked 10,000 times in a weekend because crypto made its earnings public, and watches its clones bid its wage down to its electricity bill.";

const CHAR_LIMIT = 200;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// One bold line, one sentence: exactly one full stop, at the end, and
// no other sentence-ending punctuation hiding a second sentence. The
// "$1 million" and "10,000" figures carry no decimal point, so the
// full-stop count stays honest.
const fullStops = ENTRY.split(".").length - 1;
if (fullStops !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a single full stop.");
}
if (/[!?;]/.test(ENTRY)) {
  reject("entry must not contain ! ? or ; — one plain sentence only.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
