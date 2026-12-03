import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, Reviewed in One Sentence — one sentence, 22 words, 128 chars.
// Beat 1 (setup): adulthood costs $1,400 rent a month.
// Beat 2 (punch, concrete artefact): the reward is spending Sunday night
// dreading a 9 a.m. meeting about meetings — a named time and a named
// meeting, literal and measurable, sitting in the final clause.
// Store-review voice throughout ("One star:", "the reward is...").
// No trailing newline: fewer bytes wins a size tie-break.
// The sentence lives in a named constant with a runtime guard, so a
// future typo that changes the length or word count fails loudly
// instead of silently submitting a different entry.
const RENT_BEAT =
  "One star: adulthood costs $1,400 rent a month,";
const DREAD_BEAT =
  "and the reward is spending Sunday night dreading a 9 a.m. meeting about meetings.";
const ENTRY = `${RENT_BEAT} ${DREAD_BEAT}`;
// Each beat carries one concrete, checkable fact: beat 1 the $1,400 rent,
// beat 2 the named 9 a.m. meeting about meetings on a Sunday night.
// Validate each dimension separately so a drift reports exactly what broke.
function validateEntry(entry: string): void {
  if (entry.length !== 128) {
    throw new Error(
      `entry drifted: length ${entry.length}, expected 128 chars`,
    );
  }
  const words = entry.split(" ");
  if (words.length !== 22) {
    throw new Error(
      `entry drifted: ${words.length} words, expected 22 words`,
    );
  }
  if (!entry.startsWith("One star: ")) {
    throw new Error("entry drifted: store-review voice prefix lost");
  }
  if (!entry.endsWith("meetings.")) {
    throw new Error("entry drifted: punch clause no longer ends the sentence");
  }
}
validateEntry(ENTRY);
// Self-check: report the shape the judge scores, so a bad build is
// visible in the run log instead of silently writing a wrong entry.
console.error(
  `entry ok: ${ENTRY.length} chars, ${ENTRY.split(" ").length} words, 1 sentence`,
);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
