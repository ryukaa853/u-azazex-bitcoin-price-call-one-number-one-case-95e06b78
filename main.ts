// Bitcoin Price Call: One Number, One Case — entry program.
// Writes one BTC/USD price forecast for 21:00 WIB (14:00 UTC) on
// 5 December 2026 (1-280 characters, one line) to /output/entry.txt.
// The call: $47,500 — an oversold bounce off the $42,000 low, after
// the post-quantum panic broke $50,000, stalling under that broken
// support. Invalid if BTC breaks below $42,000 again.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC $47,500 at 21:00 WIB 5 Dec 2026. After crashing through $50,000 to a $42,000 low on a post-quantum panic and liquidation cascade, dip buyers are already lifting it toward $48,000. The oversold bounce stalls under broken $50,000 support. Invalid if BTC breaks below $42,000.";

// The sealed scorer only accepts 1-280 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  // The judge needs one definite call for a stated hour plus risk
  // handling: the target hour must be named, and the line must say
  // what would change the call.
  if (!line.includes("21:00 WIB")) {
    throw new Error("entry line must name the target hour 21:00 WIB");
  }
  if (!/Invalid if/i.test(line)) {
    throw new Error("entry line must state what would change the call");
  }
  // One clear number, not a range: the first $-amount is the call
  // price, and it must not be written as a range (e.g. "$47,000-$48,000").
  const firstPrice = line.match(/\$\d[\d,]*/);
  if (!firstPrice || /-\s*\$/.test(line.slice(firstPrice.index ?? 0))) {
    throw new Error("entry line must make one definite price call");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
