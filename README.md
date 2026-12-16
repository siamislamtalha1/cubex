# Cube.

A minimalist, browser-based 3D Rubik's Cube and speedcubing workspace.

## Independent visitor sessions

The app is a static Vite + React site. Each visitor's cube state, scramble, move/undo history, solve records, theme, mode, and preferences are saved in that visitor's browser using `localStorage`. There is no login, server-side session, API, or database. Visitors using different browser profiles or devices have independent data. Clearing the browser's site data removes that browser's saved session.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Vercel settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The React Vite plugin is pinned to the Vite 6-compatible 4.x line. Avoid setting it to `latest` independently of the Vite version: newer plugin major versions may require a newer Vite peer dependency.

## Deployment

Import the repository into Vercel and deploy with the settings above. The `vercel.json` rewrite serves the SPA entry point for client-side routes.
