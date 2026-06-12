import { Link } from 'react-router-dom';
import GameCard from '../components/GameCard';
import { games } from '../games/games';

export default function HomePage() {
    return (
        <main>
            {/* Hero Section */}
            <section className="hero container">
                <div className="hero__badge">
                    <span className="hero__badge-dot"></span>
                    <span>Open Source & Free Forever</span>
                </div>
                <h1 className="hero__title">
                    Your Hub for <span className="text-gradient">Fun Games</span>
                </h1>
                <p className="hero__subtitle">
                    Playzo is an open-source platform where contributors create and share games.
                    Jump into a game, have fun, and maybe even add your own!
                </p>
                <div className="hero__actions">
                    <a href="#games" className="hero__cta">🎮 Browse Games</a>
                    <Link to="/contribute" className="hero__cta hero__cta--ghost">
                        + Add Your Game
                    </Link>
                </div>
            </section>

            {/* Games Grid */}
            <section id="games" className="games-section container">
                <h2 className="games-section__title">🎮 Available Games</h2>

                {games.length > 0 ? (
                    <div className="games-grid">
                        {games.map(game => (
                            <GameCard key={game.id} game={game} />
                        ))}
                        <Link to="/contribute" className="game-card game-card--add">
                            <div className="game-card--add__icon">+</div>
                            <h3 className="game-card__title">Your Game Here</h3>
                            <p className="game-card__description">
                                Built something fun? Add it to Playzo — it takes minutes.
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
