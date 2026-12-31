# Duck Pal

A duck care game that runs on math. It is plain web files with no build step.

## Put it on the web with GitHub Pages
1. Make a new public repository on github.com, for example `duck-pal`.
2. Choose **Add file**, then **Upload files**. Drag in every file from this folder (the files, not the folder). Choose **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Branch** pick `main` and `/ (root)`, then **Save**.
4. After a few minutes the game is at `https://YOUR-NAME.github.io/duck-pal/`.
5. On the iPad open that address in Safari. Tap **Share**, then **Add to Home Screen**. Always play from that icon.

## Update the game
Upload every file from the new zip over the old ones. The iPad picks up the new version the next time the game opens online. If it still shows the old number, close the game and open it once more. Keep the repository name the same, because the save belongs to the web address.

## Rules for anyone changing the code
- Never rename the save key `duckpal1`, item ids, or saved fields. Add new saved fields in `fresh()` in `state.js` with a default, and check them in `clean()`.
- If you edit a file by hand, also change `V` in `sw.js`, or devices keep the old copy.
- If you add a file, add it to the list in `sw.js`, or it will be missing offline.

## Files
| File | What is in it |
|---|---|
| `state.js` | Prices, growth, secrets, math levels, save and load |
| `report.js` | Grown-ups dashboard |
| `game.js` | Taps, shop, math rounds and guided games, college, phone, pause |
| `world.js` | The 3D duck, houses, yard, math garden, pause garden, Grandma's house, trips, counting blocks |
| `sound.js` | Sounds and voices |
| `icons.js`, `style.css`, `index.html` | Buttons, looks, page |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline play and the Home Screen icon |

Uses three.js (MIT license) and the Baloo 2 font (SIL Open Font License).
