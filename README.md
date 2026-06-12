# 🎮 Playzo

An open-source hub for free-to-play browser games. Play games, or add your own — no gatekeeping, free forever.

**Play now:** https://playzo2026.web.app

## Add Your Game

There are two ways to get your game on Playzo:

1. **Link it (no code required)** — if your game is playable at a public URL, [fill out the submission form](https://github.com/Sandesh816/GameCenter/issues/new?template=submit-game.yml) and we'll add it to the grid.
2. **Build it in** — fork this repo, add a React component under `src/games/`, register it in `src/games/games.js`, and open a PR.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide.

### Example games

Both games currently on Playzo are open source — use them as references:

- [Hexhaven](https://github.com/Sandesh816/Hexhaven) — Catan-style multiplayer strategy game (React, TypeScript, Firebase)
- [Secret Word Imposter](https://github.com/Sandesh816/Imposter-Game) — social deduction party game (Firebase)

## Development

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build
npx eslint src   # lint
```

Firebase analytics is optional for local development. To enable it, copy `.env.example` to `.env.local` and fill in the Firebase web app config from the Firebase console.

The site is React + Vite, deployed on Firebase Hosting (`firebase deploy`).

## How It Works

Games live in a simple registry ([src/games/games.js](src/games/games.js)). Each entry is either:

- `external` — hosted anywhere, opens in a new tab. Games keep their own backend and infrastructure; Playzo just links to them.
- `internal` — a React component bundled into this site, lazy-loaded on its own route.

## License

[MIT](LICENSE) — free and open source, forever.
