// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes the entry to /output/entry.txt — exactly one sentence, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm sorry about the coffee on your keyboard, but dinner was twenty minutes late and the mug was the nearest hostage.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
