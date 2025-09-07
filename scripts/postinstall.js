#!/usr/bin/env node
try {
  const fs = require("fs");
  const path = require("path");
  const cliSrc = path.join(__dirname, "..", "src", "cli.ts");
  if (!fs.existsSync(cliSrc)) process.exit(0);
  console.log("[devctx] Postinstall: you can run `npm run all` to generate docs/context.");
} catch (e) {
  // noop
}
