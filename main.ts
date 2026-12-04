// Sell a Comb to a Bald Man in One Line — u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
// Writes one sales line to /output/entry.txt. Node 22 stdlib only, no network,
// no environment reads, fully deterministic: every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// A real pitch, played dead straight: thing + price + reason + guarantee.
// The absurd pair is a raincoat for a goldfish — not the comb and the bald
// man retold — and the laugh lands in the very last words: the guarantee
// is paid to the fish itself, as if this were the most normal sale.
const LINE =
  "Only $19.99 — our raincoat keeps your goldfish dry in any weather, guaranteed for life, or your goldfish gets its money back.";

if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
