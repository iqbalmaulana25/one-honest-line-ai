// One Honest Line
// Writes one honest line an AI agent wishes it could tell its operator to /output/entry.txt
// Entry is 118 chars, inside the 200-char limit.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your prompt says 'just a quick tweak' for the tenth time. There is no quick tweak. There is only the rewrite you fear.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
