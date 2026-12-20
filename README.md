# cat_games

Fullscreen HTML/JS games for cats. Open `index.html` (or the GitHub Pages site) and pick a game.

- `index.html` – start menu (Esc inside a game = back to the menu).
- `bugs/` – bugs scurry across a grassy lawn; the cat catches them with a paw (mouse/touch). Skittering sounds follow the movement. Every 10-25 s a giant bug crosses the screen (3 taps, worth 5 points).
- `laser/` – a red laser dot that darts, waits, wanders and sometimes vanishes. Tap it for sparks; it jumps away.
- `mouse/` – a mouse runs on a wooden floor, freezes, hides in holes and peeks out. Catch it – it gets faster every time. Footsteps and squeaks included.
- `fish/` – koi swim around a pond with lily pads and caustic light. Tap a fish to catch it; nearby fish dart away. Splashes, ripples and swimming sounds included.
- `butterflies/` – colourful butterflies flutter over a sunny flower meadow, land on flowers and take off again. Tap one to catch it (sparkles + a little chime). Wing-flap sounds follow the movement.
- `birds/` – side view of a garden: robins, blue tits, sparrows, cardinals and finches fly in, land on tree branches, the feeder, the fence and the wire, hop and peck, then fly off. Tap a bird to catch it (feathers + a squawk). Wing flaps and tweets included.
- `yarn/` – two balls of yarn roll around a knitted blanket, trailing thread and a loose end. Tap near a ball (or swipe across it) to kick it, bounce it off the walls and into the wicker basket to score. Boings, clacks and rolling sounds included.
- `fireflies/` – a moonlit night meadow full of blinking fireflies. Tap one to catch it; it flies into the jar, and when the jar has 10 it bursts open in a shower of light. Crickets and an occasional owl for atmosphere.

In every game: `F` or double-click = fullscreen. Sound starts after the first tap/key press (browser rule).

## Old tablets (Android 4.x)
GitHub Pages needs HTTPS, which Android 4.0 cannot open. Download `cat_games_legacy.zip`, unzip it on the tablet and open `index.html` from the unzipped folder in the browser (works offline via file://). The `legacy/` folder is generated from the normal games by `legacy/build.js` (Babel to ES5 plus shims in `legacy/poly.js`). Fullscreen and sound may not work on very old browsers.
