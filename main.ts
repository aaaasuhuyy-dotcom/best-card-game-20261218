// The Gilded Gull — hand-in program (Node 22, standard library only).
//
// The game itself is static files under game/: a swapped-hands card duel in
// a bright harbor card house, where the captain plays cards out of your
// hand and you answer out of his. This program copies game/ and
// screenshots/ into the output directory and writes dossier.json there
// with the vendored make.fun library, so the judge reads exactly the
// 60 cards, 12 captains, 30 charms and 10 harbor weathers that were built.
//
// Local check:  mkdir -p /tmp/out && MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps the scorer enforces: at most 4 screenshots of 256 KiB each, a game
// tree of at most 993 entries / 48 MiB, paths under 1000 bytes.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryIntoOutput(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoDir, 'game'), join(outputDir, 'game'), { recursive: true });
  const shotsDir = join(repoDir, 'screenshots');
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
  } else {
    mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  }
}

function writeDossierOrExplainRefusal(): void {
  try {
    const dossier = buildDossier(outputDir, dossierCaps);
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    console.log(`The Gilded Gull handed in: game/, screenshots/ and dossier.json written to ${outputDir}`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`Entry refused, no dossier.json written: ${err.message}`);
      console.error('Fix the named file (screenshot count/size, game tree size or path length) and run again.');
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

copyEntryIntoOutput();
writeDossierOrExplainRefusal();
