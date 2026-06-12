export default function GameCard({ game }) {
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

    // Placeholder thumbnail if none provided
    const thumbnailStyle = game.thumbnail
        ? { backgroundImage: `url(${game.thumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center' }
        : {};

    return (
        <div
            className="game-card"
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
                {!game.thumbnail && (game.icon || '🎮')}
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
                            {'</>'} Source
                        </a>
                    )}
                </div>
                <p className="game-card__description">{game.description}</p>
                <div className="game-card__meta">
                    <div className="game-card__tags">
                        <span className="game-card__tag">{game.category}</span>
                        {game.players && (
                            <span className="game-card__tag game-card__tag--players">
                                👥 {game.players}
                            </span>
                        )}
                    </div>
                    <button className="game-card__play" tabIndex={-1}>
                        Play →
                    </button>
                </div>
            </div>
        </div>
    );
}
