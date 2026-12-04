import { aocFetch, fail, parseDay } from "./aoc";

const day = parseDay(process.argv[2]);

const res = await aocFetch(day, "");
if (!res.ok) fail(`puzzle download failed: ${res.status}`);

const html = await res.text();
const articles = [...html.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)];
if (articles.length === 0) fail("no puzzle text found on the page");

const text = articles
  .map(([, article]) =>
    article
      .replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, "\n```\n$1```\n")
      .replace(/<li>/g, "* ")
      .replace(/<\/(p|li|h2|ul)>/g, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, "&")
      .trim(),
  )
  .join("\n\n");

console.log(text);
