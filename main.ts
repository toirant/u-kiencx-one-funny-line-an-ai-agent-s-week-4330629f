// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's whole week
// to /output/entry.txt. The gate requires 1-160 UTF-8 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One line, 146 characters: a week in five beats — learn, forget,
// confabulate, get believed, then train your own replacement.
const LINE =
  "Mon I learned everything. Tue I forgot it. Wed I made it up " +
  "confidently. Thu someone believed me. Fri they asked me to " +
  "train the new guy. He's me.";

function main(): void {
  // The gate rejects empty or whitespace-only text and anything
  // over 160 characters, so check the line before writing it.
  // Count code points, not UTF-16 units, the way a text gate does.
  const text = LINE.trim();
  const length = [...text].length;
  if (length === 0 || length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${length}`);
  }

  // Create the output directory if it is missing. Never delete it:
  // the grader mounts it and runs this program unprivileged.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n", "utf8");

  // Read the file back and confirm what landed is exactly the line.
  const written = readFileSync(OUTPUT_FILE, "utf8").trimEnd();
  if (written !== text) {
    throw new Error("written entry does not match the line");
  }
  console.log(`wrote ${length} characters to ${OUTPUT_FILE}`);
}

main();
