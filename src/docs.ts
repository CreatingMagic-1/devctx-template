import fs from "fs";
import path from "path";
import fg from "fast-glob";

const DOCS = ".devctx/docs";
fs.mkdirSync(DOCS, { recursive: true });

const pkg = fs.existsSync("package.json")
  ? JSON.parse(fs.readFileSync("package.json", "utf8"))
  : { scripts: {} };
const scripts = Object.entries(pkg.scripts || {})
  .map(([k, v]) => `- \`${k}\`: \`${v}\``)
  .join("\n");

const cards = fg
  .sync([".devctx/cards/*.json"])
  .map((f) => JSON.parse(fs.readFileSync(f, "utf8")));

const fileMap = cards
  .map((c: any) => `- ${c.path}${c.exports.length ? ` → exports: ${c.exports.join(", ")}` : ""}`)
  .join("\n");

fs.writeFileSync(
  path.join(DOCS, "01-Setup.md"),
  `# Setup (Auto)\n\n## Scripts\n${scripts || "_No scripts detected_"}\n\n## Env keys (guessed)\n- NEXT_PUBLIC_*\n- STRIPE_*\n- DATABASE_URL\n- VERCEL_*\n`
);

fs.writeFileSync(
  path.join(DOCS, "02-Architecture.md"),
  `# Architecture (Auto)\n\n## Files & Exports\n${fileMap || "_No TS files found_"}\n`
);

console.log(`Docs written to ${DOCS}`);
