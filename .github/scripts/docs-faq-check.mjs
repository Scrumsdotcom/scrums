// FAQs live on one page, https://www.scrums.com/faqs. This check fails when a
// file path under docs/ or a docs.json navigation entry matches /faq/i.
// The external link to that page is the only exception.
import { readdirSync, readFileSync } from "node:fs";

const ALLOWED = "https://www.scrums.com/faqs";
const problems = [];

for (const path of readdirSync("docs", { recursive: true })) {
  if (path.split(/[\\/]/).includes("node_modules")) continue;
  if (/faq/i.test(path)) problems.push(`file path: docs/${path}`);
}

function walk(node) {
  if (typeof node === "string") {
    if (/faq/i.test(node)) problems.push(`docs.json navigation: ${node}`);
  } else if (Array.isArray(node)) {
    node.forEach(walk);
  } else if (node && typeof node === "object") {
    if (node.type === "link" && node.href === ALLOWED) return;
    Object.values(node).forEach(walk);
  }
}
walk(JSON.parse(readFileSync("docs/docs.json", "utf8")).navigation);

if (problems.length) {
  console.error(`FAQs belong on ${ALLOWED}, not in the docs:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("No FAQ pages or navigation entries in the docs.");
