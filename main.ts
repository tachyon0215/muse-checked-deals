// Checked Deals — hand-in program for black-friday-deal-finder-01 (Node 22,
// standard library only). The site itself is the app/ folder next to this
// file: plain static files (ES modules + CSS, no build step) whose deals are
// held in app/data.js, so nothing the site shows loads over the network and
// every deal links out to its own store.
//
// What this program does: copy app/ and screenshots/ into the output folder
// and write dossier.json there with the vendored make.fun library — the
// summary the judge reads (screenshots, first-load files and bytes, source
// outline). vendor/makefun-frontend.ts stays exactly as the kit shipped it:
// the scorer requires the dossier to be byte for byte what its own copy of
// that library writes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files).
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`Checked Deals handed in to ${out} (dossier ${dossier.length} bytes)`);
