import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import '../styles/global.css';
import './Wildlife.css';

/* ── Images ── */
import gorilla1  from '../assets/images/wildlife/gorilla1.webp';
import gorilla2  from '../assets/images/wildlife/gorilla2.webp';
import gorilla3  from '../assets/images/wildlife/gorilla3.webp';
import elephant1 from '../assets/images/wildlife/elephant1.webp';
import elephant2 from '../assets/images/wildlife/elephant2.webp';
import mandrill1 from '../assets/images/wildlife/mandrill1.webp';
import mandrill2 from '../assets/images/wildlife/mandrill2.webp';
import leopard1  from '../assets/images/wildlife/leopard1.webp';
import leopard2  from '../assets/images/wildlife/leopard2.webp';
import panthere1 from '../assets/images/wildlife/panthere1.webp';
import panthere2 from '../assets/images/wildlife/panthere2.webp';
import panthere3 from '../assets/images/wildlife/panthere3.webp';
import whale1    from '../assets/images/wildlife/humpback_whale1.webp';
import whale2    from '../assets/images/wildlife/humpback_whale2.webp';
import whale3    from '../assets/images/wildlife/humpback_whale3.webp';
import tortue1   from '../assets/images/wildlife/tortue1.webp';
import tortue2   from '../assets/images/wildlife/tortue2.webp';
import tortue3   from '../assets/images/wildlife/tortue3.webp';
import hippo1    from '../assets/images/wildlife/hippo1.webp';
import chimp1    from '../assets/images/wildlife/chimpanze1.webp';
import chimp2    from '../assets/images/wildlife/chimpanze2.webp';
import parrot1   from '../assets/images/wildlife/perroquet1.webp';
import parrot2   from '../assets/images/wildlife/perroquet2.webp';
import croco1    from '../assets/images/wildlife/crocodile1.webp';
import croco2    from '../assets/images/wildlife/crocodile2.webp';
import croco3    from '../assets/images/wildlife/crocodile3.webp';

/* ═══════════════════════════════════════════════════
   DONNÉES
═══════════════════════════════════════════════════ */

/* Grands animaux — plein écran */
const BIG_ANIMALS = [
  {
    id: 'panthere',
    name: 'Panthère noire',
    sci: 'Panthera pardus',
    cat: 'mammifere',
    badge: 'badge-national',
    badgeLabel: 'Symbole national',
    images: [panthere1, panthere2, panthere3],
    loc: 'Tous les parcs forestiers du Gabon',
    actif: 'Nocturne', regime: 'Carnivore',
    status: 'vulnerable', statusLabel: 'Vulnérable', statusPct: 55, statusColor: '#e8a020',
    desc: `La panthère noire n'est pas une espèce à part entière — c'est un léopard porteur d'une mutation génétique rare appelée mélanisme. Ce surplus de mélanine, le même pigment qui colore notre peau, noircit entièrement son pelage. Pourtant, en lumière rasante, on distingue encore ses rosettes caractéristiques sous la fourrure sombre. Au Gabon, elle est le symbole national — puissance, élégance, mystère — à l'image de la forêt équatoriale qui la protège. Chasseresse solitaire et nocturne, elle règne sur les canopées denses et reste l'un des animaux les plus difficiles à observer dans la nature.`,
  },
  {
    id: 'elephant',
    name: 'Éléphant de forêt',
    sci: 'Loxodonta cyclotis',
    cat: 'mammifere',
    badge: 'badge-danger',
    badgeLabel: 'En danger critique',
    images: [elephant1, elephant2],
    loc: 'Loango, Minkébé, Ivindo, Lopé',
    actif: 'Diurne / Nocturne', regime: 'Herbivore',
    status: 'danger', statusLabel: 'En danger critique', statusPct: 82, statusColor: '#d04030',
    desc: `Plus petit et plus sombre que l'éléphant de savane, l'éléphant de forêt est souvent surnommé "le jardinier de la forêt". En se déplaçant, il disperse les graines de plus de 300 espèces d'arbres — rendant sa disparition catastrophique pour l'écosystème entier. Le Gabon abrite plus de 60 000 individus, soit la plus grande population d'Afrique centrale. À Loango, il est l'un des rares éléphants au monde à se promener sur les plages de l'Atlantique.`,
  },
  {
    id: 'perroquet',
    name: 'Perroquet gris du Gabon',
    sci: 'Psittacus erithacus',
    cat: 'oiseau',
    badge: 'badge-danger',
    badgeLabel: 'En danger',
    images: [parrot1, parrot2],
    loc: 'Forêts équatoriales, tous les parcs',
    actif: 'Diurne', regime: 'Frugivore',
    status: 'danger', statusLabel: 'En danger', statusPct: 75, statusColor: '#d04030',
    desc: `Le perroquet gris du Gabon est unanimement reconnu comme l'oiseau le plus intelligent du monde. Sa capacité à comprendre des concepts abstraits — zéro, les couleurs, les formes, les nombres — dépasse celle de certains primates. Il vit en colonies bruyantes dans les canopées et se nourrit de graines, noix et fruits. Malheureusement, il est aussi l'un des oiseaux les plus victimes du braconnage pour le commerce illégal d'animaux exotiques.`,
  },
];

/* Animaux moyens — grille 2 colonnes */
const MEDIUM_ANIMALS = [
  {
    id: 'gorille',
    name: 'Gorille de plaine',
    sci: 'Gorilla gorilla gorilla',
    cat: 'primate',
    images: [gorilla1, gorilla2, gorilla3],
    loc: 'Lopé, Ivindo, Minkébé, Moukalaba',
    actif: 'Diurne', regime: 'Herbivore / Frugivore',
    status: 'danger', statusLabel: 'En danger critique', statusPct: 80, statusColor: '#d04030',
    desc: `Le Gabon abrite la plus grande population de gorilles de plaine de l'Ouest au monde — plus de 35 000 individus. Ces grands singes pacifiques vivent en groupes familiaux dirigés par un mâle dominant, le "dos argenté", dont la fourrure argentée sur le dos indique la maturité. Partageant 98,3% de notre ADN, le gorille exprime des émotions complexes : joie, tristesse, empathie. Un groupe peut compter jusqu'à 30 individus.`,
    anecdote: 'Le dos argenté peut peser jusqu\'à 200 kg. Sa force est estimée à 10 fois supérieure à celle d\'un homme adulte.',
  },
  {
    id: 'baleine',
    name: 'Baleine à bosse',
    sci: 'Megaptera novaeangliae',
    cat: 'marin',
    images: [whale1, whale2, whale3],
    loc: 'Loango, Mayumba (juin–octobre)',
    actif: 'Diurne', regime: 'Carnivore (krill)',
    status: 'stable', statusLabel: 'Préoccupation mineure', statusPct: 22, statusColor: '#2d8a50',
    desc: `Chaque hiver austral (juin–octobre), des centaines de baleines à bosse migrent des eaux glaciales de l'Antarctique vers les côtes chaudes du Gabon pour mettre bas et s'accoupler. Le spectacle de leurs sauts acrobatiques au large de Loango est inoubliable. Ces géants de 15 mètres et 40 tonnes composent des chants complexes pouvant durer plusieurs heures, audibles à des centaines de kilomètres.`,
    anecdote: 'Chaque baleine a une signature vocale unique. Ses chants évoluent chaque année comme des "tubes musicaux" propagés de groupe en groupe.',
  },
  {
    id: 'mandrill',
    name: 'Mandrill',
    sci: 'Mandrillus sphinx',
    cat: 'primate',
    images: [mandrill1, mandrill2],
    loc: 'Lopé, forêts équatoriales',
    actif: 'Diurne', regime: 'Omnivore',
    status: 'vulnerable', statusLabel: 'Vulnérable', statusPct: 58, statusColor: '#e8a020',
    desc: `Le mandrill est le plus grand et le plus coloré de tous les primates. Le mâle adulte arbore un museau rouge et bleu électrique ainsi qu'une croupe multicolore. Ces teintes s'intensifient selon son rang social : plus il est dominant, plus ses couleurs sont vives. Les troupes gabonaises peuvent dépasser 200 individus — les plus grandes hordes de primates au monde.`,
    anecdote: 'Les femelles mandrilles choisissent leurs partenaires en fonction de l\'intensité de leurs couleurs — un indicateur direct de santé et de dominance.',
  },
  {
    id: 'chimpanze',
    name: 'Chimpanzé commun',
    sci: 'Pan troglodytes',
    cat: 'primate',
    images: [chimp1, chimp2],
    loc: 'Ivindo, Lopé, Minkébé',
    actif: 'Diurne', regime: 'Omnivore',
    status: 'danger', statusLabel: 'En danger', statusPct: 77, statusColor: '#d04030',
    desc: `Notre plus proche parent génétique avec 98,7% d'ADN commun, le chimpanzé est un être social, émotionnel et remarquablement intelligent. Au Gabon, des groupes utilisent des outils : pierres pour casser des noix, bâtons pour pêcher des termites, feuilles comme éponges. Ils se soignent avec des plantes médicinales spécifiques — une forme primitive de pharmacopée observée par les chercheurs.`,
    anecdote: 'Des chimpanzés gabonais ont été observés en train de se frotter avec des insectes broyés pour traiter leurs blessures — un comportement de médecine animale encore inexpliqué.',
  },
];

/* Animaux compacts — grille 4 colonnes */
const COMPACT_ANIMALS = [
  {
    id: 'leopard',
    name: 'Léopard',
    sci: 'Panthera pardus',
    cat: 'mammifere',
    images: [leopard1, leopard2],
    overlay: 'ov-mammifere',
    actif: 'Nocturne', regime: 'Carnivore',
    status: 'vulnerable', statusLabel: 'Vulnérable', statusPct: 55, statusColor: '#e8a020',
    desc: `Expert de l'escalade et de la discrétion, le léopard est le grand félin le plus adaptable d'Afrique. Sa robe tachetée le rend presque invisible dans la forêt dense.`,
    anecdote: 'Il peut hisser une proie deux fois plus lourde que lui dans un arbre pour la mettre hors de portée des autres prédateurs.',
  },
  {
    id: 'hippo',
    name: 'Hippopotame',
    sci: 'Hippopotamus amphibius',
    cat: 'mammifere',
    images: [hippo1],
    overlay: 'ov-mammifere',
    actif: 'Nocturne', regime: 'Herbivore',
    status: 'vulnerable', statusLabel: 'Vulnérable', statusPct: 52, statusColor: '#e8a020',
    desc: `Malgré son apparence placide, l'hippopotame est l'un des animaux les plus dangereux d'Afrique. Il passe ses journées immergé dans l'Ogooué et sort la nuit brouter jusqu'à 40 kg d'herbe.`,
    anecdote: 'Il sécrète un liquide rouge appelé "sueur de sang" qui lui sert à la fois de crème solaire et d\'antibiotique naturel.',
  },
  {
    id: 'tortue',
    name: 'Tortue luth',
    sci: 'Dermochelys coriacea',
    cat: 'reptile',
    images: [tortue1, tortue2, tortue3],
    overlay: 'ov-reptile',
    actif: 'Nocturne (ponte)', regime: 'Carnivore (méduses)',
    status: 'danger', statusLabel: 'En danger critique', statusPct: 84, statusColor: '#d04030',
    desc: `La plus grande tortue marine du monde — jusqu'à 900 kg et 2 mètres. Chaque année, entre 8 000 et 12 000 femelles viennent pondre sur les plages de Mayumba, le plus grand site de nidification d'Afrique.`,
    anecdote: 'Elle peut plonger à 1 200 mètres de profondeur et parcourt 20 000 km depuis l\'Amérique du Sud pour pondre au Gabon.',
  },
  {
    id: 'crocodile',
    name: 'Crocodile du Nil',
    sci: 'Crocodylus niloticus',
    cat: 'reptile',
    images: [croco1, croco2, croco3],
    overlay: 'ov-reptile',
    actif: 'Crépusculaire', regime: 'Carnivore',
    status: 'stable', statusLabel: 'Préoccupation mineure', statusPct: 24, statusColor: '#2d8a50',
    desc: `Survivant de l'ère des dinosaures, le crocodile règne sur les fleuves gabonais depuis 200 millions d'années. Il peut atteindre 6 mètres et vivre 70 ans. Sa morsure est la plus puissante du règne animal.`,
    anecdote: 'Contrairement aux idées reçues, la mère crocodile transporte délicatement ses petits dans sa gueule depuis le nid jusqu\'à l\'eau.',
  },
];

const EDU_CARDS = [
  { icon:'leaf', title:'85% de forêt intacte', text:"Le Gabon possède l'une des couvertures forestières les plus préservées du monde. Cette forêt équatoriale millénaire abrite une biodiversité sans équivalent." },
  { icon:'users', title:'Faible densité humaine', text:"2,3 millions d'habitants pour 268 000 km² — le Gabon est l'un des pays les moins densément peuplés d'Afrique, préservant d'immenses espaces vierges." },
  { icon:'scale', title:'Lois de protection', text:"Depuis 2002, la chasse commerciale est interdite. Les éco-gardes veillent 24h/24 sur 29 000 km² de parcs nationaux." },
  { icon:'microscope', title:'Recherche internationale', text:"Smithsonian, CNRS, Max Planck — des stations de recherche du monde entier étudient la faune gabonaise depuis des décennies." },
  { icon:'waves', title:'855 km de côtes', text:"Des côtes atlantiques parmi les moins perturbées d'Afrique, offrant un refuge exceptionnel aux espèces marines migratrices." },
  { icon:'handshake', title:'Savoirs ancestraux', text:"Les peuples Baka, Fang, Punu et Mpongwé entretiennent depuis des millénaires un rapport de respect profond avec la forêt et ses animaux." },
];

const ALL_FILTERS = [
  { id:'all',       label:'Tous'      },
  { id:'mammifere', label:'Mammifères'},
  { id:'primate',   label:'Primates'  },
  { id:'marin',     label:'Marins'    },
  { id:'reptile',   label:'Reptiles'  },
  { id:'oiseau',    label:'Oiseaux'   },
];

/* ══════════════════════════════════════
   SOUS-COMPOSANTS
══════════════════════════════════════ */

/* Curseur custom */
function CustomCursor() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + 'px';
        ref.current.style.top  = e.clientY + 'px';
      }
    };
    const show = () => setVisible(true);
    const hide = () => setVisible(false);

    const cards = document.querySelectorAll('.wl-big-card, .wl-medium-card, .wl-compact-card');
    cards.forEach(c => {
      c.addEventListener('mouseenter', show);
      c.addEventListener('mouseleave', hide);
      c.addEventListener('mousemove', move);
    });
    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      cards.forEach(c => {
        c.removeEventListener('mouseenter', show);
        c.removeEventListener('mouseleave', hide);
        c.removeEventListener('mousemove', move);
      });
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`wl-cursor${visible ? '' : ' hidden'}`}
    >
      +
    </div>
  );
}

/* Particules */
function Particles() {
  const pts = useRef(Array.from({length:8},(_,i)=>({
    id:i, l:`${5+Math.random()*90}%`,
    w:`${2+Math.random()*4}px`,
    delay:`${Math.random()*9}s`,
    dur:`${9+Math.random()*13}s`,
    dx:`${-50+Math.random()*100}px`,
  }))).current;
  return (
    <div className="wl-hero-particles">
      {pts.map(p=>(
        <span key={p.id} className="wl-particle" style={{
          left:p.l, bottom:0, width:p.w, height:p.w,
          animationDelay:p.delay, animationDuration:p.dur,
          '--dx':p.dx,
        }}/>
      ))}
    </div>
  );
}

/* Slideshow optimisé — lazy loading, seulement image courante + suivante préchargée */
function Slideshow({ images, style }) {
  const [idx, setIdx]       = useState(0);
  const [loaded, setLoaded] = useState(() => new Set([0]));

  /* Précharger uniquement l'image suivante */
  useEffect(() => {
    const next = (idx + 1) % images.length;
    setLoaded(prev => new Set([...prev, idx, next]));
  }, [idx, images.length]);

  /* Slideshow auto */
  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setIdx(i => (i + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <div style={{ position:'relative', width:'100%', height:'100%', overflow:'hidden',
      background:'#080f0a' }}>
      {images.map((src, i) => (
        <img
          key={i}
          src={loaded.has(i) ? src : undefined}
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            ...style,
            position: i === 0 ? 'relative' : 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: i === idx ? 1 : 0,
            transition: 'opacity .9s ease-in-out',
            zIndex: i === idx ? 2 : 1,
            willChange: 'opacity',
          }}
        />
      ))}
      {images.length > 1 && (
        <div className="wl-dots" style={{ zIndex:10 }}>
          {images.map((_, i) => (
            <button
              key={i}
              className={`wl-dot${i === idx ? ' active' : ''}`}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* Barre conservation avec animation au scroll */
function ConsBar({ pct, color, label }) {
  const ref = useRef(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setGo(true); io.disconnect(); }
    }, { threshold:.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="wl-cons-wrap" ref={ref}>
      <div className="wl-cons-header">
        <span>Conservation UICN</span>
        <span style={{color}}>{label}</span>
      </div>
      <div className="wl-cons-track">
        <div
          className={`wl-cons-fill${go?' animated':''}`}
          style={{
            width:`${pct}%`,
            background:color,
            transform: go ? 'scaleX(1)' : 'scaleX(0)',
          }}
        />
      </div>
    </div>
  );
}

/* Compteur animé */
function Counter({ target, suffix='' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0;
        const num = parseInt(target.replace(/\D/g,''));
        const step = Math.ceil(num / 60);
        const t = setInterval(() => {
          start += step;
          if (start >= num) { setVal(num); clearInterval(t); }
          else setVal(start);
        }, 25);
        io.disconnect();
      }
    }, { threshold:.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);
  return <span ref={ref}>{val.toLocaleString('fr')}{suffix}</span>;
}

/* ══════════════════════════════════════
   PAGE PRINCIPALE
══════════════════════════════════════ */
export default function Wildlife() {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  /* Scroll reveal */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      }), { threshold:.08 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const matchesBig    = a => filter === 'all' || a.cat === filter;
  const matchesMedium = a => filter === 'all' || a.cat === filter;
  const matchesComp   = a => filter === 'all' || a.cat === filter;

  const bigFiltered     = BIG_ANIMALS.filter(matchesBig);
  const mediumFiltered  = MEDIUM_ANIMALS.filter(matchesMedium);
  const compactFiltered = COMPACT_ANIMALS.filter(matchesComp);
  const total = bigFiltered.length + mediumFiltered.length + compactFiltered.length;

  return (
    <>
      <Navbar/>
      <CustomCursor/>
      <main className="wl-page">

        {/* ─── HERO ─── */}
        <section className="wl-hero">
          {/* CSS animation au lieu de framer-motion en boucle — plus léger */}
          <div className="wl-hero-bg-img"/>
          <Particles/>
          <div className="container wl-hero-content">
            <motion.div
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ duration:.8, delay:.2 }}
            >
              <div className="wl-hero-eyebrow">Faune sauvage · République du Gabon</div>
              <h1 className="wl-hero-title">
                Les gardiens
                <em>de la forêt</em>
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity:0, x:-20 }}
              animate={{ opacity:1, x:0 }}
              transition={{ duration:.8, delay:.5 }}
            >
              <div className="wl-hero-quote">
                "Le Gabon est l'un des derniers refuges où la nature
                n'a pas encore été vaincue par l'homme. Sa forêt est
                un bien commun de l'humanité."
              </div>
              <div className="wl-hero-quote-src">— National Geographic, 2019</div>
            </motion.div>
            <motion.div
              className="wl-hero-stats"
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ duration:.8, delay:.8 }}
            >
              {[
                { target:'80', suffix:'%',  lbl:"de la faune d'Afrique centrale" },
                { target:'35000', suffix:'+', lbl:'gorilles de plaine' },
                { target:'60000', suffix:'+', lbl:'éléphants de forêt' },
                { target:'680',  suffix:'+', lbl:'espèces de papillons' },
              ].map(s => (
                <div key={s.lbl}>
                  <div className="wl-stat-val">
                    <Counter target={s.target} suffix={s.suffix}/>
                  </div>
                  <div className="wl-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─── FILTRES ─── */}
        <div className="wl-filters">
          <div className="container">
            <div className="wl-filters-inner">
              {ALL_FILTERS.map(f => {
                const cnt = f.id === 'all'
                  ? BIG_ANIMALS.length + MEDIUM_ANIMALS.length + COMPACT_ANIMALS.length
                  : [...BIG_ANIMALS,...MEDIUM_ANIMALS,...COMPACT_ANIMALS].filter(a=>a.cat===f.id).length;
                return (
                  <button key={f.id}
                    className={`wl-filter-btn${filter===f.id?' active':''}`}
                    onClick={() => setFilter(f.id)}>
                    {f.label}
                    <span className="wl-filter-count">{cnt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Message aucun résultat */}
        {total === 0 && (
          <div style={{textAlign:'center',padding:'80px 24px',
            color:'rgba(250,250,250,.3)',fontFamily:'var(--font-body)',
            fontStyle:'italic',fontSize:'1.1rem'}}>
            Aucun animal dans cette catégorie.
          </div>
        )}

        {/* ─── GRANDS ANIMAUX ─── */}
        {bigFiltered.length > 0 && (
          <section className="wl-big-section">
            <div className="container">
              <motion.div
                initial={{ opacity:0, y:24 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true, amount:.2 }}
                transition={{ duration:.8 }}
              >
                <p className="s-label">Animaux emblématiques</p>
                <h2 className="s-title">Les icônes du Gabon</h2>
              </motion.div>
            </div>
            <div className="wl-big-grid" style={{ marginTop:40 }}>
              {bigFiltered.map((animal, i) => (
                <motion.div
                  key={animal.id}
                  className={`wl-big-card${i===0?' span2':''}`}
                  initial={{ opacity:0, y:32 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true, amount:.15 }}
                  transition={{ duration:.85, delay:i*.15 }}
                >
                  <Slideshow
                    images={animal.images}
                    className=""
                    style={{
                      width:'100%', height:'100%',
                      objectFit:'cover', display:'block',
                    }}
                  />
                  <div className="wl-big-overlay"/>
                  <span className={`wl-big-badge ${animal.badge}`}>
                    {animal.badgeLabel}
                  </span>
                  <div className="wl-big-content">
                    <div className="wl-big-name">{animal.name}</div>
                    <div className="wl-big-sci">{animal.sci}</div>
                    <div className="wl-big-desc">{animal.desc}</div>
                    <div className="wl-big-loc"><Icon name="pin" className="icon-inline"/>{animal.loc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ─── ANIMAUX MOYENS ─── */}
        {mediumFiltered.length > 0 && (
          <section className="wl-medium-section">
            <div className="wl-medium-grid">
              {mediumFiltered.map((animal, i) => (
                <motion.div
                  key={animal.id}
                  className="wl-medium-card"
                  initial={{ opacity:0, y:28 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true, amount:.15 }}
                  transition={{ duration:.8, delay:i*.12 }}
                >
                  <div className="wl-medium-img">
                    <Slideshow
                      images={animal.images}
                      style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                    />
                    <div className="wl-medium-img-overlay"/>
                  </div>
                  <div className="wl-medium-info">
                    <div className="wl-medium-cat">{animal.cat}</div>
                    <div className="wl-medium-name">{animal.name}</div>
                    <div className="wl-medium-sci">{animal.sci}</div>
                    <div className="wl-medium-desc">{animal.desc}</div>
                    <div className="wl-medium-tags">
                      <span className="wl-tag-sm">⏱ {animal.actif}</span>
                      <span className="wl-tag-sm"><Icon name="leaf" className="icon-inline"/>{animal.regime}</span>
                      <span className="wl-tag-sm"><Icon name="pin" className="icon-inline"/>{animal.loc.split(',')[0]}</span>
                    </div>
                    {animal.anecdote && (
                      <p style={{
                        fontFamily:'var(--font-body)', fontStyle:'italic',
                        fontSize:'.82rem', color:'rgba(212,175,55,.65)',
                        lineHeight:1.65, borderLeft:'2px solid rgba(212,175,55,.25)',
                        paddingLeft:10, marginBottom:14,
                      }}>
                        <Icon name="lightbulb" className="icon-inline"/>{animal.anecdote}
                      </p>
                    )}
                    <ConsBar
                      pct={animal.statusPct}
                      color={animal.statusColor}
                      label={animal.statusLabel}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ─── ANIMAUX COMPACTS ─── */}
        {compactFiltered.length > 0 && (
          <section className="wl-compact-section">
            <div className="container">
              <motion.div
                initial={{ opacity:0, y:24 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true, amount:.2 }}
                transition={{ duration:.8 }}
                style={{ marginBottom:40 }}
              >
                <p className="s-label">Autres espèces remarquables</p>
                <h2 className="s-title">À surveiller de près</h2>
              </motion.div>
              <div className="wl-compact-grid">
                {compactFiltered.map((animal, i) => (
                  <motion.div
                    key={animal.id}
                    className="wl-compact-card"
                    initial={{ opacity:0, y:24 }}
                    whileInView={{ opacity:1, y:0 }}
                    viewport={{ once:true, amount:.15 }}
                    transition={{ duration:.7, delay:i*.1 }}
                  >
                    <div className="wl-compact-img">
                      <Slideshow
                        images={animal.images}
                        style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                      />
                      <div className={`wl-compact-overlay ${animal.overlay}`}/>
                    </div>
                    <div className="wl-compact-body">
                      <div className="wl-compact-cat">{animal.cat}</div>
                      <div className="wl-compact-name">{animal.name}</div>
                      <div className="wl-compact-sci">{animal.sci}</div>
                      <div className="wl-compact-desc">{animal.desc}</div>
                      <div className="wl-compact-anecdote"><Icon name="lightbulb" className="icon-inline"/>{animal.anecdote}</div>
                      <ConsBar
                        pct={animal.statusPct}
                        color={animal.statusColor}
                        label={animal.statusLabel}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── SECTION ÉDUCATIVE ─── */}
        <section className="wl-edu">
          <div className="container">
            <motion.div
              initial={{ opacity:0, y:24 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, amount:.2 }}
              transition={{ duration:.8 }}
            >
              <p className="s-label">Comprendre</p>
              <h2 className="s-title">Pourquoi le Gabon<br/>est un sanctuaire mondial</h2>
            </motion.div>
            <div className="wl-edu-grid">
              {EDU_CARDS.map((e,i) => (
                <motion.div
                  key={i}
                  className="wl-edu-card"
                  initial={{ opacity:0, y:24 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true, amount:.15 }}
                  transition={{ duration:.7, delay:i*.08 }}
                >
                  <span className="wl-edu-icon"><Icon name={e.icon}/></span>
                  <div className="wl-edu-title">{e.title}</div>
                  <p className="wl-edu-text">{e.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section style={{
          padding:'clamp(80px,10vh,140px) 0',
          background:'#060d08', textAlign:'center',
        }}>
          <div className="container">
            <p className="s-label gold reveal">Observer la faune</p>
            <h2 className="s-title reveal" style={{ maxWidth:540, margin:'0 auto' }}>
              Partez à la rencontre des animaux
            </h2>
            <div className="divider gold reveal" style={{ margin:'28px auto' }}/>
            <p className="s-sub reveal" style={{ margin:'0 auto 40px', textAlign:'center' }}>
              Chaque parc national offre des opportunités uniques d'observation.
              Partez avec un guide agréé par l'ANPN pour observer la faune en toute sécurité.
            </p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}
                 className="reveal">
              <button className="btn-gold" onClick={() => navigate('/parks')}>
                Voir les parcs nationaux
              </button>
              <button className="btn-ghost" onClick={() => navigate('/travel')}>
                Préparer mon voyage
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}