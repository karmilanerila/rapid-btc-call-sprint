// Rapid BTC Call Sprint — one tight line calling where Bitcoin goes next.
// The call is a fixed string literal: the judge grades the line itself, so the
// program must print the exact same bytes on every run. No network, no clock,
// no randomness — fully deterministic by construction.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC makes a lower low at $41,500 before Sunday's close — the $46,000 break was a liquidation event, and liquidations don't stop at round numbers.";

// Gate limits from the kit RULES.txt: entry.txt must be UTF-8 text of 1 to
// 160 characters, not only whitespace, on a single line.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 160;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Zero-defect pre-check, enforced by the program itself: the gate only accepts
// UTF-8 text of 1 to 160 characters, not only whitespace, on one line. Refuse
// to write anything that would fail the gate instead of shipping it silently.
const chars = [...CALL].length;
if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
  throw new Error(
    `entry must be ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters, got ${chars}`,
  );
}
if (CALL.trim().length === 0 || CALL.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, CALL, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target}: ${chars} chars, ${Buffer.byteLength(CALL, "utf8")} bytes`);
