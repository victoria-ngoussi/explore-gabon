import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* ── Branding + réseaux sociaux ── */}
          <div className="footer-brand">
            <div className="footer-logo">Explore Gabon</div>
            <p className="footer-tagline">
              Un voyage au cœur de la nature équatoriale africaine.
            </p>
            <div className="footer-social">
              {/*
                Remplace ces href par tes propres pages une fois créées.
                En attendant : liens vers les pages officielles tourisme Gabon.
              */}
              <a
                href="https://www.instagram.com/ministeredutourismegabon/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://www.facebook.com/TourismeGOUVGA/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                FB
              </a>
              <a
                href="https://x.com/gabontourisme"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
              >
                X
              </a>
              <a
                href="https://www.youtube.com/@gabontourisme"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                YT
              </a>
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

              {/* Pages internes à créer plus tard */}
              <li><Link to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} NGOUSSI KOUMBA Victoria Venus — Explore Gabon. Tous droits réservés.
          </span>
          <span className="footer-lang"> FR / EN</span>
        </div>
      </div>
    </footer>
  );
}