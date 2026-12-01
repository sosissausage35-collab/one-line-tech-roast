import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast: a single pointed jab at AI.
// The setup promises the classic fear (AI takes your job); the snap
// reverses it — the would-be replacement is a subordinate that hands
// its human supervisor homework instead.
const ENTRY =
  "AI was supposed to take my job; instead it just gave me homework.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
