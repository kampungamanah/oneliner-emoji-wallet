// One Emoji for Your Wallet Today — make.fun entry.
//
// The bounty asks for exactly one emoji that shows what the entrant's
// wallet looks like today: no words, no letters, no numbers, nothing
// but one emoji. The judge ranks entries on how funny, how painfully
// accurate, and how instantly a trader understands the wallet mood.
//
// The wallet-mood shortlist, each scored on those three axes:
//
//   💸  money with wings — money flying away; the classic, but so
//       obvious every entrant reaches for it first.
//   🪦  headstone — "RIP wallet"; funny, but it says dead, not broke.
//   🕳️  hole — the wallet has a hole in it; needs the variation
//       selector to render, and reads more like a pothole.
//   🩸  blood drop — the wallet is bleeding; vivid, but a trader
//       reads it as injury first and money second.
//   🫠  melting face — the wallet is melting away in front of you.
//       It is the one mood every trader knows: you open the wallet,
//       watch the balance drip away, and there is nothing left to
//       hold on to. Funny, painfully accurate, instantly understood,
//       and it is a single code point with no variation selector,
//       so the file is exactly one emoji and nothing else.
//
// Pick: 🫠 (U+1FAE0 MELTING FACE).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The one emoji. A single Unicode code point, U+1FAE0.
const WALLET_TODAY = "\u{1FAE0}";

// Emoji code-point ranges (single code point, no ZWJ / variation
// selector): if the pick ever stops being exactly one emoji, fail
// loudly instead of writing an entry the gate would reject.
const EMOJI_RANGES: Array<[number, number]> = [
  [0x1f000, 0x1faff], // emoticons, symbols, pictographs, transport
  [0x2600, 0x27bf], // misc symbols and dingbats
  [0x2190, 0x21ff], // arrows
  [0x2b00, 0x2bff], // misc symbols and arrows
];

function isSingleEmoji(text: string): boolean {
  const points = [...text];
  if (points.length !== 1) return false;
  const cp = points[0].codePointAt(0)!;
  return EMOJI_RANGES.some(([lo, hi]) => cp >= lo && cp <= hi);
}

function main(): void {
  if (!isSingleEmoji(WALLET_TODAY)) {
    throw new Error(
      `entry must be exactly one emoji, got ${JSON.stringify(WALLET_TODAY)}`,
    );
  }
  // Exactly the emoji, no trailing newline, no spaces, no punctuation:
  // the bounty demands one emoji and nothing else.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, WALLET_TODAY, "utf8");
  // Verify the round-trip: what is on disk must be byte-identical to
  // the single emoji, so a bad write can never slip through silently.
  const onDisk = readFileSync(OUTPUT_PATH, "utf8");
  if (onDisk !== WALLET_TODAY) {
    throw new Error("output round-trip mismatch");
  }
}

main();
