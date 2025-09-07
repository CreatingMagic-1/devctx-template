import fs from "fs";
import path from "path";
import fg from "fast-glob";

const DOCS = ".devctx/docs";
const cards = fg
  .sync([".devctx/cards/*.json"])
  .slice(0, 60)
  .map((f) => JSON.parse(fs.readFileSync(f, "utf8")));

const doc = (name: string) => {
  const p = path.join(DOCS, name);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
};

const context = `# Context Pack\n\n## Setup\n${doc("01-Setup.md")}\n\n## Architecture\n${doc("02-Architecture.md")}\n\n## Cards (first ${cards.length})\n${cards
  .map((c: any) => `- ${c.path}${c.exports.length ? ` (exports: ${c.exports.join(", ")})` : ""}`)
  .join("\n")}\n`;

fs.mkdirSync(".devctx", { recursive: true });
fs.writeFileSync(".devctx/context.md", context);
console.log("Wrote .devctx/context.md — paste this into your AI tool.");
