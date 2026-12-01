import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import gorillaImg  from '../assets/images/wildlife/gorilla2.webp';
import elephantImg from '../assets/images/wildlife/elephant1.webp';
import mandrillImg from '../assets/images/wildlife/mandrill1.webp';
import whaleImg    from '../assets/images/wildlife/humpback_whale2.webp';
import { PROVINCES_GEO } from '../data/gabonMap';
import '../styles/global.css';
import './Home.css';

/* ─────────────────────────────────────────────
   Mini carte Gabon — données GADM officielles
───────────────────────────────────────────── */
function MiniGabonMap() {
  const [hovered, setHovered] = useState(null);

  const CITIES = [
    { name:'Libreville',  lon:9.45,  lat:0.39,  main:true  },
    { name:'Port-Gentil', lon:8.78,  lat:-0.72, main:false },
    { name:'Franceville', lon:13.58, lat:-1.63, main:false },
    { name:'Lopé',        lon:11.57, lat:-0.12, main:false },
    { name:'Lambaréné',   lon:10.22, lat:-0.70, main:false },
    { name:'Mayumba',     lon:10.65, lat:-3.38, main:false },
  ];

  const minLon=8.6996, maxLon=14.5023;
  const minLat=-3.9907, maxLat=2.3156;
  const W=300, H=340, PAD=12;

  const project = (lon, lat) => ({
    x: PAD + (lon - minLon) / (maxLon - minLon) * (W - 2*PAD),
    y: PAD + (maxLat - lat) / (maxLat - minLat) * (H - 2*PAD),
  });

  // Ligne équateur y
  const eqY = PAD + (maxLat - 0) / (maxLat - minLat) * (H - 2*PAD);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="map-svg"
         xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="miniGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Fond */}
      <rect width={W} height={H} fill="#060e09"/>

      {/* Provinces GADM */}
      {Object.entries(PROVINCES_GEO).map(([name, geo]) => {
        // Rescaler les paths de 520x580 vers 300x340
        const scaleX = (W - 2*PAD) / (520 - 2*20);
        const scaleY = (H - 2*PAD) / (580 - 2*20);
        const scaledD = geo.d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, (_, x, y) => {
          const nx = PAD + (parseFloat(x) - 20) * scaleX;
          const ny = PAD + (parseFloat(y) - 20) * scaleY;
          return `${nx.toFixed(1)},${ny.toFixed(1)}`;
        });
        return (
          <path
            key={name}
            d={scaledD}
            fill={hovered === name ? geo.color.replace(')', ', 1.3)').replace('rgb','rgba') : geo.color}
            stroke="#060e09"
            strokeWidth="0.6"
            style={{
              cursor:'pointer',
              filter: hovered === name ? 'brightness(1.3)' : 'brightness(1)',
              transition:'filter .2s',
            }}
            onMouseEnter={() => setHovered(name)}
            onMouseLeave={() => setHovered(null)}
          />
        );
      })}

      {/* Contour pays */}
      <rect width={W} height={H} fill="none"
        stroke="rgba(64,145,108,.0)" strokeWidth="0"/>

      {/* Équateur */}
      <line x1={PAD} y1={eqY} x2={W-PAD} y2={eqY}
        stroke="rgba(64,145,108,.2)" strokeWidth=".7" strokeDasharray="3 3"/>
      <text x={W-PAD+2} y={eqY+3} fontSize="6"
        fill="rgba(64,145,108,.4)" fontFamily="'Jost',sans-serif">0°</text>

      {/* Villes */}
      {CITIES.map(city => {
        const { x, y } = project(city.lon, city.lat);
        return (
          <g key={city.name} filter={city.main ? 'url(#miniGlow)' : ''}>
            {city.main && (
              <circle cx={x} cy={y} r="9" fill="#D4AF37" opacity=".2"/>
            )}
            <circle cx={x} cy={y}
              r={city.main ? 4.5 : 3}
              fill={city.main ? '#D4AF37' : 'rgba(196,212,191,.78)'}/>
            <circle cx={x} cy={y}
              r={city.main ? 2 : 1.3}
              fill="#060e09"/>
            <text x={x+7} y={y+4}
              fontSize={city.main ? '8.5' : '7.5'}
              fontWeight={city.main ? 'bold' : '300'}
              fill={city.main ? '#D4AF37' : 'rgba(196,212,191,.82)'}
              fontFamily="'Jost',sans-serif"
              letterSpacing=".04em"
              style={{ userSelect:'none', pointerEvents:'none' }}>
              {city.name}
            </text>
          </g>
        );
      })}

      {/* Label GABON */}
      <text x={W/2} y={H-6} textAnchor="middle"
        fontSize="7" fill="rgba(196,212,191,.3)"
        fontFamily="'Jost',sans-serif"
        letterSpacing=".4em" fontWeight="200"
        style={{ userSelect:'none' }}>
        GABON
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Hook scroll reveal
───────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const WILDLIFE = [
  {
    img: gorillaImg,
    label: 'Gorille de forêt',
    region: 'Lopé · Ivindo',
    desc: 'Le plus grand primate du monde vit ici à l\'état sauvage.',
    bg: 'linear-gradient(160deg, #1a3a28 0%, #0d1b1e 100%)',
  },
  {
    img: elephantImg,
    label: 'Éléphant de forêt',
    region: 'Loango · Lopé',
    desc: 'Plus de 60 000 individus — la plus grande population d\'Afrique.',
    bg: 'linear-gradient(160deg, #1e3a2a 0%, #0d1b1e 100%)',
  },
  {
    img: mandrillImg,
    label: 'Mandrill',
    region: 'Lopé · Minkébé',
    desc: 'Le plus coloré des primates, endémique au bassin du Congo.',
    bg: 'linear-gradient(160deg, #1a3422 0%, #0d1b1e 100%)',
  },
  {
    img: whaleImg,
    label: 'Baleine à bosse',
    region: 'Loango · Mayumba',
    desc: 'Chaque hiver austral, les baleines viennent mettre bas au large.',
    bg: 'linear-gradient(160deg, #122e28 0%, #0d1b1e 100%)',
  },
];

const PARKS = [
  {
    name: 'Lopé',
    tag: 'UNESCO · Patrimoine mondial',
    desc: 'Forêt équatoriale et savane ancienne. Sanctuaire des gorilles et buffles de forêt.',
    area: '4 969 km²',
    accent: '#2D6A4F',
  },
  {
    name: 'Loango',
    tag: 'La dernière Éden',
    desc: 'Forêt, plage et savane fusionnent. Hippopotames surf, buffles sur le sable, baleines à bosse.',
    area: '1 550 km²',
    accent: '#40916C',
  },
  {
    name: 'Ivindo',
    tag: 'Forêt vierge',
    desc: 'La plus grande forêt tropicale intacte du bassin du Congo. Chutes Kongou spectaculaires.',
    area: '3 000 km²',
    accent: '#1B4332',
  },
  {
    name: 'Pongara',
    tag: 'Estuaire du Gabon',
    desc: 'Mangroves millénaires, dauphins et lamantins à l\'embouchure du fleuve Gabon.',
    area: '870 km²',
    accent: '#2D6A4F',
  },
  {
    name: 'Mayumba',
    tag: 'Côte Atlantique',
    desc: 'Plus grande nursery de tortues luth d\'Afrique. 90 km de plages préservées.',
    area: '970 km²',
    accent: '#40916C',
  },
  {
    name: 'Minkébé',
    tag: 'Forêt primaire',
    desc: '30 000 km² de forêt intouchée. Léopards, pangolins, éléphants de forêt à l\'état pur.',
    area: '7 560 km²',
    accent: '#1B4332',
  },
];

const STATS = [
  { value: '13', label: 'Parcs nationaux', unit: '' },
  { value: '85', label: 'De forêt intacte', unit: '%' },
  { value: '880', label: 'Espèces d\'oiseaux', unit: '+' },
  { value: '60k', label: 'Éléphants de forêt', unit: '' },
];

/* ─────────────────────────────────────────────
   COMPOSANT PRINCIPAL
───────────────────────────────────────────── */
export default function Home() {
  useReveal();
  const navigate = useNavigate();
  const heroBgRef = useRef(null);
  const [activeWild, setActiveWild] = useState(null);

  /* Parallax hero background */
  useEffect(() => {
    const handleScroll = () => {
      if (!heroBgRef.current) return;
      const y = window.scrollY;
      heroBgRef.current.style.transform = `scale(1.08) translateY(${y * 0.22}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Navbar />
      <main className="home">

        {/* ══════════════════════════════════════════
            SECTION 1 — HERO FULL SCREEN
        ══════════════════════════════════════════ */}
        <section className="hero">
          {/* Fond animé avec parallax */}
          <div className="hero-bg" ref={heroBgRef} />

          {/* Canopée SVG */}
          <svg className="hero-canopy" viewBox="0 0 1440 480"
               preserveAspectRatio="xMidYMax slice" fill="none">
            <path d="M0 480 L0 240 C60 218 130 198 190 186 C262 172 316 176 352 154
                     C390 132 396 102 424 86 C454 68 488 74 510 92 C532 110 538 140 562 150
                     C588 160 618 144 646 138 C678 130 712 138 742 152 C774 166 798 190 830 198
                     C864 206 900 192 930 188 C962 184 992 188 1022 202 C1054 218 1076 242 1110 252
                     C1146 262 1184 252 1212 260 C1242 268 1262 286 1294 296
                     C1328 308 1370 310 1440 326 L1440 480Z"
                  fill="rgba(6,14,9,.92)" />
            <path d="M0 480 L0 360 C70 336 150 314 210 304 C280 292 326 298 356 282
                     C386 266 392 242 418 232 C446 220 478 228 500 242 C522 256 526 278 550 286
                     C576 294 606 282 634 278 C664 274 694 280 722 292 C752 304 776 320 806 328
                     C838 336 874 328 906 332 C940 336 972 346 1006 354 C1042 362 1078 362 1114 370
                     C1152 378 1192 388 1244 398 C1300 408 1370 412 1440 424 L1440 480Z"
                  fill="rgba(3,8,4,.97)" />
          </svg>

          {/* Lueur ambiante dorée */}
          <div className="hero-light" />

          {/* Contenu hero */}
          <div className="container hero-content">
            <span className="hero-eyebrow">Afrique Centrale · République du Gabon</span>
            <h1 className="hero-title">
              Explore
              <em>Gabon</em>
            </h1>
            <p className="hero-sub">
              Un voyage au cœur de la nature — où les forêts équatoriales rencontrent l'Atlantique
              et où le sauvage règne encore en maître absolu.
            </p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => navigate('/map')}>
                <Icon name="globe" className="icon-inline"/>Explorer la carte
              </button>
              <button className="btn-ghost" onClick={() => navigate('/parks')}>
                <Icon name="leaf" className="icon-inline"/>Découvrir les parcs
              </button>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="scroll-hint">
            <span>Scroll</span>
            <div className="scroll-line" />
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 2 — STATS
        ══════════════════════════════════════════ */}
        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              {STATS.map((s, i) => (
                <div key={s.label} className={`stat-item reveal reveal-d${i + 1}`}>
                  <div className="stat-value">
                    {s.value}<span className="stat-unit">{s.unit}</span>
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 3 — MINI CARTE + TEXTE
        ══════════════════════════════════════════ */}
        <section className="explore-section">
          <div className="container">
            <div className="explore-grid">
              {/* Texte gauche */}
              <div className="explore-text">
                <p className="s-label reveal">Explorez le territoire</p>
                <h2 className="s-title reveal reveal-d1">
                  Choisissez une région à explorer
                </h2>
                <div className="divider reveal reveal-d2" />
                <p className="s-sub reveal reveal-d2">
                  Le Gabon s'étend sur 268 000 km² d'une richesse naturelle
                  exceptionnelle. Forêts équatoriales, savanes, côtes atlantiques
                  et mangroves abritent une biodiversité parmi les plus préservées
                  de la planète.
                </p>
                <ul className="explore-list reveal reveal-d3">
                  {['9 provinces administratives', '13 parcs nationaux couvrant 11% du territoire', 'Plus de 6 000 espèces végétales répertoriées'].map((item) => (
                    <li key={item}>
                      <span className="explore-dot" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  className="btn-gold reveal reveal-d4"
                  onClick={() => navigate('/map')}
                >
                  Voir la carte interactive
                </button>
              </div>

              {/* Mini carte SVG — données GADM officielles */}
              <div className="explore-map reveal reveal-d2" onClick={() => navigate('/map')}>
                <div className="map-card">
                  <MiniGabonMap/>
                  <div className="map-cta">
                    <span>Ouvrir la carte interactive</span>
                    <span className="map-arrow">→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 4 — FAUNE
        ══════════════════════════════════════════ */}
        <section className="wildlife-section">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <p className="s-label">Faune sauvage</p>
                <h2 className="s-title">Les gardiens de la forêt</h2>
              </div>
              <button className="btn-ghost" onClick={() => navigate('/wildlife')}>
                Voir toute la faune
              </button>
            </div>

            <div className="wildlife-grid">
              {WILDLIFE.map((w, i) => (
                <div
                  key={w.label}
                  className={`wildlife-card reveal reveal-d${i + 1}`}
                  style={{ background: w.bg }}
                  onMouseEnter={() => setActiveWild(i)}
                  onMouseLeave={() => setActiveWild(null)}
                  onClick={() => navigate('/wildlife')}
                >
                  {/* Vignette overlay */}
                  <div className={`wildlife-overlay${activeWild === i ? ' active' : ''}`} />
                  {/* Photo de l'animal */}
                  <img
                    src={w.img}
                    alt={w.label}
                    loading="lazy"
                    className={`wildlife-photo${activeWild === i ? ' zoomed' : ''}`}
                  />
                  {/* Info bas */}
                  <div className="wildlife-info">
                    <span className="wildlife-region">{w.region}</span>
                    <h3 className="wildlife-name">{w.label}</h3>
                    <p className={`wildlife-desc${activeWild === i ? ' visible' : ''}`}>
                      {w.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 5 — PARCS NATIONAUX
        ══════════════════════════════════════════ */}
        <section className="parks-section">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <p className="s-label">13 parcs nationaux</p>
                <h2 className="s-title">Parcs & Réserves</h2>
              </div>
              <button className="btn-ghost" onClick={() => navigate('/parks')}>
                Tous les parcs
              </button>
            </div>

            <div className="parks-grid">
              {PARKS.map((p, i) => (
                <div
                  key={p.name}
                  className={`park-card reveal reveal-d${(i % 4) + 1}`}
                  onClick={() => navigate('/parks')}
                  style={{ '--accent': p.accent }}
                >
                  <div className="park-card-top">
                    <div className="park-bar" />
                    <span className="park-tag">{p.tag}</span>
                  </div>
                  <h3 className="park-name">Parc de {p.name}</h3>
                  <p className="park-desc">{p.desc}</p>
                  <div className="park-footer">
                    <span className="park-area">{p.area}</span>
                    <span className="park-link">Découvrir →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 6 — CITATION / ATMOSPHÈRE
        ══════════════════════════════════════════ */}
        <section className="quote-section">
          <div className="container">
            <blockquote className="quote reveal">
              <div className="quote-mark">"</div>
              <p className="quote-text">
                Le Gabon est l'un des derniers endroits sur Terre où la nature
                n'a pas encore été vaincue par l'homme.
              </p>
              <cite className="quote-author">— National Geographic</cite>
            </blockquote>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SECTION 7 — CTA FINAL
        ══════════════════════════════════════════ */}
        <section className="cta-section">
          <div className="cta-bg" />
          <div className="container cta-content">
            <p className="s-label gold reveal">Préparer votre voyage</p>
            <h2 className="s-title reveal reveal-d1">
              Prêt à explorer<br />le dernier paradis d'Afrique ?
            </h2>
            <div className="divider gold reveal reveal-d2" />
            <p className="s-sub reveal reveal-d2">
              Visa, vaccins, saisons, budget : tout ce qu'il faut savoir
              avant de partir au cœur du Gabon équatorial.
            </p>
            <div className="cta-btns reveal reveal-d3">
              <button className="btn-gold" onClick={() => navigate('/travel')}>
                Préparer mon voyage
              </button>
              <button className="btn-ghost" onClick={() => navigate('/education')}>
                En savoir plus
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}