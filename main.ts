// Japan in Numbers — the hand-in program (Node 22, standard library only).
//
// It gathers the entry's files and writes the dossier the judge reads:
//   - app/ and screenshots/ are copied from beside this file into the
//     output directory, unchanged;
//   - dossier.json is written there by buildDossier from the vendored
//     make.fun library, which reads the copied files back.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Run twice and the output bytes must match; the program writes
// nothing that depends on the time, the machine or the run order.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name) {
  const from = join(repoRoot, name);
  const to = join(outDir, name);
  if (!existsSync(from)) return;
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

// The caps mirror the gate's own limits, so a build that passes here
// is one the gate accepts: at most 4 screenshots of 256 KiB each,
// at most 993 entries and 16 MiB under app/, and a dossier text of
// at most 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
