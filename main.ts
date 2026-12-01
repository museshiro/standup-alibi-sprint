// Standup Alibi Sprint — entry program.
// Writes the single-sentence standup excuse to /output/entry.txt.
// The sandbox mounts /output and keeps the working directory read-only,
// so the output write is guarded and the output directory is never removed.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Can't make standup because the parcel driver handed me someone else's ferret and sprinted off, so I'm stuck holding it until animal control arrives.";

// Gate: the entry must be 1-180 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  console.error(`Entry length ${LINE.length} is outside the 1-180 gate.`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output already exists in the sandbox; continue to the write.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
