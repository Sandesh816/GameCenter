import { Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getGameById } from '../games/games';

export default function GamePage() {
    const { gameId } = useParams();
    const game = getGameById(gameId);

    if (!game) {
        return (
            <div className="game-page">
                <div className="game-page__header container">
                    <Link to="/" className="game-page__back">← Back to Games</Link>
                </div>
                <div className="empty-state">
                    <div className="empty-state__icon">❓</div>
                    <h3 className="empty-state__title">Game not found</h3>
                    <p>The game you're looking for doesn't exist.</p>
                    <Link to="/" className="game-card__play" style={{ marginTop: '1rem', display: 'inline-flex' }}>
                        Browse Games
                    </Link>
                </div>
            </div>
        );
    }

    const GameComponent = game.component;

    return (
        <div className="game-page">
            <div className="game-page__header">
                <Link to="/" className="game-page__back">← Back to Games</Link>
                <h1 className="game-page__title">{game.name}</h1>
            </div>
            <div className="game-page__content">
                <Suspense fallback={
                    <div className="loading">
                        <div className="loading__spinner"></div>
                    </div>
                }>
                    <GameComponent />
                </Suspense>
            </div>
        </div>
    );
}
