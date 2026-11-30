// u-kiencx-one-line-language-roast-2f3f1500
// Writes one roast line to /output/entry.txt for the make.fun judge.
// Stdlib only, no network. The text is a single constant: the winner of
// eight roast lines I wrote in-session, ranked head-to-head by one free
// ammo model (Groq gpt-oss-120b) against the competition's own judging
// brief — language clear from the words alone, funniest on first read,
// freshest angle, truest to the language, punch in the last few words.
// Swift won: its September reinvention is a fresh, true observation no
// other entry in the field is making, and the punch lands at the end.
// Nothing here is read from anywhere else at run time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "Swift reinvents itself every September, so code you wrote at WWDC is already legacy by Christmas.";

// Count Unicode code points, not UTF-16 units or bytes: the gate counts
// code points, so [...TEXT] (which iterates code points) is the right check.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 160) {
  throw new Error(`entry text must be 1-160 code points, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}
if (TEXT.includes("\r")) {
  throw new Error("entry text must not contain carriage returns");
}
// The gate wants one line: a newline anywhere would split the roast into
// two lines on the judge's screen, so refuse it outright.
if (TEXT.includes("\n")) {
  throw new Error("entry text must be a single line");
}

// Create the output directory if needed, but never remove it: the grader
// mounts /output, so only mkdir (recursive) and write the one file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Verify the bytes on disk are exactly the text we meant to write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the intended text");
}
console.log(`wrote /output/entry.txt (${codePoints} code points)`);
