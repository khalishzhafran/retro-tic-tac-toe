# Retro Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with Next.js, React, TypeScript, and Tailwind CSS for the software developer application challenge.

## Run locally

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm test` runs the game-rule and interface tests. Browser-level gameplay and responsive checks are added in the release-candidate milestone.

## Deployment

The public GitHub repository will be connected to Vercel. Branches and pull requests use preview deployments; merges to `main` deploy production. The game has no server-side data or required environment variables.

## Submission checklist

- [ ] Public Vercel production URL
- [ ] Public GitHub repository URL
- [ ] Screenshots of the live game
- [ ] Optional demo video and reviewer notes
