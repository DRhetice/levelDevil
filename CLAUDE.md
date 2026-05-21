# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Troll platformer game with 10 levels built with Phaser 3 + TypeScript + Vite. All rendering uses Phaser graphics primitives — no external image or sprite assets.

## Commands

```bash
npm run dev      # Dev server at http://localhost:3000
npm run build    # tsc then vite build → dist/
npm run preview  # Preview production build locally
docker-compose up --build  # Production: Nginx on port 3001
```

## Architecture

- `src/main.ts` — Phaser config (800×560, arcade physics, pixel art mode). **Game dimensions are hard-coded here and must stay consistent with level definitions.**
- `src/scenes/` — Three scenes: MenuScene → GameScene → VictoryScene
- `src/objects/Player.ts` — Extends `Phaser.Physics.Arcade.Sprite`; has `flipGravity()` method that inverts `physics.world.gravity.y`
- `src/objects/TrapManager.ts` — Manages all trap types
- `src/levels/levels.ts` — `LEVELS` array of `LevelData` objects (10 levels). Add new levels here.
- `src/types/index.ts` — All shared TypeScript interfaces: `LevelData`, `TrapData`, `TrapType`, `GameState`

## Level data

Levels pass to GameScene via `scene.start('GameScene', { level, deaths, totalDeaths })`. Each level is a `LevelData` object — see `src/types/index.ts` for the full interface and `src/levels/levels.ts` for examples.

Trap types: `spike_instant`, `ceiling_crush`, `floor_drop`, `gravity_flip`, and more. Platforms with `type: 'collapse'` disappear after `collapseDelay` ms.

## Code style

- TypeScript strict mode on — no linter or formatter configured
- Phaser Scene class patterns; use lifecycle methods (`preload`, `create`, `update`)
- French comments and UI text throughout — keep new code consistent

## Deployment

Docker multi-stage build (Node 20 → Nginx alpine). Nginx config handles SPA routing (`try_files $uri $uri/ /index.html`), gzip, and static asset caching. No environment variables currently required.
