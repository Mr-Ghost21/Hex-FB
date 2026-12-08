# HEX/BANK — hexagonal football prototype

Open `index.html` in Chrome, Edge or Firefox. No install, network connection or server required. Select Local 2-player or Computer (Coral). First to three goals wins.

## Design and implementation
- Original hex-grid rules implemented independently in JavaScript. The architecture is inspired by Lecorbio's [Paper Soccer Strategy Engine](https://github.com/Lecorbio/paper-soccer-strategy-engine), whose README describes a shared game state/rules engine and complete-turn search. The upstream project describes its code as MIT-licensed. Its individual source files were not accessible during this implementation; no upstream code or assets were copied, no original C++ engine was ported, and its AI is not included.
- `engine.js`: pure rules, hex coordinates, legal actions, bank tracing, match state, and a heuristic computer player.
- `index.template.html`: UI template with engine placeholder. `index.html`: self-contained browser build, including the engine. After modifying engine.js, rebuild by replacing the `/*ENGINE*/` marker in the template with engine.js contents.
- `test.js`: run `node test.js` to check geometry, movement, sprint, both rebound directions, goals, interception, walls, cooldowns and AI legality.

## Prototype rules (tunable)
61 cells, four walls per player per goal, three-cell normal kick, five-cell power shot (four own-turn cooldown) or collected boost, sprint two cells (four own-turn cooldown), two mirrored random boost pickups. Moving onto the ball allows an immediate kick or hold. Placing a wall spends the turn; walls block pawns and turn a kick by +/-120 degrees, with no distance consumed until the ball crosses a cell. Boundary impacts choose an inward direction. This is a discrete bank rule, not physical reflection. Opposing pawns stop the ball. Goals are colored boundary edges. Walls must keep the arena connected. Score resets the round; first to 3 wins. No online multiplayer, animations or trained AI in this version.

## Rebuild
`node -e "const fs=require('fs');fs.writeFileSync('index.html',fs.readFileSync('index.template.html','utf8').replace('/*ENGINE*/',()=>fs.readFileSync('engine.js','utf8')))"`
