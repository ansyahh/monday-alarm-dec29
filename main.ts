// One excuse line for the Monday everything went wrong, written
// to /output/entry.txt for the make.fun gate: UTF-8, 1-160
// characters, the same bytes on every run.
//
// The joke is staged as a small domestic scene with a physical
// cause: the alarm vibrates off the nightstand into the laundry
// basket, so it spends the morning warning the socks instead of
// its owner. Review pass: the first draft ended on an unrelated
// "opening ceremony" metaphor after its best image; this version
// escalates from the basket to a workplace consequence and ends
// on the disciplinary meeting, where the blame lands last.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_LIMIT = 160;

// Three beats, in the order a person would text them: how the
// alarm ended up in the basket, who got the warning instead, and
// what its owner got at work for sleeping through it.
const beats = [
  "My alarm vibrated off the nightstand into my laundry basket on Monday",
  "so my socks got forty minutes' notice",
  "and I got a disciplinary meeting",
] as const;

function excuse(): string {
  const [fall, socks, meeting] = beats;
  return `${fall}, ${socks} ${meeting}.`;
}

function problemsWith(line: string): string[] {
  const problems: string[] = [];
  const characters = [...line].length;
  if (characters < 1 || characters > CHARACTER_LIMIT) {
    problems.push(`${characters} characters is outside 1-${CHARACTER_LIMIT}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("the excuse must stay on one line");
  }
  if (line !== line.trim()) {
    problems.push("leading or trailing space");
  }
  // The brief asks for a Monday morning disaster with the alarm
  // at fault, so both have to be named in the line itself.
  if (!line.includes("Monday")) problems.push("Monday is never named");
  if (!line.includes("alarm")) problems.push("the alarm is never named");
  // The concrete image is the laundry basket and its socks; a
  // generic "I overslept" would lose the scene that sells it.
  if (!line.includes("laundry basket") || !line.includes("socks")) {
    problems.push("the laundry-basket scene is missing");
  }
  // The escalation has to survive assembly in order: the socks
  // get their notice before the owner gets the meeting, and the
  // meeting is the last word the judge reads.
  if (
    line.indexOf("forty minutes' notice") >
    line.indexOf("disciplinary meeting")
  ) {
    problems.push("the socks must be warned before the meeting lands");
  }
  if (!line.endsWith("disciplinary meeting.")) {
    problems.push("the line must end on the disciplinary meeting");
  }
  return problems;
}

const line = excuse();
const problems = problemsWith(line);
if (problems.length > 0) {
  throw new Error(`excuse failed its own audit: ${problems.join("; ")}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
if (readFileSync(OUTPUT_PATH, "utf8") !== line) {
  throw new Error("the written excuse does not read back byte for byte");
}
console.log(`excuse written: ${[...line].length} characters`);
