import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { generatedFiles } from "./generated-files.mjs";

const require = createRequire(import.meta.url);
const binary = path.join(
  path.dirname(require.resolve("jscpd/package.json")),
  "run-jscpd.js",
);
const result = spawnSync(
  process.execPath,
  [
    binary,
    "src",
    "--min-tokens",
    "50",
    "--threshold",
    "0.5",
    "--reporters",
    "consoleFull",
    "--ignore",
    generatedFiles().join(","),
  ],
  { stdio: "inherit" },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
