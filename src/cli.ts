#!/usr/bin/env node
const cmd = process.argv[2];
if (!cmd) {
  console.log("Usage: devctx <scan|docs|push|all>");
  process.exit(1);
}
(async () => {
  if (cmd === "scan") await import("./scan.js");
  else if (cmd === "docs") await import("./docs.js");
  else if (cmd === "push") await import("./push.js");
  else if (cmd === "all") {
    await import("./scan.js");
    await import("./docs.js");
    await import("./push.js");
  } else {
    console.error("Unknown command");
    process.exit(1);
  }
})();
