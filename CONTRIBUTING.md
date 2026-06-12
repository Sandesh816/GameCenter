# Contributing to Playzo

Thanks for your interest in contributing to Playzo! 🎮

There are two ways to get a game onto Playzo. **Most contributors should use the first one.**

## Option 1: Link Your Game (easiest — no code required)

If your game is already hosted somewhere public (Firebase, Vercel, itch.io, your own site, anywhere), you don't need to touch this codebase at all:

1. Make sure your game is playable at a public URL.
2. [Fill out the game submission form](https://github.com/Sandesh816/GameCenter/issues/new?template=submit-game.yml) — it asks for the name, URL, description, category, and player count.
3. A maintainer reviews it and adds it to the games grid. You'll be credited in the commit.

Your game keeps its own hosting, backend, and infrastructure — Playzo just links to it. This is how all current games on the site work.

If your game is open source, include the source repository URL in the form so the game card can link to it.

## Option 2: Build It Into Playzo (for developers)

If you want your game bundled directly into the site as a React component:

### 1. Create Your Game Component

Create a new folder in `src/games/` with your game name:

```
src/games/YourGame/
├── YourGame.jsx    # Main game component
└── YourGame.css    # Game-specific styles
```

Your game component should be a React functional component:

```jsx
import './YourGame.css';

export default function YourGame() {
  return (
    <div className="your-game">
      <h2>Your Game Title</h2>
      {/* Your game logic here */}
    </div>
  );
}
```

### 2. Register Your Game

Open `src/games/games.js` and add your game to the registry:

```js
import { lazy } from 'react';
const YourGame = lazy(() => import('./YourGame/YourGame'));

export const games = [
  // ... existing games
  {
    id: 'your-game',           // Unique ID (kebab-case)
    name: 'Your Game',         // Display name
    description: 'A short description of your game.',
    icon: '🎯',                // Emoji shown when no thumbnail is set
    thumbnail: '/thumbnails/your-game.png',  // Optional
    type: 'internal',          // 'internal' or 'external'
    path: '/games/your-game',  // Route path
    component: YourGame,       // Your component
    category: 'Party',         // Party, Puzzle, Strategy, Arcade, Card, Word
    players: '2-4 players',    // Player count info
  },
];
```

### 3. Test Your Game

```bash
npm run dev
```

Visit `http://localhost:5173` and verify your game appears in the grid, opens correctly, and works as expected.

Firebase analytics is optional for local development. If you need it, copy `.env.example` to `.env.local` and fill in the Firebase web app config from the Firebase console.

### 4. Submit a Pull Request

1. Fork the repository
2. Create a feature branch: `git checkout -b add-your-game`
3. Commit your changes: `git commit -m 'Add Your Game'`
4. Push to the branch: `git push origin add-your-game`
5. Open a Pull Request

## Game Guidelines

- **Free to play**: no paywalls, no required accounts to start playing
- **Family-friendly**: keep content appropriate for all ages
- **Works in the browser**: responsive on mobile and desktop
- **No intrusive ads**: light ads are okay, ad-walls are not
- **Self-contained** (internal games): keep everything in your game's folder, avoid adding npm packages
- **Games with backends**: if your game needs a server, database, or auth (like multiplayer games), host it yourself and submit it as an external game — Playzo doesn't run game backends

## Questions?

[Open an issue](https://github.com/Sandesh816/GameCenter/issues) and we'll help you out!
