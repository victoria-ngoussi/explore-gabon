import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const MAIN_LINKS = [
  { to: '/',          label: 'Accueil' },
  { to: '/map',       label: 'Carte' },
  { to: '/parks',     label: 'Parcs' },
  { to: '/wildlife',  label: 'Faune' },
  { to: '/education', label: 'Éducation' },
  { to: '/travel',    label: 'Voyage' },
];

const CITY_LINKS = [
  { to: '/city/libreville',  label: 'Libreville' },
  { to: '/city/port-gentil', label: 'Port-Gentil' },
  { to: '/city/franceville', label: 'Franceville' },
  { to: '/city/lambarene',   label: 'Lambaréné' },
];

const MOBILE_LINKS = [
  { to: '/',          label: 'Accueil' },
  { to: '/map',       label: 'Carte' },
  { to: '/parks',     label: 'Parcs' },
  { to: '/wildlife',  label: 'Faune' },
  { to: '/education', label: 'Éducation' },
  { to: '/travel',    label: 'Voyage' },
  ...CITY_LINKS,
  { to: '/contact',   label: 'Contact' },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [cityOpen,  setCityOpen]  = useState(false);
  const location  = useLocation();
  const navigate  = useNavigate();
  const dropRef   = useRef(null);

  /* Effet scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Fermer menu + dropdown au changement de route */
  useEffect(() => {
    setMenuOpen(false);
    setCityOpen(false);
  }, [location]);

  /* Fermer dropdown si clic en dehors */
  useEffect(() => {
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setCityOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  /* Active city si on est sur une page /city/* */
  const isCityActive = location.pathname.startsWith('/city');

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-inner">

          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span className="navbar-logo-main">Explore Gabon</span>
            <span className="navbar-logo-sub">Afrique Centrale</span>
          </Link>

          {/* Liens desktop */}
          <ul className="navbar-links">
            {MAIN_LINKS.map(l => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={location.pathname === l.to ? 'active' : ''}
                >
                  {l.label}
                </Link>
              </li>
            ))}

            {/* Dropdown Villes */}
            <li className="navbar-dropdown-wrap" ref={dropRef}>
              <button
                className={`navbar-dropdown-btn${isCityActive ? ' active' : ''}`}
                onClick={() => setCityOpen(o => !o)}
                aria-expanded={cityOpen}
              >
                Villes
                <span className={`navbar-dropdown-arrow${cityOpen ? ' open' : ''}`}>▾</span>
              </button>
              {cityOpen && (
                <div className="navbar-dropdown">
                  {CITY_LINKS.map(c => (
                    <Link
                      key={c.to}
                      to={c.to}
                      className={`navbar-dropdown-item${location.pathname === c.to ? ' active' : ''}`}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {/* Contact */}
            <li>
              <Link
                to="/contact"
                className={location.pathname === '/contact' ? 'active' : ''}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Bouton CTA */}
          <button
            className="navbar-cta"
            onClick={() => navigate('/contact')}
          >
            Planifier
          </button>

          {/* Burger mobile */}
          <div
            className="navbar-burger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }}/>
            <span style={{ opacity: menuOpen ? 0 : 1 }}/>
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }}/>
          </div>
        </div>
      </nav>

      {/* Menu mobile */}
      <div className={`navbar-mobile${menuOpen ? ' open' : ''}`}>
        {MOBILE_LINKS.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={location.pathname === l.to ? 'active' : ''}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}