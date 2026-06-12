// Each category gets its own accent so the shelf doesn't feel monochrome
const CATEGORY_ACCENTS = {
    Party: '#ff5c8a',
    Strategy: '#53d8fb',
    Puzzle: '#ffc53d',
    Arcade: '#c4f53c',
    Card: '#b78aff',
    Word: '#ff9d5c',
};

export default function GameCard({ game, index = 0 }) {
    const accent = CATEGORY_ACCENTS[game.category] || '#c4f53c';

    const handleClick = () => {
        // Games open in a new tab for a focused experience
        window.open(game.path, '_blank', 'noopener,noreferrer');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
        }
    };

    const thumbnailStyle = game.thumbnail
        ? { backgroundImage: `url(${game.thumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center' }
        : {};

    return (
        <div
            className="game-card"
            style={{ '--accent': accent, '--card-delay': `${index * 80}ms` }}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={`Play ${game.name}`}
        >
            <div
                className={`game-card__image${game.thumbnail ? '' : ' game-card__image--placeholder'}`}
                style={thumbnailStyle}
            >
                {!game.thumbnail && <span className="game-card__icon">{game.icon || '🎮'}</span>}
                <span className="game-card__category">{game.category}</span>
            </div>
            <div className="game-card__content">
                <div className="game-card__title-row">
                    <h3 className="game-card__title">{game.name}</h3>
                    {game.source && (
                        <a
                            href={game.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="game-card__source"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`View source code for ${game.name}`}
                        >
                            {'</>'}
                        </a>
                    )}
                </div>
                <p className="game-card__description">{game.description}</p>
                <div className="game-card__meta">
                    <span className="game-card__players">👥 {game.players}</span>
                    <span className="game-card__play">PLAY ▶</span>
                </div>
            </div>
        </div>
    );
}
