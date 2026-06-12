import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header className="header">
            <div className="container header__inner">
                <Link to="/" className="header__logo">
                    <div className="header__logo-icon">🎮</div>
                    <span className="header__logo-text">Playzo</span>
                </Link>

                <nav className="header__nav">
                    <Link to="/" className="header__nav-link">Games</Link>
                    <Link to="/contribute" className="header__nav-link">Contribute</Link>
                </nav>

                <Link to="/contribute" className="header__cta">
                    + Add Your Game
                </Link>
            </div>
        </header>
    );
}
