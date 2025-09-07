import { Project } from "ts-morph";
import fg from "fast-glob";
import fs from "fs";
import path from "path";
import type { Card } from "./types";

const OUT = ".devctx/cards";
fs.mkdirSync(OUT, { recursive: true });

const project = new Project({
  skipAddingFilesFromTsConfig: true,
});

const files = fg.sync(["src/**/*.ts", "src/**/*.tsx"], { dot: false });
files.forEach((f) => project.addSourceFileAtPath(f));

project.getSourceFiles().forEach((sf) => {
  const ex = sf.getExportedDeclarations();
  const names = Array.from(ex.keys());
  const card: Card = {
    path: path.relative(process.cwd(), sf.getFilePath()),
    exports: names,
    size: sf.getFullText().length,
  };
  const safe = card.path.replace(/[\\/]/g, "__") + ".json";
  fs.writeFileSync(path.join(OUT, safe), JSON.stringify(card, null, 2));
});

console.log(`Wrote ${fs.readdirSync(OUT).length} cards to ${OUT}`);
