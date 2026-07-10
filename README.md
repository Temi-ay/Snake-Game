# Snake Game

A classic Snake game built with plain HTML, CSS, and JavaScript (no frameworks or libraries) — rendered on an HTML5 `<canvas>`.

## Features

- Classic snake gameplay: eat food, grow longer, avoid the walls and your own tail
- **Three difficulty modes** — Easy, Normal, and Hard — each with a different game speed
- Live score tracking
- Reset button to restart at any time
- Responsive layout that scales down cleanly on tablets and phones
- Custom visual theme (dark "terrarium" palette with a glowing game board)

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: canvas, score display, difficulty buttons, reset button |
| `style.css` | Visual styling and responsive layout (media queries) |
| `script.js` | Game logic: rendering, movement, collision detection, scoring |

## How to Run

No build step or install required.

1. Download/clone all three files (`index.html`, `style.css`, `script.js`) into the same folder
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)

> Note: the page loads two fonts ("Permanent Marker" and "Press Start 2P") from Google Fonts, so an internet connection is needed for those to display correctly. Without one, the browser falls back to a default font.

## Controls

| Key | Action |
|---|---|
| ↑ | Move up |
| ↓ | Move down |
| ← | Move left |
| → | Move right |

The snake can't reverse directly into itself (e.g. you can't turn Down while already moving Up).

## Difficulty Modes

Selecting a difficulty resets the current game and sets how often the snake moves:

| Mode | Move interval |
|---|---|
| Easy | 50 ms |
| Normal | 75 ms (default) |
| Hard | 85 ms |

Note: a *smaller* interval means the snake moves *more often*, i.e. faster. With the values above, Easy is currently the fastest mode and Hard is the slowest — the reverse of what the labels usually imply. Swap the `data-speed` values on the buttons in `index.html` if you'd like Easy to be slow and Hard to be fast instead.

## Game Over

The game ends when the snake:
- Hits any of the four walls, or
- Collides with its own body

Press **Reset** to start a new game at the currently selected difficulty.

## 📸 Screenshot
 ![Snake Game Screenshot](Screenshot_10-7-2026_44339_127.0.0.1.jpeg)

## 👤 Author
-[Grace](https://github.com/Temi-ay)

