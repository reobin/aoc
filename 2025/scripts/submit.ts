import {
  aocFetch,
  fail,
  loadPart,
  parseDay,
  parsePart,
  readInput,
} from "./aoc";

const [dayArg, partArg, answerArg] = process.argv.slice(2);
if (!dayArg || !partArg) fail("usage: bun submit <day> <part> [answer]");

const day = parseDay(dayArg);
const part = parsePart(partArg);

let answer = answerArg;
if (answer === undefined) {
  const solve = await loadPart(day, part);
  const result = await solve(await readInput(day));
  if (
    result === undefined ||
    result === null ||
    result === "" ||
    result === 0
  ) {
    fail(
      `part ${part} returned ${JSON.stringify(result)}, not submitting. pass the answer explicitly to force it`,
    );
  }
  answer = String(result);
}

console.log(`submitting day ${day} part ${part}: ${answer}`);

const res = await aocFetch(day, "answer", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ level: String(part), answer }),
});
if (!res.ok) fail(`submit failed: ${res.status} ${(await res.text()).trim()}`);

const html = await res.text();
const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? html;
const message = article
  .replace(/<[^>]+>/g, "")
  .replace(/\s+/g, " ")
  .trim();

console.log(message);
if (!message.includes("That's the right answer")) process.exit(1);
