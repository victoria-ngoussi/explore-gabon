import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import '../styles/global.css';
import './City.css';

/* ── Images ── */
import lib1 from '../assets/images/cities/Libreville1.webp';
import lib2 from '../assets/images/cities/Libreville2.webp';
import lib3 from '../assets/images/cities/Libreville3.webp';
import pg1  from '../assets/images/cities/Port_gentil1.webp';
import pg2  from '../assets/images/cities/Port_gentil2.webp';
import pg3  from '../assets/images/cities/Port_gentil3.webp';

/* ═══════════════════════════════════════════════════
   DONNÉES VILLES
═══════════════════════════════════════════════════ */
const CITIES = {
  libreville: {
    id: 'libreville',
    name: 'Libreville',
    tag: 'Capitale · Estuaire',
    sub: "Fondée en 1849 par des esclaves libérés, Libreville est le cœur politique, économique et culturel du Gabon. Entre modernité côtière et forêt équatoriale, elle concentre la moitié de la population nationale.",
    images: [lib1, lib2, lib3],
    captions: ['Front de mer de Libreville', 'Architecture coloniale et moderne', 'Vue aérienne de la capitale'],
    lead: "Libreville, dont le nom signifie littéralement 'ville des hommes libres', est une capitale tropicale unique en Afrique. Perchée sur l'estuaire du Gabon, elle est à la fois ville d'affaires internationale et point de départ vers les plus beaux parcs naturels du pays.",
    body: "Fondée le 8 septembre 1849 lorsque la marine française y installa 52 esclaves libérés du navire négrier l'Elizia, Libreville a grandi pour devenir une métropole de plus de 800 000 habitants. La ville alterne quartiers modernes avec gratte-ciels et ambassades, et quartiers historiques comme le Vieux Port ou le Glass.",
    stats: [
      { val: '800 000+', lbl: 'habitants' },
      { val: '1849', lbl: 'année de fondation' },
      { val: 'GMT+1', lbl: 'fuseau horaire' },
      { val: '25°C', lbl: 'température moyenne' },
    ],
    poi: [
      { icon: 'landmark', name: 'Musée National des Arts et Traditions', text: "Incontournable pour comprendre les cultures gabonaises. Collections de masques Punu et Fang, sculptures byeri et objets rituels. Situé au cœur de Libreville.", tag: 'Culture' },
      { icon: 'church', name: 'Cathédrale Saint-Michel', text: "Joyau architectural de Libreville, construite en 1907 avec des colonnes en bois d'okoumé sculptées. L'une des plus belles cathédrales d'Afrique centrale.", tag: 'Architecture' },
      { icon: 'waves', name: 'Plage de Sablière', text: "La plage urbaine la plus animée de Libreville. Idéale pour un coucher de soleil sur l'Atlantique. Nombreux restaurants de poissons frais sur la promenade.", tag: 'Détente' },
      { icon: 'boat', name: 'Pointe-Denis', text: "En face de Libreville, accessible en 20 minutes de pirogue. Plage de sable blanc préservée, eaux turquoise, tortues marines et mangroves du Parc Pongara.", tag: 'Nature' },
      { icon: 'cart', name: 'Grand Marché du Mont-Bouët', text: "Le plus grand marché de Libreville — couleurs, odeurs et vie locale authentique. Tissus, épices, artisanat, fruits exotiques. L'âme populaire de la capitale.", tag: 'Vie locale' },
      { icon: 'leaf', name: 'Monts de Cristal', text: "À 1h30 de Libreville, ce parc national protège des forêts d'altitude spectaculaires. Randonnées guidées, chutes d'eau, observation des mandrilles.", tag: 'Aventure' },
    ],
    practical: [
      { icon: 'plane', title: 'Aéroport', text: "Aéroport International Léon Mba — vols directs depuis Paris (7h), Istanbul, Casablanca. Situé à 15 min du centre-ville en taxi." },
      { icon: 'taxi', title: 'Transport', text: "Taxis collectifs (clando) et VTC disponibles. Pas de métro ni de bus organisé. Prévoir 15-30 min pour traverser la ville selon le trafic." },
      { icon: 'hotel', title: 'Hébergement', text: "Du Radisson Blu (5★ vue mer) aux hôtels boutiques du centre. Compter 80-250€/nuit selon standing. Réservez à l'avance en haute saison." },
      { icon: 'food', title: 'Gastronomie', text: "Spécialités locales : poulet nyembwe (sauce palme), banane plantain, poisson braisé. Nombreux restaurants libanais, français et africains." },
      { icon: 'lightbulb', title: 'Électricité', text: "220V — prises de type C et E (standard européen). Coupures d'électricité occasionnelles. Batterie externe recommandée." },
      { icon: 'globe', title: 'Internet', text: "WiFi disponible dans les hôtels et restaurants. SIM locale (Airtel, Moov) avec 4G en ville. Couverture excellente dans Libreville." },
    ],
  },

  'port-gentil': {
    id: 'port-gentil',
    name: 'Port-Gentil',
    tag: 'Capitale économique · Ogooué-Maritime',
    sub: "Île inaccessible par la route depuis Libreville, Port-Gentil est la capitale pétrolière du Gabon. Deuxième ville du pays, elle vit au rythme des plateformes offshore et de l'Atlantique.",
    images: [pg1, pg2, pg3],
    captions: ['Côte atlantique de Port-Gentil', 'Coucher de soleil sur l\'île', 'Panorama de la ville pétrolière'],
    lead: "Port-Gentil est une ville à part dans le paysage gabonais — île isolée au milieu du delta de l'Ogooué, inaccessible par la route depuis la capitale. On n'y arrive qu'en avion ou en bateau, ce qui lui confère une atmosphère unique entre bout du monde et hub pétrolier international.",
    body: "Fondée au XIXe siècle par des commerçants européens attirés par le bois d'okoumé, Port-Gentil a connu son véritable essor avec la découverte du pétrole en 1956. Aujourd'hui, la ville concentre la quasi-totalité de l'industrie pétrolière gabonaise. Ses eaux abritent baleines à bosse (juin-octobre), dauphins et requins-baleines.",
    stats: [
      { val: '150 000', lbl: 'habitants' },
      { val: '1956', lbl: 'découverte du pétrole' },
      { val: '50%', lbl: 'des exports nationaux' },
      { val: '26°C', lbl: 'température moyenne' },
    ],
    poi: [
      { icon: 'waves', name: 'Whale Watching', text: "De juin à octobre, des centaines de baleines à bosse migrent au large de Port-Gentil. Excursions en bateau depuis le port pour observer ces géants de l'Atlantique.", tag: 'Nature' },
      { icon: 'waves', name: 'Parc National de Loango', text: "À 2h en bateau, le légendaire 'Éden africain' où éléphants et buffles se promènent sur la plage. L'une des expériences naturelles les plus uniques au monde.", tag: 'Safari' },
      { icon: 'fish', name: 'Delta de l\'Ogooué', text: "Labyrinthes de mangroves, lacs et bras de fleuve abritant lamantins, dauphins d'eau douce et oiseaux migrateurs. Exploration en pirogue traditionnelle.", tag: 'Écotourisme' },
      { icon: 'palm', name: 'Plages de Mandji', text: "L'île de Mandji sur laquelle est construite Port-Gentil offre des plages sauvages peu fréquentées, parfaites pour la pêche sportive et la détente.", tag: 'Détente' },
      { icon: 'fuel', name: 'Musée du Pétrole', text: "Retrace l'histoire de l'industrie pétrolière gabonaise depuis les premières découvertes en 1956. Exposition technique et historique sur l'or noir qui a transformé le pays.", tag: 'Culture' },
      { icon: 'turtle', name: 'Nurserie de Tortues', text: "Programme de protection des tortues marines sur les plages de l'île. Observation nocturne de la ponte (novembre-mars) avec les éco-gardes.", tag: 'Conservation' },
    ],
    practical: [
      { icon: 'plane', title: 'Accès', text: "Vol depuis Libreville (35 min, ~80€) ou bateau (4h depuis l'embarcadère de Libreville). Aucune route terrestre — l'île est isolée." },
      { icon: 'taxi', title: 'Transport', text: "Taxis et motos-taxis sur l'île. Petite superficie — la plupart des déplacements sont courts. Location de vélo possible." },
      { icon: 'hotel', title: 'Hébergement', text: "Hôtels pour cadres pétroliers de standing international. Quelques guesthouses plus abordables. Réservation indispensable — ville très fréquentée par les expatriés." },
      { icon: 'food', title: 'Gastronomie', text: "Spécialités de poissons et fruits de mer exceptionnels. Bar capitaine grillé, crevettes géantes de l'Ogooué. Restaurants de standing liés à l'industrie pétrolière." },
      { icon: 'waves', title: 'Activités nautiques', text: "Pêche sportive, plongée, kayak de mer, excursions baleine. Port-Gentil est la capitale des sports nautiques du Gabon." },
      { icon: 'briefcase', title: 'Économie locale', text: "Ville très tournée vers l'expatriation et le business pétrolier. Niveau de vie élevé. Présence de Total, Shell, et autres majors pétrolières internationales." },
    ],
  },
};

/* Villes sans images — fond CSS */
const CITIES_FALLBACK = {
  franceville: {
    id: 'franceville',
    name: 'Franceville',
    tag: '3e ville · Haut-Ogooué',
    sub: "Terminus du chemin de fer Transgabonais et capitale du manganèse, Franceville est le moteur industriel du sud-est gabonais. Fondée par Savorgnan de Brazza en 1880.",
    images: [],
    heroColor: '#1a3a28',
    lead: "Franceville, fondée en 1880 par l'explorateur Pierre Savorgnan de Brazza, est la troisième ville du Gabon. Reliée à Libreville par le Transgabonais en 12 heures de train, elle est le centre économique du sud-est grâce aux mines de manganèse de Moanda, à 40 km.",
    body: "La ville doit son développement à l'exploitation des immenses gisements de manganèse de Moanda — le Gabon est le premier producteur mondial de manganèse de haute qualité. Le Transgabonais, inauguré en 1986, a relié Franceville au reste du pays, transformant cette ancienne bourgade en ville moderne.",
    stats: [
      { val: '110 000', lbl: 'habitants' },
      { val: '1880', lbl: 'fondée par Brazza' },
      { val: 'N°1', lbl: 'manganèse mondial' },
      { val: '650 km', lbl: 'de Libreville' },
    ],
    poi: [
      { icon: 'train', name: 'Gare du Transgabonais', text: "Terminus du mythique chemin de fer qui traverse le Gabon d'ouest en est sur 650 km. Départ quotidien vers Libreville — une aventure ferroviaire à travers la forêt.", tag: 'Transport' },
      { icon: 'pickaxe', name: 'Mines de Moanda', text: "À 40 km de Franceville, les mines de Comilog produisent 4 millions de tonnes de manganèse par an. Visite guidée possible sur réservation.", tag: 'Industrie' },
      { icon: 'paw', name: 'Parc des Plateaux Batéké', text: "Unique parc de savane du Gabon, il abrite le programme de réintroduction du lion. Paysages de prairies et forêts galeries spectaculaires.", tag: 'Nature' },
      { icon: 'droplets', name: 'Chutes de la Léconi', text: "Magnifiques chutes d'eau dans un canyon de grès rouge, à 2h de Franceville. Randonnée et baignade dans un cadre naturel exceptionnel.", tag: 'Aventure' },
      { icon: 'trophy', name: 'Complexe sportif', text: "Franceville abrite l'un des plus beaux complexes sportifs d'Afrique centrale, construit pour la CAN 2012. Stade de 20 000 places en pleine nature.", tag: 'Sport' },
      { icon: 'microscope', name: 'Centre CIRMF', text: "Centre International de Recherches Médicales de Franceville — référence mondiale pour l'étude des maladies tropicales et des primates.", tag: 'Science' },
    ],
    practical: [
      { icon: 'plane', title: 'Accès', text: "Vol depuis Libreville (1h15) ou train Transgabonais (12h, expérience unique à travers la forêt gabonaise). Route nationale possible en 4x4." },
      { icon: 'hotel', title: 'Hébergement', text: "Hôtels de standing moyen à bon. L'Hôtel Mikongo est la référence locale. Guesthouses disponibles pour les petits budgets." },
      { icon: 'food', title: 'Gastronomie', text: "Cuisine locale authentique — nyembwe, viande de brousse légale (antilope élevée), plantain. Marché central très animé le matin." },
      { icon: 'thermometer', title: 'Climat', text: "Climat plus sec que Libreville grâce à l'altitude des plateaux. Températures agréables (20-28°C). Idéal de juin à septembre." },
      { icon: 'wallet', title: 'Économie', text: "Ville marquée par l'industrie minière. Niveau de vie correct. Présence importante d'expatriés travaillant pour Comilog/Eramet." },
      { icon: 'leaf', title: 'Nature', text: "Accès facilité au Parc des Plateaux Batéké — seul parc de savane du Gabon avec son programme unique de réintroduction du lion." },
    ],
  },
  lambarene: {
    id: 'lambarene',
    name: 'Lambaréné',
    tag: 'Ville fluviale · Moyen-Ogooué',
    sub: "Bâtie sur les îles et les rives de l'Ogooué, Lambaréné est rendue célèbre par l'hôpital d'Albert Schweitzer fondé en 1913. Carrefour fluvial entre forêt et savane.",
    images: [],
    heroColor: '#0d2a1a',
    lead: "Lambaréné est une ville insulaire unique — bâtie sur plusieurs îles et les deux rives de l'Ogooué. Rendue mondialement célèbre par le médecin humaniste Albert Schweitzer qui y fonda son hôpital en 1913, elle est aussi un carrefour fluvial animé où convergent les pirogues de toute la région.",
    body: "Albert Schweitzer, médecin alsacien, théologien et prix Nobel de la Paix 1952, choisit Lambaréné pour y établir son hôpital en 1913. Il y travailla jusqu'à sa mort en 1965. Son hôpital, toujours en activité, est classé patrimoine historique et reçoit des visiteurs du monde entier.",
    stats: [
      { val: '60 000', lbl: 'habitants' },
      { val: '1913', lbl: 'hôpital Schweitzer' },
      { val: '270 km', lbl: 'de Libreville' },
      { val: '0°', lbl: 'sur l\'équateur' },
    ],
    poi: [
      { icon: 'hospital', name: 'Hôpital Albert Schweitzer', text: "Site historique mondial — l'hôpital fondé en 1913 est toujours en activité. Musée dédié à la vie de Schweitzer, prix Nobel de la Paix. Visite guidée quotidienne.", tag: 'Patrimoine' },
      { icon: 'boat', name: 'Croisière sur l\'Ogooué', text: "Naviguer sur l'Ogooué en pirogue traditionnelle — la voie historique de découverte du Gabon. Observation des hippopotames, crocodiles et oiseaux aquatiques.", tag: 'Nature' },
      { icon: 'paw', name: 'Lacs et lagunes', text: "Le Lac Evaro et le Lac Oguemoué, zones humides d'importance internationale, abritent des populations d'hippopotames, lamantins et crocodiles.", tag: 'Faune' },
      { icon: 'church', name: 'Mission catholique', text: "L'ancienne mission catholique de Lambaréné, fondée au XIXe siècle, est l'un des premiers établissements européens de la région. Architecture coloniale préservée.", tag: 'Histoire' },
      { icon: 'leaf', name: 'Forêt galerie', text: "Autour de Lambaréné, les forêts galeries qui bordent l'Ogooué abritent une faune exceptionnelle accessible à pied depuis la ville.", tag: 'Randonnée' },
      { icon: 'fish', name: 'Pêche traditionnelle', text: "Lambaréné est réputée pour sa pêche au capitaine du Nil et au tilapia. Initiation à la pêche en pirogue avec les pêcheurs locaux.", tag: 'Culture' },
    ],
    practical: [
      { icon: 'plane', title: 'Accès', text: "Route nationale N1 depuis Libreville (270 km, 3h). Vol possible via petit avion. Accès fluvial depuis Port-Gentil par l'Ogooué." },
      { icon: 'hotel', title: 'Hébergement', text: "Hôtel Schweitzer en face du célèbre hôpital. Quelques guesthouses confortables. Ambiance calme et authentique très éloignée du tourisme de masse." },
      { icon: 'food', title: 'Gastronomie', text: "Poissons frais de l'Ogooué — capitaine, tilapia, silure. Cuisine sur feu de bois dans les maquis locaux. Banane plantain omniprésente." },
      { icon: 'waves', title: 'Fleuve Ogooué', text: "L'Ogooué est la vie de Lambaréné. Croisières, pêche, observation de la faune aquatique. Ne manquez pas le coucher de soleil sur le fleuve." },
      { icon: 'thermometer', title: 'Climat', text: "Chaud et humide toute l'année — Lambaréné est sur l'équateur. Températures 24-30°C. Pluies fréquentes. Meilleure période : juillet-août." },
      { icon: 'camera', title: 'Photographie', text: "Ville idéale pour la photographie documentaire — vie fluviale, pirogues, marchés, architecture coloniale et hôpital historique." },
    ],
  },
};

const ALL_CITIES = { ...CITIES, ...CITIES_FALLBACK };

const CITY_LINKS = [
  { id: 'libreville',  label: 'Libreville' },
  { id: 'port-gentil', label: 'Port-Gentil' },
  { id: 'franceville', label: 'Franceville' },
  { id: 'lambarene',   label: 'Lambaréné' },
];

/* ═══════════════════════════════════════════════════
   COMPOSANTS
═══════════════════════════════════════════════════ */

/* Hero avec slideshow pour villes avec images */
function CityHeroWithImages({ city }) {
  const [idx, setIdx] = useState(0);
  const heroRef = useRef(null);

  /* Slideshow auto */
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1) % city.images.length), 5000);
    return () => clearInterval(t);
  }, [city.images.length]);

  /* Parallax au scroll */
  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const imgs = heroRef.current.querySelectorAll('.city-hero-img');
      imgs.forEach(img => {
        img.style.transform = `translateY(${window.scrollY * 0.35}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="city-hero" ref={heroRef}>
      {city.images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={city.captions?.[i] || city.name}
          className="city-hero-img"
          style={{
            opacity: i === idx ? 1 : 0,
            transition: 'opacity 1.2s ease-in-out',
            zIndex: i === idx ? 1 : 0,
          }}
        />
      ))}
      <div className="city-hero-overlay"/>
      <div className="container city-hero-content">
        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:.9, ease:[.22,.6,.36,1] }}
        >
          <span className="city-hero-tag">{city.tag}</span>
          <h1 className="city-hero-title">{city.name}</h1>
          <p className="city-hero-sub">{city.sub}</p>
        </motion.div>
      </div>
      {/* Dots slideshow */}
      <div className="city-hero-dots">
        {city.images.map((_,i) => (
          <button key={i}
            className={`city-hero-dot${i===idx?' active':''}`}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
      <div className="city-hero-scroll">Défiler</div>
    </section>
  );
}

/* Hero CSS pour villes sans images */
function CityHeroFallback({ city }) {
  return (
    <section className="city-hero" style={{
      background: `linear-gradient(to top,
        rgba(6,13,8,1) 0%,
        rgba(6,13,8,.6) 40%,
        ${city.heroColor || '#1a3a28'} 100%)`,
    }}>
      <div className="container city-hero-content">
        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:.9, ease:[.22,.6,.36,1] }}
        >
          <span className="city-hero-tag">{city.tag}</span>
          <h1 className="city-hero-title">{city.name}</h1>
          <p className="city-hero-sub">{city.sub}</p>
        </motion.div>
      </div>
      <div className="city-hero-scroll">Défiler</div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════ */
export default function City() {
  const { id } = useParams();
  const navigate = useNavigate();
  const city = ALL_CITIES[id];

  /* Scroll reveal */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      }), { threshold: .08 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [id]);

  /* Ville introuvable */
  if (!city) {
    return (
      <>
        <Navbar/>
        <main className="city-page">
          <div className="city-notfound">
            <div className="city-notfound-title">Ville introuvable</div>
            <p className="city-notfound-text">
              Cette ville n'est pas encore répertoriée. Découvrez Libreville ou Port-Gentil.
            </p>
            <button className="btn-gold" onClick={() => navigate('/city/libreville')}>
              Voir Libreville
            </button>
          </div>
        </main>
        <Footer/>
      </>
    );
  }

  return (
    <>
      <Navbar/>
      <main className="city-page">

        {/* ── HERO ── */}
        {city.images?.length > 0
          ? <CityHeroWithImages city={city}/>
          : <CityHeroFallback city={city}/>
        }

        {/* ── NAVIGATION VILLES ── */}
        <div className="city-switcher">
          <div className="container">
            <div className="city-switcher-inner">
              {CITY_LINKS.map(c => (
                <Link key={c.id}
                  to={`/city/${c.id}`}
                  className={`city-switch-btn${id===c.id?' active':''}`}>
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ── INTRO + STATS ── */}
        <section style={{ background:'var(--ink)', padding:'0 0 3px' }}>
          <div className="container">
            <div className="city-intro">
              <motion.div
                className="city-intro-text"
                initial={{ opacity:0, x:-24 }}
                whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true, amount:.2 }}
                transition={{ duration:.85, ease:[.22,.6,.36,1] }}
              >
                <p className="city-intro-lead">{city.lead}</p>
                <p className="city-intro-body">{city.body}</p>
              </motion.div>
              <motion.div
                className="city-stats-panel"
                initial={{ opacity:0, x:24 }}
                whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true, amount:.2 }}
                transition={{ duration:.85, delay:.15, ease:[.22,.6,.36,1] }}
              >
                {city.stats.map((s,i) => (
                  <div key={i} className="city-stat">
                    <div className="city-stat-val">{s.val}</div>
                    <div className="city-stat-lbl">{s.lbl}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── GALERIE PHOTOS (villes avec images) ── */}
        {city.images?.length >= 3 && (
          <section className="city-gallery">
            <div className="city-gallery-grid">
              {city.images.map((img, i) => (
                <motion.div
                  key={i}
                  className="city-gallery-item"
                  initial={{ opacity:0, scale:.97 }}
                  whileInView={{ opacity:1, scale:1 }}
                  viewport={{ once:true, amount:.15 }}
                  transition={{ duration:.85, delay:i*.12, ease:[.22,.6,.36,1] }}
                >
                  <img src={img} alt={city.captions?.[i] || city.name}/>
                  <div className="city-gallery-item-overlay"/>
                  <div className="city-gallery-caption">
                    {city.captions?.[i] || city.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── POINTS D'INTÉRÊT ── */}
        <section className="city-poi">
          <div className="container">
            <p className="s-label reveal">À voir & à faire</p>
            <h2 className="s-title reveal reveal-d1">
              Incontournables de {city.name}
            </h2>
            <div className="city-poi-grid">
              {city.poi.map((p, i) => (
                <motion.div
                  key={i}
                  className="city-poi-card"
                  initial={{ opacity:0, y:24 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true, amount:.15 }}
                  transition={{ duration:.7, delay:i*.08, ease:[.22,.6,.36,1] }}
                >
                  <span className="city-poi-icon"><Icon name={p.icon}/></span>
                  <div className="city-poi-name">{p.name}</div>
                  <p className="city-poi-text">{p.text}</p>
                  <span className="city-poi-tag">{p.tag}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INFOS PRATIQUES ── */}
        <section className="city-practical">
          <div className="container">
            <p className="s-label reveal">Voyage</p>
            <h2 className="s-title reveal reveal-d1">
              Infos pratiques — {city.name}
            </h2>
            <div className="city-practical-grid">
              {city.practical.map((p, i) => (
                <motion.div
                  key={i}
                  className="city-practical-card"
                  initial={{ opacity:0, y:20 }}
                  whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true, amount:.15 }}
                  transition={{ duration:.7, delay:i*.07, ease:[.22,.6,.36,1] }}
                >
                  <div className="city-practical-icon"><Icon name={p.icon}/></div>
                  <div>
                    <div className="city-practical-title">{p.title}</div>
                    <p className="city-practical-text">{p.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{
          padding:'clamp(80px,10vh,140px) 0',
          background:'#060d08', textAlign:'center',
        }}>
          <div className="container">
            <p className="s-label gold reveal">Prêt à partir ?</p>
            <h2 className="s-title reveal" style={{ maxWidth:540, margin:'0 auto' }}>
              Préparez votre séjour à {city.name}
            </h2>
            <div className="divider gold reveal" style={{ margin:'28px auto' }}/>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}
                 className="reveal">
              <button className="btn-gold" onClick={() => navigate('/travel')}>
                Préparer mon voyage
              </button>
              <button className="btn-ghost" onClick={() => navigate('/parks')}>
                Parcs à proximité
              </button>
              <button className="btn-primary" onClick={() => navigate('/travel')}>
                Infos santé & Visa →
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}