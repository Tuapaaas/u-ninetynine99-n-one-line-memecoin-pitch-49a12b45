// One-Line Memecoin Pitch — entry for make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The entry is a single invented memecoin pitch line: the coin is UNREAD,
// backed by the one asset every inbox already holds in abundance —
// unread email. The name and the pitch need each other: only a coin
// called UNREAD could be collateralised by the emails you swear you
// will answer tomorrow. The line is one sentence, 134 characters,
// inside the gate's 1–160 range. No coin is bought, sold or promoted here;
// the whole contest is the name and the line.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "UNREAD is the only asset backed 1:1 by the 47,000 unread emails in your inbox, each one a promise you will definitely answer tomorrow.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${OUT_FILE}`);
