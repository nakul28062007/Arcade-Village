# Arcade Village
 
A tiny pixel-art overworld that ties together three standalone JavaScript mini-games (Dice Game, Simon Game, Drum Kit) into one explorable map. Instead of shipping each bootcamp project as an isolated repo, you walk a character around a village and step into a "house" to launch the corresponding game.

## Live Demo
https://nakul28062007.github.io/Arcade-Village/
 
## Status
 
**v1 / prototype** — first commit. Movement, collision zones, and game-launch triggers work, but zone coordinates are hardcoded to this specific map image and the whole thing is unresponsive (fixed 960x540). Not production-styled, just the mechanic proven out.
 
## How it works
 
- `WASD` moves the player sprite around the map; idle/run sprites swap automatically.
- Three invisible trigger zones sit over the "houses" on the map. Standing inside one shows a prompt; pressing `Enter` navigates to that game's `index.html`.
- Built with vanilla JS + jQuery for DOM/sprite updates, no framework, no build step.
## Games included
 
| Game | Trigger zone | Path |
|---|---|---|
| Dice Game | House 1 | `./games/dice-game/dicee.html` |
| Simon Game | House 2 | `./games/simon-game/index.html` |
| Drum Kit | House 3 | `./games/drum-kit/index.html` |
 
## Tech stack
 
- HTML / CSS / vanilla JavaScript
- jQuery (DOM manipulation, sprite/state updates)
- Google Fonts (Pixelify Sans) for the pixel-art feel
## Known limitations (being upfront, since this is v1)
 
- Collision boundaries are magic-number pixel ranges tied to `map.png`'s exact layout — changing the map breaks all three zones.
- No mobile/touch input, no responsive scaling.
- No boundary/wall collision beyond the outer map edge — you can walk "through" the house sprites themselves.
## Roadmap
 
- [ ] Replace hardcoded zone coordinates with a data-driven map config
- [ ] Add wall/obstacle collision so houses feel solid
- [ ] Mobile touch controls
- [ ] Polish: sound on zone entry, transition animation into games
## Setup
 
Clone the repo and open `index.html` in a browser — no build step or server required.
 
```bash
git clone <your-repo-url>
cd arcade-village
open index.html
```
 
