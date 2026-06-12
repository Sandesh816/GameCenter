const SUBMIT_GAME_URL =
    'https://github.com/Sandesh816/GameCenter/issues/new?template=submit-game.yml&title=%5BGame%5D+';
const REPO_URL = 'https://github.com/Sandesh816/GameCenter';

export default function ContributePage() {
    return (
        <main>
            <section className="hero hero--sub container">
                <p className="hero__kicker">Player 2 has entered the game<span className="hero__cursor">_</span></p>
                <h1 className="hero__title">
                    SHIP YOUR <span className="hero__title-accent">GAME.</span>
                </h1>
                <p className="hero__subtitle">
                    Built something fun? Get it in front of players in minutes.
                    Pick the path that fits you best — no gatekeeping.
                </p>
            </section>

            <section className="contribute container">
                <div className="contribute__paths">
                    <div className="contribute__card contribute__card--featured">
                        <div className="contribute__card-icon">🔗</div>
                        <h2 className="contribute__card-title">Link Your Game</h2>
                        <p className="contribute__card-tag">Easiest — no code required</p>
                        <p className="contribute__card-text">
                            Already have a game hosted somewhere — itch.io, your own site,
                            Firebase, Vercel, anywhere? Just fill out our submission form
                            with the name, URL, and a short description. We'll review it
                            and add it to the games grid, usually within a few days.
                        </p>
                        <ol className="contribute__steps">
                            <li>Make sure your game is playable at a public URL</li>
                            <li>Fill out the submission form</li>
                            <li>We review it and your game goes live</li>
                        </ol>
                        <a
                            href={SUBMIT_GAME_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--primary"
                        >
                            Submit your game ▶
                        </a>
                    </div>

                    <div className="contribute__card">
                        <div className="contribute__card-icon">🛠️</div>
                        <h2 className="contribute__card-title">Build It Into Playzo</h2>
                        <p className="contribute__card-tag">For developers</p>
                        <p className="contribute__card-text">
                            Want your game bundled directly into the site? Playzo is a
                            React + Vite app and every game is a self-contained component.
                            Fork the repo, drop your game into <code>src/games/</code>,
                            register it in <code>src/games/games.js</code>, and open a
                            pull request.
                        </p>
                        <ol className="contribute__steps">
                            <li>Fork the repo and create a branch</li>
                            <li>Add <code>src/games/YourGame/YourGame.jsx</code></li>
                            <li>Register it in <code>src/games/games.js</code></li>
                            <li>Open a pull request</li>
                        </ol>
                        <a
                            href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--outline"
                        >
                            Read the dev guide ▶
                        </a>
                    </div>
                </div>

                <div className="contribute__guidelines">
                    <h2 className="games-section__title">
                        <span className="games-section__title-pixel">RULES</span> of the arcade
                    </h2>
                    <ul className="contribute__guidelines-list">
                        <li><strong>Free to play</strong> — no paywalls, no required accounts to start playing</li>
                        <li><strong>Family-friendly</strong> — appropriate for all ages</li>
                        <li><strong>Works in the browser</strong> — desktop and mobile</li>
                        <li><strong>No intrusive ads</strong> — light ads are okay, ad-walls are not</li>
                        <li><strong>Actually fun</strong> — finished and playable, not a tech demo</li>
                    </ul>
                    <p className="contribute__help">
                        Not sure if your game qualifies, or need help getting it hosted?{' '}
                        <a
                            href={`${REPO_URL}/issues`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open an issue
                        </a>{' '}
                        and we'll figure it out together.
                    </p>
                </div>
            </section>
        </main>
    );
}
