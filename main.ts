import { mkdirSync, writeFileSync } from "node:fs";

// Six Words, One Story — a complete story in exactly six words.
// REVISED: "letter" was generic — any letter. "apology" names the
// emotional payload and sharpens the turn: the thing that could have
// healed it arrives when it can no longer be received. Every word now
// earns its place, and what he did stays unsaid for the reader.
// Output: 38 characters, no trailing newline.
const STORY =
  "His apology arrived after her funeral.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
