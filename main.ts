// Out-of-Office One-Liner Showdown — entry program.
// Writes one away message to /output/entry.txt. No input, no
// dependencies: every run emits identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The setup gives the return day; the payoff hands an urgent sender
// both trust and, briefly, the author's job. Kept as two parts so
// each half can be checked before the joined line goes out.
const SETUP = "Away until Monday.";
const PAYOFF =
  "If it's urgent, you have my full confidence — and, temporarily, my job.";
const LINE = `${SETUP} ${PAYOFF}`;

const GATE_MIN = 1;
const GATE_MAX = 120;

function assertGate(text: string): number {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `line must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  if (text.trim() !== text || /[\r\n]/.test(text)) {
    throw new Error("line must be a single trimmed line");
  }
  if (!text.includes("Monday") || !text.includes("urgent")) {
    throw new Error("line must name the return day and handle urgency");
  }
  return length;
}

const target = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const length = assertGate(LINE);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
console.log(`entry.txt written (${length} characters)`);
