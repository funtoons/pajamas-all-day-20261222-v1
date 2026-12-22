import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I tried to get dressed at 8:04, but my pajamas had already clocked in, made coffee, and answered 14 emails as me — changing now would mean firing the only employee who showed up.";

// Gate: exactly one line, 1-200 characters. Fail loudly rather than
// writing an entry the scorer would reject.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
