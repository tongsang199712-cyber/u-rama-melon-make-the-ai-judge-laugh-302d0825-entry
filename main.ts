// "Make the AI Judge Laugh" — my entry.
// One joke about office life, nothing else. I built it around the two most
// reliable facts of any office I know: deadlines make everyone nervous, and
// the printer can smell fear. First draft ended on "most relatable coworker";
// I cut that as too soft and rewrote the turn — the machine is not broken at
// all, it is just the only one in the building honest about the pressure.

import { mkdir, writeFile, readFile } from "node:fs/promises";
import { join } from "node:path";

const joke =
  "Our printer only jams five minutes before a deadline — it's not broken, it's just the only coworker honest about the pressure.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The gate wants UTF-8 text, 1-200 characters, not blank, on a single line.
const chars = [...joke].length;
if (chars < 1 || chars > 200) throw new Error(`bad length: ${chars}`);
if (joke.trim() === "") throw new Error("blank entry");
if (/[\r\n]/.test(joke)) throw new Error("entry must stay on one line");

await mkdir(outDir, { recursive: true });
await writeFile(outFile, joke, { encoding: "utf8" });

const saved = await readFile(outFile, "utf8");
if (saved !== joke) throw new Error("entry.txt does not match the joke");

console.log(`entry.txt: ${chars} chars`);
console.log(joke);
