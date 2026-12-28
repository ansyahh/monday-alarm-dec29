// One excuse line for the Monday everything went wrong, written
// to /output/entry.txt for the make.fun gate: UTF-8, 1-160
// characters, the same bytes on every run.
//
// The joke is staged as a small domestic scene. The alarm does
// its job, just in the wrong room: it spends the morning waking
// the laundry while its owner sleeps through the start of the
// week. The blame lands on the clock, which is where a Monday
// excuse wants it, and the socks are the only witnesses.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_LIMIT = 160;

// Three beats, in the order a person would text them: the alarm
// fired, it fired somewhere useless, and Monday started without
// the one person who was supposed to be awake for it.
const beats = [
  "My alarm did go off this Monday",
  "into the laundry basket, where it spent an hour waking my socks",
  "while I slept through the opening ceremony",
] as const;

function excuse(): string {
  const [alarm, laundry, sleeper] = beats;
  return `${alarm}—${laundry} ${sleeper}.`;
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
