import { useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import '../styles/global.css';
import './NotFound.css';

/* Particules */
function Particles() {
  const pts = useRef(Array.from({ length: 12 }, (_, i) => ({
    id: i,
    l: `${5 + Math.random() * 90}%`,
    w: `${2 + Math.random() * 3}px`,
    delay: `${Math.random() * 6}s`,
    dur: `${8 + Math.random() * 10}s`,
  }))).current;

  return (
    <div className="nf-particles">
      {pts.map(p => (
        <span key={p.id} className="nf-particle" style={{
          left: p.l, bottom: 0,
          width: p.w, height: p.w,
          animationDelay: p.delay,
          animationDuration: p.dur,
        }}/>
      ))}
    </div>
  );
}

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar/>
      <main className="nf-page">
        <div className="nf-bg"/>
        <Particles/>

        <div className="nf-content">

          {/* Boussole animée */}
          <div className="nf-compass">
            <div className="nf-compass-inner">
              <span className="nf-compass-needle"><Icon name="compass" strokeWidth={1}/></span>
            </div>
          </div>

          {/* 404 */}
          <div className="nf-number">404</div>

          <div className="nf-label">Page introuvable</div>

          <h1 className="nf-title">
            Vous vous êtes perdus<br/>
            <em style={{
              fontFamily: 'var(--font-body)',
              fontStyle: 'italic',
              fontSize: '.7em',
              color: 'var(--fog)',
            }}>
              dans la forêt équatoriale
            </em>
          </h1>

          <p className="nf-sub">
            La page que vous cherchez n'existe pas ou a été déplacée.
            Pas de panique — même dans la forêt gabonaise, il y a
            toujours un chemin pour rentrer.
          </p>

          <div className="nf-divider"/>

          {/* Boutons principaux */}
          <div className="nf-actions">
            <button className="btn-gold" onClick={() => navigate('/')}>
              Retour à l'accueil
            </button>
            <button className="btn-ghost" onClick={() => navigate(-1)}>
              ← Page précédente
            </button>
          </div>

          {/* Liens rapides */}
          <div className="nf-links">
            {[
              { to: '/map',       label: 'Carte' },
              { to: '/parks',     label: 'Parcs' },
              { to: '/wildlife',  label: 'Faune' },
              { to: '/education', label: 'Éducation' },
              { to: '/travel',    label: 'Voyage' },
              { to: '/contact',   label: 'Contact' },
            ].map(l => (
              <Link key={l.to} to={l.to} className="nf-link">
                {l.label}
              </Link>
            ))}
          </div>

        </div>
      </main>
      <Footer/>
    </>
  );
}