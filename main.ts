// The Worst Sentence in a Code Review — make.fun entry
// (u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f).
// A small program whose output is one line: the single worst sentence
// someone could hear in a code review, said as the line itself.
//
// The line: a reviewer looking at a real diff. Deleting the only comment
// that explains why code cannot be deleted is specific (a diff, a comment),
// sounds like something said across a desk in one breath, and lands by
// recognition rather than by a strained joke — every engineer has felt it.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your diff deletes the only comment explaining why this code can't be deleted.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
