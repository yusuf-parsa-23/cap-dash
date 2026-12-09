# Cap Dash

Cap Dash is a handheld-style pixel platformer about a red-capped squirrel racing through three handcrafted stages. Tap jump to skim under a block, hold it to clear a gap, or bounce off a turtle and kick its shell down the course. The same levels support two ways to play.

**[Play Cap Dash on GitHub Pages](https://yusuf-parsa-23.github.io/cap-dash/)**

## Playing the game

Choose **Auto-Run** to let the squirrel run forward while you time jumps and dives. Choose **Classic** to control your speed and direction, crouch under blocks, and jump off walls. Each stage has a checkpoint and ends at a flagpole. Grabbing the pole higher earns a bigger bonus, and every second left on the clock is worth 10 points.

| Action | Keyboard |
| --- | --- |
| Move left or right in Classic | A / D or ← / → |
| Jump | Space, W, or ↑. Tap for a short hop or hold for height. |
| Dive in midair or crouch on the ground in Classic | S or ↓ |
| Sprint | Hold Shift or X |
| Fire a bouncing projectile with flower power | Press F, X, or Shift |
| Pause or resume | P or Esc |
| Mute or enable sound | M |

On a phone or tablet, open the same play link in portrait or landscape. Touch controls appear below the playfield. Tap **Jump** for a hop or hold it for height. In Classic, hold a direction with one thumb and jump with the other. **Dive** drops you in midair or crouches on the ground in Classic. Hold **Run / Fire** to sprint, or tap it to shoot when you have flower power. Switching away from the game pauses the run.

To play offline, download the [repository ZIP](https://github.com/yusuf-parsa-23/cap-dash/archive/refs/heads/main.zip), extract it, and open `index.html` with `style.css` and `game.js` in the same folder. No installation, build step, or local server is required.

## The three stages

| World | Stage | What to look for |
| --- | --- | --- |
| 1-1 | Sunny Grasslands | Oak trees and grassy ledges frame the opening course. Follow the coin arcs to practice judging jump height. |
| 1-2 | Sunset Heights | Moving platforms and springs carry you across gaps, with sandstone mesas and turning windmills in the distance. |
| 1-3 | Starlight Fortress Run | A moonlit viaduct overlooks stone platforms. Turtles, pipes, and gaps break up the approach to the final flagpole. |

For a high-score run, stay airborne between stomps. The first four consecutive stomps earn **100, 200, 400, and 800 points**. The fifth earns an extra life. A growth mushroom lets you break bricks from below and absorb a hit. A flower gives you fireballs, and a star grants eight seconds of invincibility and a speed boost.

## How it was built

The playable game consists of three files written in vanilla HTML, CSS, and JavaScript.

| File | What it does |
| --- | --- |
| [index.html](./index.html) | Defines the game canvas, menus, score display, and touch buttons. Loads the stylesheet and game script. |
| [style.css](./style.css) | Styles the arcade interface, keyboard prompts, and responsive layout. The menus use ordinary HTML buttons so they can receive keyboard focus. |
| [game.js](./game.js) | Defines the stage layouts, draws the world, reads controls, resolves collisions, synthesizes audio, and manages progress from the title screen to victory. |

**Pixel art drawn in code.** The squirrel’s head, tail, and overalls are small grids of characters. Each character maps to a palette color. The renderer combines those parts into poses, caches the finished frames, and draws them with image smoothing disabled. The six-frame run cycle uses the same artwork in both directions. Distant clouds and hills scroll more slowly than the foreground, while a shadow beneath the squirrel helps you judge where a jump will land.

**Jump timing independent of the display.** The browser schedules drawing with `requestAnimationFrame`, while movement and collisions advance in fixed 1/120-second steps. A jump still registers for about a tenth of a second after leaving a ledge. Pressing jump just before landing also works because the game briefly remembers the input. These two small allowances make narrow jumps feel more forgiving.

**Handcrafted routes, reusable mechanics.** The `STAGES` array in `game.js` lists each gap, block, enemy, coin arc, and moving platform. To change a route, start there. The `Stage` class turns those entries into game objects, `Runner` handles movement, and `Game` coordinates scoring, checkpoints, and stage transitions.

**Sound synthesized as you play.** The `Synth` class uses Web Audio oscillators and volume envelopes to produce the coin chime, jump sound, victory fanfare, and backing melody. All graphics and sounds come from the three game files.

## Local data and privacy

The game code makes no outbound network requests and includes no analytics or third-party assets. It saves one numeric high score in browser storage under `retro_run_high_score`. If storage is unavailable, you can still play. Opening the hosted version downloads the game files from GitHub Pages.
