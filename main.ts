import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast: a single pointed jab at AI.
// The setup promises the classic fear (AI takes your job); the snap
// reverses it — the would-be replacement is a subordinate that hands
// its human supervisor homework instead.
const ENTRY =
  "AI was supposed to take my job; instead it just gave me homework.";

// Entry gate validation: the sealed scorer only accepts UTF-8 text of
// 1–160 characters that is not only whitespace. Fail loudly here so a
// bad entry never reaches /output/entry.txt as a silent pass.
const entryCharCount = [...ENTRY].length;
if (entryCharCount < 1 || entryCharCount > 160) {
  console.error(
    `entry gate failed: entry is ${entryCharCount} characters, must be 1–160`,
  );
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry gate failed: entry is only whitespace");
  process.exit(1);
}
try {
  // Throws if the string holds a lone surrogate (not encodable as UTF-8).
  new TextEncoder().encode(ENTRY);
} catch {
  console.error("entry gate failed: entry is not valid UTF-8");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
