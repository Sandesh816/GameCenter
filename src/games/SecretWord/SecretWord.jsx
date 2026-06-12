import { useState } from 'react';
import './SecretWord.css';

// Word categories
const categories = {
    countries: ['France', 'Japan', 'Brazil', 'Egypt', 'Canada', 'Australia', 'India', 'Mexico', 'Italy', 'Germany', 'Spain', 'Thailand', 'Greece', 'Argentina', 'Kenya'],
    celebrities: ['Taylor Swift', 'Elon Musk', 'Beyoncé', 'Tom Hanks', 'Cristiano Ronaldo', 'Oprah Winfrey', 'Drake', 'Leonardo DiCaprio', 'Rihanna', 'LeBron James'],
    companies: ['Apple', 'Google', 'Amazon', 'Tesla', 'Netflix', 'Spotify', 'Nike', 'Microsoft', 'Disney', 'McDonald\'s', 'Starbucks', 'Instagram', 'TikTok', 'YouTube'],
    athletes: ['Michael Jordan', 'Serena Williams', 'Lionel Messi', 'Usain Bolt', 'Tiger Woods', 'Simone Biles', 'Muhammad Ali', 'Michael Phelps', 'Tom Brady', 'Roger Federer'],
    movies: ['Titanic', 'The Lion King', 'Avatar', 'Frozen', 'Inception', 'The Matrix', 'Jurassic Park', 'Star Wars', 'Harry Potter', 'The Avengers', 'Finding Nemo', 'Toy Story'],
    food: ['Pizza', 'Sushi', 'Tacos', 'Burger', 'Pasta', 'Ice Cream', 'Chocolate', 'Curry', 'Ramen', 'Pancakes', 'Cheesecake', 'Donuts', 'Nachos', 'Waffles'],
};

export default function SecretWord() {
    const [gameState, setGameState] = useState('setup'); // setup, reveal, game
    const [playerCount, setPlayerCount] = useState(4);
    const [playerNames, setPlayerNames] = useState(['', '', '', '']);
    const [category, setCategory] = useState('countries');
    const [secretWord, setSecretWord] = useState('');
    const [imposterIndex, setImposterIndex] = useState(-1);
    const [currentPlayer, setCurrentPlayer] = useState(0);
    const [revealed, setRevealed] = useState(false);

    // Update player names array when count changes
    const handlePlayerCountChange = (e) => {
        const count = parseInt(e.target.value);
        setPlayerCount(count);
        const newNames = [...playerNames];
        while (newNames.length < count) {
            newNames.push('');
        }
        setPlayerNames(newNames.slice(0, count));
    };

    // Update individual player name
    const handleNameChange = (index, name) => {
        const newNames = [...playerNames];
        newNames[index] = name;
        setPlayerNames(newNames);
    };

    // Start the game
    const startGame = () => {
        // Pick a random word from the category
        const words = categories[category];
        const word = words[Math.floor(Math.random() * words.length)];
        setSecretWord(word);

        // Pick a random imposter
        const imposter = Math.floor(Math.random() * playerCount);
        setImposterIndex(imposter);

        // Start reveal phase
        setCurrentPlayer(0);
        setRevealed(false);
        setGameState('reveal');
    };

    // Get display name for a player
    const getPlayerName = (index) => {
        return playerNames[index]?.trim() || `Player ${index + 1}`;
    };

    // Handle reveal tap
    const handleReveal = () => {
        setRevealed(true);
    };

    // Move to next player
    const nextPlayer = () => {
        if (currentPlayer < playerCount - 1) {
            setCurrentPlayer(currentPlayer + 1);
            setRevealed(false);
        } else {
            setGameState('game');
        }
    };

    // Reset the game
    const resetGame = () => {
        setGameState('setup');
        setCurrentPlayer(0);
        setRevealed(false);
        setSecretWord('');
        setImposterIndex(-1);
    };

    // Play again with same settings
    const playAgain = () => {
        startGame();
    };

    // Render setup screen
    if (gameState === 'setup') {
        return (
            <div className="secret-word-game">
                <h2>🤫 Secret Word</h2>

                <div className="sw-setup">
                    <div className="sw-setup__field">
                        <label className="sw-setup__label">Number of Players</label>
                        <select
                            className="sw-setup__select"
                            value={playerCount}
                            onChange={handlePlayerCountChange}
                        >
                            {[3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                <option key={n} value={n}>{n} Players</option>
                            ))}
                        </select>
                    </div>

                    <div className="sw-setup__field">
                        <label className="sw-setup__label">Category</label>
                        <select
                            className="sw-setup__select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {Object.keys(categories).map(cat => (
                                <option key={cat} value={cat}>
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="sw-setup__field">
                        <label className="sw-setup__label">Player Names (optional)</label>
                        <div className="sw-players-list">
                            {Array.from({ length: playerCount }).map((_, i) => (
                                <div key={i} className="sw-player-input">
                                    <span>{i + 1}.</span>
                                    <input
                                        type="text"
                                        className="sw-setup__input"
                                        placeholder={`Player ${i + 1}`}
                                        value={playerNames[i] || ''}
                                        onChange={(e) => handleNameChange(i, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="sw-btn" onClick={startGame}>
                        Start Game
                    </button>
                </div>
            </div>
        );
    }

    // Render reveal screen (pass the phone)
    if (gameState === 'reveal') {
        const isImposter = currentPlayer === imposterIndex;

        return (
            <div className="secret-word-game">
                <h2>🤫 Secret Word</h2>

                <div className="sw-reveal">
                    <p className="sw-reveal__player">
                        Pass the phone to <strong>{getPlayerName(currentPlayer)}</strong>
                    </p>

                    <div className="sw-reveal__card" onClick={!revealed ? handleReveal : undefined}>
                        {!revealed ? (
                            <div className="sw-reveal__hidden">
                                👆 Tap to reveal
                            </div>
                        ) : isImposter ? (
                            <div className="sw-reveal__imposter">
                                <p className="sw-reveal__imposter-label">You're the Imposter! 🕵️</p>
                                <p className="sw-reveal__imposter-hint">
                                    You don't know the word. Blend in!
                                </p>
                            </div>
                        ) : (
                            <div className="sw-reveal__word">
                                <p className="sw-reveal__word-label">The secret word is:</p>
                                <p className="sw-reveal__word-value">{secretWord}</p>
                            </div>
                        )}
                    </div>

                    {revealed && (
                        <>
                            <p className="sw-reveal__instructions">
                                Remember your role, then pass the phone to the next player.
                            </p>
                            <button className="sw-btn" onClick={nextPlayer}>
                                {currentPlayer < playerCount - 1 ? 'Next Player' : 'Start Discussion'}
                            </button>
                        </>
                    )}
                </div>
            </div>
        );
    }

    // Render game screen (discussion phase)
    return (
        <div className="secret-word-game">
            <h2>🤫 Secret Word</h2>

            <div className="sw-game">
                <p className="sw-game__status">
                    Discussion Time! 🗣️
                </p>

                <div className="sw-game__category">
                    Category: <strong>{category.charAt(0).toUpperCase() + category.slice(1)}</strong>
                </div>

                <p className="sw-game__info">
                    Take turns describing the secret word without saying it.<br />
                    Try to figure out who the imposter is!<br />
                    Imposter: try to blend in without revealing that you don't know the word.
                </p>

                <div className="sw-game__actions">
                    <button className="sw-btn sw-btn--secondary" onClick={resetGame}>
                        New Game
                    </button>
                    <button className="sw-btn" onClick={playAgain}>
                        Play Again
                    </button>
                </div>
            </div>
        </div>
    );
}
