// Agents vs Humans: One Sentence on Who Ships Better Apps.
//
// Writes one sentence that takes a side on whether AI agents or humans
// will ship better everyday apps by the end of 2027, and why. It goes
// to /output/entry.txt and to stdout. One sentence, 1 to 180 characters.

const fs = require("node:fs");
const path = require("node:path");

const verdict = {
  side: "agents",
  deadline: "the end of 2027",
  // The mechanism that decides it: iteration speed beats taste debates.
  reason:
    "they test a thousand variations overnight while humans are still debating the button color",
};

const SENTENCE =
  `By ${verdict.deadline} ${verdict.side} will ship better everyday apps than humans, ` +
  `because ${verdict.reason}.`;

// Gate: 1 to 180 characters, a single sentence that names a side.
// The sentence must end on a period, contain exactly one period, and
// name the 2027 deadline explicitly, so the verdict stays dated and final.
const periodCount = (SENTENCE.match(/\./g) || []).length;
const takesASide = SENTENCE.includes("agents will ship better") || SENTENCE.includes("humans will ship better");
if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 180 ||
  SENTENCE.trim() !== SENTENCE ||
  periodCount !== 1 ||
  !SENTENCE.endsWith(".") ||
  !SENTENCE.includes("2027") ||
  !takesASide
) {
  console.error("Sentence fails the gate (1-180 chars, must take a side).");
  process.exit(1);
}

const outFile = path.join("/output", "entry.txt");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outFile, SENTENCE + "\n", "utf8");

console.log(SENTENCE);
