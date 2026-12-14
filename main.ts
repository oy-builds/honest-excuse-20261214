import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One honest excuse: a working week in miniature, ending on the confession
// that the reported progress was never quite where it was claimed to be.
const line =
  "Sorry it's late: Monday I told standup it was 80% done, Tuesday a 'quick sync' ate the whole afternoon, Wednesday I renamed the file final_v2 to simulate progress, and Thursday I finally opened it and discovered the 80% was mostly the filename.";

const charCount = [...line].length;
if (line.includes("\n") || charCount < 1 || charCount > 280) {
  throw new Error(`entry must be one line of 1-280 chars, got ${charCount}`);
}

function writeEntry(text: string): string {
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, text + "\n", "utf8");
    return primary;
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, text + "\n", "utf8");
    return fallback;
  }
}

const out = writeEntry(line);
console.log(line);
console.log(`chars: ${charCount}`);
console.log(`wrote: ${out}`);
