import { Link } from 'react-router-dom';
import { SITE } from '../../config/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* ── Branding + réseaux sociaux ── */}
          <div className="footer-brand">
            <div className="footer-logo">{SITE.name}</div>
            <p className="footer-tagline">
              {SITE.tagline}
            </p>
            {/* Comptes du site s'ils existent, sinon les comptes officiels, présentés comme tels */}
            <p className="footer-social-label">
              {SITE.socials.length ? 'Suivez-nous' : 'Tourisme officiel du Gabon'}
            </p>
            <div className="footer-social">
              {(SITE.socials.length ? SITE.socials : SITE.officialLinks).map(s => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          {/* ── Explorer (pages internes) ── */}
          <div className="footer-col">
            <h4>Explorer</h4>
            <ul>
              <li><Link to="/map">Carte interactive</Link></li>
              <li><Link to="/parks">Parcs nationaux</Link></li>
              <li><Link to="/wildlife">Faune sauvage</Link></li>
              <li><Link to="/education">Éducation</Link></li>
            </ul>
          </div>

          {/* ── Régions (pages internes) ── */}
          <div className="footer-col">
            <h4>Régions</h4>
            <ul>
              <li><Link to="/city/libreville">Libreville</Link></li>
              <li><Link to="/city/port-gentil">Port-Gentil</Link></li>
              <li><Link to="/city/lambarene">Lambaréné</Link></li>
              <li><Link to="/city/franceville">Franceville</Link></li>
            </ul>
          </div>

          {/* ── Infos ── */}
          <div className="footer-col">
            <h4>Infos</h4>
            <ul>
              {/* Pages internes */}
              <li><Link to="/contact">Contact</Link></li>

              {/* Lien externe — site officiel tourisme */}
              <li>
                <a
                  href="https://www.tourisme.gouv.ga/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tourisme officiel
                </a>
              </li>

              {/* Lien externe — Amazing Gabon (référence éco-tourisme) */}
              <li>
                <a
                  href="https://www.amazinggabon.com/fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Amazing Gabon
                </a>
              </li>

              <li><Link to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} {SITE.owner} — {SITE.name}. Tous droits réservés.
          </span>
        </div>
      </div>
    </footer>
  );
}