# Second Bell — Marina Nights

An original single-player 3D story game set in a fictional Chennai coastal district. Start on a motorcycle, intercept the van, then follow the gold markers. The city campaign includes 24 missions. Free roam and Kho-kho are separate modes.

## Play

Use a WebGL-capable browser and try landscape mode on mobile. Select Low graphics from Pause if needed. Saves stay in the browser on this device and domain.

| Action | Mobile | Desktop |
| --- | --- | --- |
| Walk or drive | Left stick | WASD |
| Look around on foot | Drag | Arrow keys |
| Ride, exit or interact | Action button | E |
| Boost or brake | Lightning or Brake | Shift or B |
| Phone or map | Phone or Map | M |
| Pause | Pause button | Escape |

## Local preview

Run `python -m http.server 8080` at the project root and open http://localhost:8080.

## Deploy

Import the repository root on Vercel as a static project. No build command, environment variables or additional packages are needed. The static files live in the repository root.

The game uses Three.js r160. Its MIT license is included in THREE-LICENSE.txt.

Choose a nickname in English or Tamil before playing. Rename from the title screen or the story phone. The local save is shared across name changes.
