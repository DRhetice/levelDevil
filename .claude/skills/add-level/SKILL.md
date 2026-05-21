---
name: add-level
description: Add a new level to the game following the LevelData pattern in src/levels/levels.ts. Use when the user asks to create, design, or add a game level.
---

When the user asks to add a new level:

1. Read `src/types/index.ts` to confirm the current `LevelData`, `TrapData`, and `TrapType` interfaces.
2. Read `src/levels/levels.ts` to see existing levels and understand the coordinate system (game is 800×560).
3. Design the level as a new `LevelData` object:
   - Give it a `name` (French, troll-style like the others)
   - Define `platforms` (x, y, width, height; keep inside 800×560 bounds)
   - Define `traps` using valid `TrapType` values
   - Set `startPosition` and `endPosition` for the player and goal
   - Set `gravity` (default positive; negative = flipped)
   - Include a `troll` message if the level has a surprise mechanic
4. Append the new object to the `LEVELS` array in `src/levels/levels.ts`.
5. Show the user the new level object and confirm placement (index = level number - 1).
6. Remind the user to run `npm run dev` and navigate to the level to play-test it.

Keep levels consistent with the troll/surprise platformer theme. Reference existing levels for tone and difficulty progression.
