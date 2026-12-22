// Snow Mountain Train: The Last Carriage — make.fun entry point.
// Node 22.18+, standard library only, no build step and no network.
//
// Hands the game in: copies game/ and screenshots/ from beside this file
// to the output directory (/output in the grader; MAKEFUN_OUTPUT_DIR
// stands in for it locally) and writes dossier.json there with the kit
// library's buildDossier, unchanged, under the bounty's caps.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The bounty's gate caps: only text_max_bytes shapes the dossier bytes;
// the rest make this program refuse exactly what the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyInto(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`${name}/ is missing beside main.ts`);
  cpSync(src, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyInto("game");
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`dossier.json written to ${out} (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
