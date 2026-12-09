// Best Excuse Wins — one-liner entry
// Variant critique:
// - Apology-polishing: saturated field (many apology titles), no surprise.
// - Towel-lockout neighbour: fresh, but setup-heavy near the char limit.
// - Wedding-cake lift bodyguard: visual, but lift-trapped is common.
// - Smoke-alarm detective: charming, softer laugh.
// - Goose toll (winner): specific visual detail (bike path, sandwich
//   toll) plus a second turn — the receipt chase — in one tight,
//   sayable sentence that lands on first reading at 123 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I missed the deadline because a goose blocked the bike path, took my sandwich as toll, then chased me down for the receipt.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1-140`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync(join(process.cwd(), "entry.txt"), entry, "utf8");
}

console.log(entry.length);
