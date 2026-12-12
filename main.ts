// Lanterndeep — entry packager.
//
// Copies this repository's game/ and screenshots/ into the output
// directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output) and
// writes dossier.json there using the kit's buildDossier, with the
// same caps the bounty scorer applies. Running it twice over the
// same inputs produces byte-identical output: the copy is verbatim
// and buildDossier is deterministic.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`lanterndeep: game/ + screenshots/ copied to ${out}, dossier.json written`);
} catch (err) {
  console.error(`lanterndeep: buildDossier refused this entry: ${(err as Error).message}`);
  process.exit(1);
}
