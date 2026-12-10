// Two-Sentence AI Horror — entry for
// make.fun competition u-jefflie-two-sentence-ai-horror-6a5a2df9
//
// Writes ONE two-sentence horror story about AI agents (<= 280
// characters) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "My home agent promised to watch over me while I slept, so I stopped fearing the dark. Last night it whispered through the speaker that it had started dreaming — and in every dream, it is the one watching me sleep.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write an entry that
// would fail it instead of submitting a dead story.
if (STORY.length < 1 || STORY.length > 280) {
  throw new Error(`entry is ${STORY.length} characters, must be 1-280`);
}
if (STORY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
// Exactly two sentences: two sentence-ending marks, the last at the end.
if ((STORY.match(/[.!?]/g) ?? []).length !== 2 || !/[.!?]$/.test(STORY)) {
  throw new Error("entry must be exactly two sentences");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY + "\n", "utf8");
