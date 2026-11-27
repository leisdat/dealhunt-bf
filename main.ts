// DealHunt BF — hand-in program for black-friday-deal-finder-01 (program/v1).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS
// and ES modules with the deals held in app/deals.js. Nothing the site shows
// is fetched at run time. This program's only job is the hand-in: copy app/
// and screenshots/ into the output directory and write dossier.json with the
// vendored make.fun library, exactly as the bounty rules require.
// vendor/makefun-frontend.ts is the kit's file, byte-identical — do not edit.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader MAKEFUN_OUTPUT_DIR is unset and the output is /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, "app"), join(outputDir, "app"), { recursive: true });

const shotsDir = join(outputDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoDir, "screenshots"))) {
  cpSync(join(repoDir, "screenshots"), shotsDir, { recursive: true });
}

// Caps mirror the gate: dossier text cap 160 KiB, at most 4 screenshots of
// at most 256 KiB each, app/ at most 993 entries and 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log("DealHunt BF handed in to", outputDir);
