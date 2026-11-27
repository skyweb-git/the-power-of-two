import logo from '../assets/logo.png';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header__row">
        <div className="header__logo-box">
          <img
            className="header__logo"
            src={logo}
            alt="The Power of Two"
          />
        </div>

        <div className="header__brand">
          <h1 className="header__title">
            <span className="header__title-muted">The</span>{' '}
            <span className="header__title-accent">Power</span>{' '}
            <span className="header__title-muted">Of</span>{' '}
            <span className="header__title-accent">Two</span>
          </h1>
          <p className="header__tagline">
            <span className="header__tagline-line" aria-hidden="true" />
            <span className="header__tagline-text">
              Clarity. Credibility. Insight.
            </span>
            <span className="header__tagline-line" aria-hidden="true" />
          </p>
        </div>

        <div className="header__names">
          <p className="header__name">P.S. Jayaram</p>
          <p className="header__name">Suresh Dharur</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
