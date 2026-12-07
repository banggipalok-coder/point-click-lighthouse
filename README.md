# The Night the Lighthouse Went Dark

An original point-and-click adventure game, built for the make.fun bounty
"Make the best point and click game":
https://make.fun/bounty/best-point-and-click-game-20261206-2000

## The game

Storm. Midnight. The great lamp of Gullrock lighthouse has gone out — and the
mail ship *SS Petrel* is steering straight for the reef. You are keeper
**Mara Venn**. One dark tower, one locked cabinet, and perhaps twenty minutes
of luck.

- **3 hand-painted rooms** (inline SVG, no image assets): the rocky shore,
  the keeper's cottage, and the lamp room — rain, lightning, a swinging ship,
  a crackling fireplace, and a Fresnel lens you clean prism by prism.
- **5 inventory items** and a full puzzle chain: brass key → locked cabinet →
  oil can + winding crank → clean the salt-filmed lens → fill the reservoir →
  fit and wind the crank → light the burner → pull the signal lever.
- **18 labelled hotspots**, examine/use verbs, walk-to animation, typewriter
  dialogue with character portrait, objective tracker, hint system, score +
  timer + keeper rank at the ending, generated WebAudio sound (thunder,
  pickups, the lamp catching) with a mute toggle.
- **~10–15 minutes** to finish, fully winnable, with a scored ending screen.

## How to run

Open `game/index.html` (or the identical root `index.html`) in desktop
Chrome. It is a single self-contained file: **no network, no external
assets**, works completely offline.

`main.ts` (Node 22) copies `game/`, `screenshots/` and `index.html` into
`/output` (override with the `OUTPUT_DIR` environment variable):

```
node main.ts
```

## Controls

- **Click** a glowing hotspot — Mara walks there and uses it
- **Click the floor** — walk there
- **Right-click** a hotspot, or the **Look** verb (key `L`) — examine
- **Click an inventory item**, then a hotspot — use the item there
  (smart-click also works: clicking a hotspot uses the right item if held)
- **H** — hint · **1–5** — select inventory item · **Space** — advance dialogue

## Screenshots

Real headless-Chromium renders of the game in `screenshots/`:
opening shore scene, cottage cabinet, lamp room before lighting, and the
ending with the beam sweeping the reef.

## Submission blockers (honest status)

- `vendor/makefun-game.ts` — **not included**. It must be copied from the
  official make.fun kit, and we currently have no legitimate route to obtain
  that kit; it has deliberately not been fabricated.
- Session transcript — handled separately; an eligible original build
  transcript is still required before submission.
- The public GitHub repo upload and the Phantom wallet signature are done by
  the account owner (Adam) personally.
- If any entry fee appears at any stage of submission, stop — this entry is
  only to be submitted free.

## Suggested entry title

"The Night the Lighthouse Went Dark — 3 painted rooms, 5 items, 18 hotspots,
1 ship to save"

## License

MIT — see `LICENSE` (SPDX-License-Identifier: MIT).
