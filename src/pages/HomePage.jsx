import { useState } from 'react';
import { Link } from 'react-router-dom';
import GameCard from '../components/GameCard';
import { games, getCategories } from '../games/games';

const TICKER_ITEMS = [
    'FREE TO PLAY', 'OPEN SOURCE', 'NO PAYWALLS', 'NO ACCOUNTS',
    'PLAY WITH FRIENDS', 'ADD YOUR GAME', 'NO ADS',
];

export default function HomePage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', ...getCategories()];
    const visibleGames = activeCategory === 'All'
        ? games
        : games.filter(game => game.category === activeCategory);

    return (
        <main>
            {/* Hero Section */}
            <section className="hero container">
                <p className="hero__kicker">Insert coin? Nah — it&apos;s free<span className="hero__cursor">_</span></p>
                <h1 className="hero__title">
                    PLAY.<br />
                    <span className="hero__title-accent">TOGETHER.</span><br />
                    FOREVER FREE.
                </h1>
                <p className="hero__subtitle">
                    A tiny open-source arcade built by players, for players.
                    Pick a game and rope your friends in — or build your own
                    and watch strangers play it.
                </p>
                <div className="hero__actions">
                    <a href="#games" className="btn btn--primary btn--lg">▶ Press Start</a>
                    <Link to="/contribute" className="btn btn--outline btn--lg">+ Add your game</Link>
                </div>
            </section>

            {/* Ticker */}
            <div className="ticker" aria-hidden="true">
                <div className="ticker__track">
                    {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                        <span className="ticker__item" key={i}>{item}<span className="ticker__star">✦</span></span>
                    ))}
                </div>
            </div>

            {/* Games Grid */}
            <section id="games" className="games-section container">
                <div className="games-section__head">
                    <h2 className="games-section__title">
                        <span className="games-section__title-pixel">SELECT</span> your game
                    </h2>
                    {categories.length > 2 && (
                        <div className="games-section__filters" role="tablist" aria-label="Filter by category">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className={`filter-chip${activeCategory === category ? ' filter-chip--active' : ''}`}
                                    onClick={() => setActiveCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {games.length > 0 ? (
                    <div className="games-grid">
                        {visibleGames.map((game, i) => (
                            <GameCard key={game.id} game={game} index={i} />
                        ))}
                        <Link
                            to="/contribute"
                            className="game-card game-card--add"
                            style={{ '--card-delay': `${visibleGames.length * 80}ms` }}
                        >
                            <div className="game-card--add__icon">+</div>
                            <h3 className="game-card--add__title">YOUR GAME HERE</h3>
                            <p className="game-card--add__text">
                                Built something fun? Get it on the shelf — it takes minutes.
                            </p>
                        </Link>
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state__icon">🎲</div>
                        <h3 className="empty-state__title">No games yet!</h3>
                        <p>Be the first to contribute a game to Playzo.</p>
                    </div>
                )}
            </section>
        </main>
    );
}
