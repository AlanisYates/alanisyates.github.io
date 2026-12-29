# alanisyates.com

Personal site for Alanis Yates, built with Vite, React, and TypeScript.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs to `build/` for Vercel deployment.

## Enabling `/projects`

When ready to publish `Mission Console v0` (or other engineering write-ups):
1. Update the entry in `src/data/projects.ts` with the live repo/demo links and GIF/media.
2. Set `SHOW_PROJECTS: true` in `src/config.ts`.
