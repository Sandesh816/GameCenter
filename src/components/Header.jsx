import { Link, NavLink } from 'react-router-dom';

export default function Header() {
    return (
        <header className="header">
            <div className="container header__inner">
                <Link to="/" className="header__logo">
                    <span className="header__logo-icon">▶</span>
                    <span className="header__logo-text">PLAYZO</span>
                </Link>

                <nav className="header__nav">
                    <NavLink to="/" end className="header__nav-link">Games</NavLink>
                    <NavLink to="/contribute" className="header__nav-link">Contribute</NavLink>
                </nav>

                <Link to="/contribute" className="btn btn--primary btn--sm">
                    + Add your game
                </Link>
            </div>
        </header>
    );
}
