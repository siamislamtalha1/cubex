# Cube — Minimal 3D Rubik's Cube

A Vite + React + TypeScript client-side Rubik's Cube simulator. It is designed for static deployment on Vercel: no API server, database, or environment variables are required.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Use the detected Vite preset, or set:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy. `vercel.json` includes an SPA rewrite for direct URL access.

## Current functionality

- Client-side 3D cube with orbit camera and scroll zoom (Three.js).
- Cubie-coordinate state model, standard face-turn notation, inverse and double turns.
- State-based sticker rendering; camera movement is separate from cube state.
- Random-state scramble generation using `cubejs` random cube sampling and a solver-derived inverse sequence.
- Two-phase cubejs solver initialization and solution calculation from the move-reconstructed current position.
- Move buttons and keyboard turns (`U D L R F B`, Shift for inverse).
- Move history, undo/redo, timer, local solve records, session stats, light/dark theme, settings drawer.
- Local browser persistence only.

## Important scope notes

This build is a deployable starting release, not a claim that every item in the original specification is complete. The current interaction uses face-turn buttons and keyboard input; direct drag-to-turn layer selection, inspection mode, sound, configurable bindings, algorithm trainer, replay scrubbing, WCA inspection/penalty workflow, and fully independent state-to-solver serialization are not included. The 3D renderer supports orbit/zoom and animated layer turns, but the implementation should be validated against the target browsers/devices before being treated as competition-grade speedcubing software.

The scramble generator and solver depend on `cubejs` and initialize solver tables in the browser. The first solver/scramble action can take longer than subsequent actions. Solve history and preferences are stored in the browser's local storage and do not sync between devices.
