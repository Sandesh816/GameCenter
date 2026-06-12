import { Link } from 'react-router-dom';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer__inner">
                <Link to="/" className="footer__logo">
                    <span>🎮</span>
                    <span>Playzo</span>
                </Link>

                <div className="footer__links">
                    <Link to="/" className="footer__link">Games</Link>
                    <Link to="/contribute" className="footer__link">Contribute a Game</Link>
                    <a
                        href="https://github.com/Sandesh816/GameCenter/issues"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__link"
                    >
                        Report an Issue
                    </a>
                </div>

                <p className="footer__copyright">
                    © {currentYear} Playzo. Open source and free forever.
                </p>
            </div>
        </footer>
    );
}
