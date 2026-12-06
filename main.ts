// Bitcoin Closing Price on 7 December — make.fun entry (program/v1, node22).
// Writes one exact Bitcoin price call plus one sentence of reasoning to
// /output/entry.txt. No network, no dependencies, deterministic.
//
// The call (v1, chosen): $45,239 — the 23.6% Fibonacci retracement of the
// 59,618-to-40,797 crash (Dec 3 high to Dec 5 low, Binance BTC/USDT daily
// klines: 40,797 + 0.236 * (59,618 - 40,797) = 45,239). Shorts cover after
// the 4.34-billion liquidation flush; the denied OpenAI quantum rumor
// removes the panic leg.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin's daily close lands at $45,239, tagging the 23.6% retracement of the 59,618-to-40,797 crash as shorts cover after 4.34 billion in liquidations and the denied quantum rumor removes the panic leg.";

// Gate self-check (kit RULES.txt): UTF-8 text of 1 to 240 characters, not
// only white space; exactly one dollar figure (the call price); and the
// text must be a single line — no line breaks anywhere in it.
const chars = [...CALL].length;
if (chars < 1 || chars > 240) {
  throw new Error(`gate: ${chars} characters, must be 1-240`);
}
if (CALL.trim().length === 0) {
  throw new Error("gate: text is only whitespace");
}
if (/[\r\n]/.test(CALL)) {
  throw new Error("gate: text must be a single line");
}
if ((CALL.match(/\$/g) ?? []).length !== 1) {
  throw new Error("gate: expected exactly one dollar figure");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
