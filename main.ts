// The Night the Lighthouse Went Dark — make.fun entry point (Node 22).
// Copies the playable game and screenshots into the output directory.
// The game itself is a single self-contained HTML file: no network,
// no external assets, keyboard + mouse, playable offline in Chrome.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });

const gameSrc: string = join(here, "game");
if (existsSync(gameSrc)) {
  cpSync(gameSrc, join(out, "game"), { recursive: true });
  console.log("copied game/ -> " + join(out, "game"));
}

const shotsSrc: string = join(here, "screenshots");
if (existsSync(shotsSrc)) {
  cpSync(shotsSrc, join(out, "screenshots"), { recursive: true });
  console.log("copied screenshots/ -> " + join(out, "screenshots"));
}

const rootIndex: string = join(here, "index.html");
if (existsSync(rootIndex)) {
  cpSync(rootIndex, join(out, "index.html"));
  console.log("copied index.html -> " + join(out, "index.html"));
}

console.log("Done. Open game/index.html in desktop Chrome to play offline.");
