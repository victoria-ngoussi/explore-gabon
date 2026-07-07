import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import '../styles/global.css';
import './MentionsLegales.css';

const SECTIONS = [
  { id: 'editeur',      num: '01', title: 'Éditeur du site' },
  { id: 'hebergement',  num: '02', title: 'Hébergement' },
  { id: 'propriete',    num: '03', title: 'Propriété intellectuelle' },
  { id: 'donnees',      num: '04', title: 'Données personnelles' },
  { id: 'cookies',      num: '05', title: 'Cookies' },
  { id: 'responsabilite', num: '06', title: 'Responsabilité' },
  { id: 'contact',      num: '07', title: 'Contact' },
];

export default function MentionsLegales() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('editeur');

  /* Scroll spy */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4, rootMargin: '-80px 0px -60% 0px' }
    );
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Navbar/>
      <main className="ml-page">

        {/* ── Hero ── */}
        <section className="ml-hero">
          <div className="ml-hero-bg"/>
          <div className="container">
            <p className="s-label">Informations légales</p>
            <h1 className="s-title" style={{ maxWidth: 600 }}>
              Mentions légales
            </h1>
            <p className="s-sub" style={{ maxWidth: 520, marginTop: 12 }}>
              Conformément aux dispositions légales en vigueur,
              voici les informations relatives à l'éditeur et
              au fonctionnement du site Explore Gabon.
            </p>
          </div>
        </section>

        {/* ── Layout ── */}
        <div className="ml-layout">

          {/* Sidebar */}
          <aside className="ml-sidebar">
            <div className="ml-sidebar-title">Sommaire</div>
            {SECTIONS.map(s => (
              <button
                key={s.id}
                className={`ml-nav-link${activeSection === s.id ? ' active' : ''}`}
                onClick={() => scrollTo(s.id)}
              >
                {s.num} — {s.title}
              </button>
            ))}
          </aside>

          {/* Contenu */}
          <div className="ml-content">

            {/* 01 — Éditeur */}
            <div className="ml-section" id="editeur">
              <div className="ml-section-num">01</div>
              <h2 className="ml-section-title">Éditeur du site</h2>
              <p className="ml-section-text">
                Le site <strong>Explore Gabon</strong> (exploregabon.ga) est édité par :
              </p>
              <div className="ml-highlight">
                <strong>NGOUSSI KOUMBA Victoria Venus</strong><br/>
                Propriétaire et créatrice du projet Explore Gabon<br/>
                Libreville, République du Gabon<br/>
                Contact : <strong>contact@exploregabon.ga</strong>
              </div>
              <p className="ml-section-text">
                Explore Gabon est un site web touristique et éducatif dédié à la
                valorisation du patrimoine naturel, culturel et historique de la
                République du Gabon. Il ne constitue pas une agence de voyage
                agréée mais un portail d'information et de mise en relation.
              </p>
            </div>

            {/* 02 — Hébergement */}
            <div className="ml-section" id="hebergement">
              <div className="ml-section-num">02</div>
              <h2 className="ml-section-title">Hébergement</h2>
              <p className="ml-section-text">
                Ce site est hébergé par la plateforme <strong>Vercel Inc.</strong>,
                dont le siège social est situé au :
              </p>
              <div className="ml-highlight">
                <strong>Vercel Inc.</strong><br/>
                340 Pine Street, Suite 701<br/>
                San Francisco, CA 94104, États-Unis<br/>
                Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
              </div>
              <p className="ml-section-text">
                Le site est développé avec <strong>React.js</strong> et déployé
                sur l'infrastructure cloud de Vercel, offrant une disponibilité
                mondiale et des temps de chargement optimisés.
              </p>
            </div>

            {/* 03 — Propriété intellectuelle */}
            <div className="ml-section" id="propriete">
              <div className="ml-section-num">03</div>
              <h2 className="ml-section-title">Propriété intellectuelle</h2>
              <p className="ml-section-text">
                L'ensemble du contenu de ce site — textes, graphismes, logos,
                icônes, images, clips audio, téléchargements numériques et
                compilations de données — est la propriété exclusive de
                <strong> NGOUSSI KOUMBA Victoria Venus</strong> ou de ses
                fournisseurs de contenu, et est protégé par les lois
                internationales sur la propriété intellectuelle.
              </p>
              <p className="ml-section-text">
                Les photographies utilisées sur ce site proviennent de sources
                libres de droits (Unsplash, Pexels, Wikimedia Commons) sous
                licences Creative Commons ou similaires. Toute reproduction,
                distribution, modification, transmission ou republication de
                tout contenu de ce site est strictement interdite sans
                autorisation écrite préalable.
              </p>
              <div className="ml-highlight">
                <strong>© {new Date().getFullYear()} NGOUSSI KOUMBA Victoria Venus — Explore Gabon.</strong><br/>
                Tous droits réservés. Toute reproduction partielle ou totale
                est interdite sans autorisation expresse de l'auteure.
              </div>
            </div>

            {/* 04 — Données personnelles */}
            <div className="ml-section" id="donnees">
              <div className="ml-section-num">04</div>
              <h2 className="ml-section-title">Données personnelles</h2>
              <p className="ml-section-text">
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et aux lois applicables, vous disposez d'un droit d'accès,
                de rectification, d'effacement et de portabilité de vos données
                personnelles.
              </p>
              <p className="ml-section-text">
                Les données collectées via le formulaire de contact (nom, prénom,
                adresse email, message) sont utilisées <strong>uniquement</strong> pour
                répondre à vos demandes et ne sont jamais transmises à des tiers
                à des fins commerciales.
              </p>
              <table className="ml-table">
                <thead>
                  <tr>
                    <th>Donnée collectée</th>
                    <th>Finalité</th>
                    <th>Durée de conservation</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Nom, prénom', 'Identification de la demande', '12 mois'],
                    ['Adresse email', 'Réponse à votre demande', '12 mois'],
                    ['Téléphone', 'Contact optionnel', '12 mois'],
                    ['Message', 'Traitement de la demande', '12 mois'],
                  ].map(([d, f, c], i) => (
                    <tr key={i}>
                      <td>{d}</td><td>{f}</td><td>{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="ml-section-text">
                Pour exercer vos droits ou pour toute question relative à vos
                données personnelles, contactez-nous à l'adresse :{' '}
                <a href="mailto:contact@exploregabon.ga">contact@exploregabon.ga</a>
              </p>
            </div>

            {/* 05 — Cookies */}
            <div className="ml-section" id="cookies">
              <div className="ml-section-num">05</div>
              <h2 className="ml-section-title">Cookies</h2>
              <p className="ml-section-text">
                Ce site utilise un nombre minimal de cookies, strictement
                nécessaires à son fonctionnement. Aucun cookie publicitaire
                ni de traçage tiers n'est utilisé.
              </p>
              <table className="ml-table">
                <thead>
                  <tr>
                    <th>Cookie</th>
                    <th>Type</th>
                    <th>Utilisation</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Session React', 'Technique', 'Navigation entre les pages'],
                    ['Préférences', 'Fonctionnel', 'Mémorisation de vos choix'],
                  ].map(([c, t, u], i) => (
                    <tr key={i}>
                      <td>{c}</td><td>{t}</td><td>{u}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="ml-section-text">
                Vous pouvez configurer votre navigateur pour refuser les cookies.
                Cela peut affecter certaines fonctionnalités du site.
              </p>
            </div>

            {/* 06 — Responsabilité */}
            <div className="ml-section" id="responsabilite">
              <div className="ml-section-num">06</div>
              <h2 className="ml-section-title">Limitation de responsabilité</h2>
              <p className="ml-section-text">
                Les informations contenues sur ce site sont fournies à titre
                indicatif et peuvent évoluer. Explore Gabon s'efforce de maintenir
                les informations à jour mais ne saurait être tenu responsable
                des erreurs ou omissions, ni des dommages directs ou indirects
                pouvant résulter de l'utilisation de ces informations.
              </p>
              <p className="ml-section-text">
                Les informations relatives à la santé, aux vaccinations et aux
                conditions d'entrée au Gabon sont données à titre informatif.
                <strong> Consultez toujours un médecin et les autorités
                officielles avant tout voyage.</strong>
              </p>
              <p className="ml-section-text">
                Ce site peut contenir des liens vers des sites externes. Explore
                Gabon n'est pas responsable du contenu de ces sites tiers et
                ne peut être tenu pour responsable de leur disponibilité ou
                de leurs pratiques en matière de confidentialité.
              </p>
            </div>

            {/* 07 — Contact */}
            <div className="ml-section" id="contact">
              <div className="ml-section-num">07</div>
              <h2 className="ml-section-title">Nous contacter</h2>
              <p className="ml-section-text">
                Pour toute question relative aux présentes mentions légales,
                à la protection de vos données ou pour exercer vos droits,
                vous pouvez nous contacter :
              </p>
              <div className="ml-highlight">
                <strong>Par email :</strong> contact@exploregabon.ga<br/>
                <strong>Via le formulaire :</strong> page Contact du site<br/>
                <strong>Délai de réponse :</strong> 48 heures ouvrées maximum
              </div>
              <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="btn-gold" onClick={() => navigate('/contact')}>
                  Formulaire de contact
                </button>
                <button className="btn-ghost" onClick={() => navigate('/')}>
                  Retour à l'accueil
                </button>
              </div>
            </div>

            {/* Date de mise à jour */}
            <div className="ml-update">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', {
                day: 'numeric', month: 'long', year: 'numeric'
              })}
            </div>

          </div>
        </div>

      </main>
      <Footer/>
    </>
  );
}