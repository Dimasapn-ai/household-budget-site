// Hand-in program for the Hearth & Ledger household budget site.
//
// The deliverable site is the static app/ folder in this repository. When the
// grader runs this file it expects the site, its screenshots and a dossier to
// appear in the output directory; the steps below do exactly that, in order,
// and fail loudly rather than hand in a partial copy.
//
//   MAKEFUN_OUTPUT_DIR=<dir> node main.ts      (defaults to /output)

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Limits from the competition's scoring gate; the dossier builder enforces
// them, so an oversized site is refused here instead of at judging time.
const LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

function copyTree(name: string, optional: boolean): boolean {
  const src = join(repoDir, name);
  if (!existsSync(src) || !statSync(src).isDirectory()) {
    if (optional) return false;
    throw new Error(`missing required folder: ${name}/`);
  }
  cpSync(src, join(outDir, name), { recursive: true });
  return true;
}

mkdirSync(outDir, { recursive: true });
copyTree('app', false);
const hadShots = copyTree('screenshots', true);

const json = buildDossier(outDir, LIMITS);
const dossierPath = join(outDir, 'dossier.json');
writeFileSync(dossierPath, json);
if (!existsSync(dossierPath) || statSync(dossierPath).size === 0) {
  throw new Error('dossier.json was not written; refusing to hand in an empty dossier');
}
console.log(
  `Hearth & Ledger staged into ${outDir} (screenshots: ${hadShots ? 'copied' : 'none'}); dossier.json written.`,
);
