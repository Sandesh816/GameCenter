/**
 * Playzo Game Registry
 * 
 * This is where all games are registered. Contributors add their games here.
 * 
 * Each game entry needs:
 * - id: Unique identifier (kebab-case)
 * - name: Display name
 * - description: Short description (keep it under 100 chars)
 * - icon: Emoji shown on the card when no thumbnail is provided
 * - source: Link to the game's source code repo (optional - shows a "Source" link)
 * - thumbnail: Image URL or path (optional - will use placeholder if not provided)
 * - type: "internal" (bundled with Playzo) or "external" (separate URL)
 * - path: Route path for internal games, full URL for external games
 * - category: Game category (e.g., "Party", "Puzzle", "Strategy")
 * - players: Player count info (e.g., "2-10 players")
 */

// Game Registry - Add your games here!
export const games = [
    {
        id: 'secret-word-imposter',
        name: 'Secret Word Imposter',
        description: 'A party game with imposter(s) who doesn\'t know the secret word!',
        icon: '🕵️',
        type: 'external',
        path: 'https://imposter-sandeshg.web.app/',
        source: 'https://github.com/Sandesh816/Imposter-Game',
        category: 'Party',
        players: '3-10 players',
    },
    {
        id: 'hexhaven',
        name: 'Hexhaven',
        description: 'Settlers-style multiplayer board game. Build, trade, and race to 10 points!',
        icon: '🏝️',
        type: 'external',
        path: 'https://catan816.web.app/',
        source: 'https://github.com/Sandesh816/Hexhaven',
        category: 'Strategy',
        players: '2-4 players',
    },
    // Example of an external game:
    // {
    //   id: 'example-external',
    //   name: 'External Game',
    //   description: 'This game is hosted on a different website.',
    //   icon: '🎯',                                    // Emoji shown if no thumbnail
    //   thumbnail: 'https://example.com/thumbnail.png', // Optional image
    //   type: 'external',
    //   path: 'https://example-game.com',
    //   category: 'Arcade',
    //   players: '1 player',
    // },
];

// Get a game by its ID
export const getGameById = (id) => {
    return games.find(game => game.id === id);
};

// Get games by category
export const getGamesByCategory = (category) => {
    return games.filter(game => game.category === category);
};

// Get all unique categories
export const getCategories = () => {
    return [...new Set(games.map(game => game.category))];
};
