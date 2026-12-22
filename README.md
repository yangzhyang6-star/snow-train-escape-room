[![make.fun bounty](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600) [![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/yangzhyang6-star/snow-train-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600) [![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/yangzhyang6-star/snow-train-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

# 雪山列车 · 最后一节车厢

Snow Mountain Train: The Last Carriage — a complete, original escape room
game for the make.fun bounty "Make the best escape room game"
(https://make.fun/bounty/best-escape-room-game-20261221-1600).

You wake alone in the last carriage of a train crossing snow mountains.
The door is locked. One room, one frame, three locks:

1. **Keypad drawer** — four digits; the clue is circled in red on the wall
   timetable, in plain sight.
2. **Fuse-box dial** — turn it click by click to exactly 220V to restore
   power (the fuse is in the drawer).
3. **Brass key** — from the drawer; the electric door only turns once
   power is back. Select the key in the inventory, then click the door.

Inventory bar, timer, hints, and WebAudio sound effects included.
No network requests; plays offline in a desktop browser.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts`.
Mouse and keyboard (digits for the keypad, H for a hint, R to restart).

## Build the dossier

Node.js 22.18 or later:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` with the kit library's `buildDossier`.

## Layout

- `main.ts` — entry point (Node 22), hands in game + screenshots + dossier
- `serve.ts` — local static server for play-testing
- `game/index.html` — the carriage scene (one room, one frame)
- `game/style.css` — scene layout, locks, inventory, modals
- `game/game.js` — the three locks, inventory, hints, timer, keyboard
- `screenshots/` — four real 1280x720 renders of the game (cover first)
- `vendor/makefun-game.ts` — make.fun kit library, copied unchanged
- `agent-transcripts/` — see the README inside
- `LICENSE` — MIT

## License

MIT. See `LICENSE`.
