import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import '../styles/global.css';
import './Education.css';

/* ── Images masques ── */
import masquePunu1  from '../assets/images/education/Masque_punu1.webp';
import masquePunu2  from '../assets/images/education/Okuyi_mask_Punu_2.webp';
import masqueFang1  from '../assets/images/education/masque_fang1.webp';
import masqueFang2  from '../assets/images/education/masque_fang2.webp';

/* ── Images sections ── */
import forestImg    from '../assets/images/education/gabon_forest.webp';
import histoireImg  from '../assets/images/education/gabon_histoire.webp';
import geoImg       from '../assets/images/education/gabon_geo.webp';
import cultureImg   from '../assets/images/education/gabon_culture.webp';
import villageImg   from '../assets/images/education/gabon_village.webp';

/* ═══════════════════════════════════════════════════
   DONNÉES
═══════════════════════════════════════════════════ */

const STATS = [
  { val:'267 667', unit:'km²', lbl:'Superficie totale', sub:'Taille de la Nouvelle-Zélande' },
  { val:'2,4', unit:'M', lbl:'Habitants', sub:'Densité : 9 hab/km²' },
  { val:'85', unit:'%', lbl:'Couverture forestière', sub:'Forêt équatoriale intacte' },
  { val:'1960', unit:'', lbl:'Indépendance', sub:'17 août 1960' },
  { val:'13', unit:'', lbl:'Parcs nationaux', sub:'11% du territoire protégé' },
  { val:'40', unit:'+', lbl:'Ethnies', sub:'Diversité culturelle exceptionnelle' },
  { val:'1 200', unit:'km', lbl:"Fleuve Ogooué", sub:'Fleuve principal du pays' },
  { val:'855', unit:'km', lbl:'Côtes atlantiques', sub:'Littoral préservé' },
];

const TIMELINE = [
  {
    year: 'Préhistoire',
    title: 'Les premiers habitants',
    text: "Les Pygmées Baka sont les premiers habitants du Gabon, présents depuis au moins 60 000 ans. Chasseurs-cueilleurs, ils développent une connaissance encyclopédique de la forêt équatoriale, de ses plantes médicinales et de ses animaux.",
    side: 'left',
  },
  {
    year: 'VIIe–XVe s.',
    title: 'Migrations Bantu',
    text: "Des vagues successives de peuples Bantu migrent depuis le nord du continent vers le bassin du Congo. Les peuples Fang, Punu, Myènè et Nzebi s'installent progressivement, apportant l'agriculture, la métallurgie et de nouvelles structures sociales.",
    side: 'right',
  },
  {
    year: '1472',
    title: 'Arrivée des Portugais',
    text: "Les navigateurs portugais sont les premiers Européens à atteindre les côtes gabonaises. Ils nomment l'estuaire 'Gabão' (manteau à capuche) en référence à la forme de l'embouchure. Le commerce s'établit, notamment avec les peuples Mpongwè maîtres des échanges côtiers.",
    side: 'left',
  },
  {
    year: '1839–1862',
    title: 'Protectorat français',
    text: "La France signe des traités avec les chefs Mpongwè et établit un protectorat. En 1849, des esclaves libérés fondent Libreville. L'explorateur Savorgnan de Brazza remonte l'Ogooué et ouvre l'intérieur du continent aux Européens.",
    side: 'right',
  },
  {
    year: '1910',
    title: "Afrique Équatoriale Française",
    text: "Le Gabon est intégré à l'Afrique Équatoriale Française (AEF). Le pays connaît une exploitation intensive de ses ressources : bois d'okoumé, caoutchouc, ivoire. Albert Schweitzer fonde son hôpital légendaire à Lambaréné en 1913.",
    side: 'left',
  },
  {
    year: '17 août 1960',
    title: 'Indépendance',
    text: "Le Gabon accède à l'indépendance. Léon Mba devient le premier président. Le pays rejoint l'ONU et l'Union Africaine. La découverte de pétrole en 1956 transforme rapidement l'économie nationale.",
    side: 'right',
  },
  {
    year: '1967–2009',
    title: 'Présidence Omar Bongo',
    text: "Omar Bongo Ondimba dirige le Gabon pendant 42 ans — l'une des plus longues présidences d'Afrique. Il développe les infrastructures, maintient la stabilité politique et pose les bases de la politique environnementale gabonaise.",
    side: 'left',
  },
  {
    year: 'Août 2002',
    title: 'Création des 13 parcs nationaux',
    text: "Décision historique : Omar Bongo signe un décret créant 13 parcs nationaux couvrant 11% du territoire. Le Gabon devient l'un des pays les plus protecteurs de leur environnement au monde. Ce geste est salué par la communauté internationale.",
    side: 'right',
  },
  {
    year: '2023',
    title: 'Transition politique',
    text: "En août 2023, un coup d'état militaire met fin à la présidence d'Ali Bongo. Le général Brice Nguema prend la tête du pays et promet une transition vers une démocratie renforcée. Le Gabon entame une nouvelle page de son histoire tout en préservant ses atouts naturels.",
    side: 'left',
  },
];

const GEO_CARDS = [
  {
    icon: 'waves',
    title: "Océan Atlantique",
    text: "855 km de côtes atlantiques bordent l'ouest du Gabon. Entre plages de sable blanc, mangroves et estuaires, ce littoral est l'un des moins perturbés d'Afrique de l'Ouest. Les eaux chaudes (26-29°C) accueillent baleines, dauphins et tortues.",
    stat: '855 km de côtes',
  },
  {
    icon: 'leaf',
    title: "Forêt équatoriale",
    text: "85% du territoire est couvert par une forêt équatoriale dense, âgée de plusieurs millions d'années. Le Gabon se situe sur l'équateur, bénéficiant d'un climat chaud et humide toute l'année avec 1 500 à 3 000 mm de pluie annuelle.",
    stat: '85% de couverture forestière',
  },
  {
    icon: 'mountain',
    title: "Relief & Montagnes",
    text: "Le relief gabonais est dominé par le Massif du Chaillu et les Monts de Cristal au nord-ouest. Le point culminant est le Mont Iboundji (1 575 m) dans le Massif du Chaillu. Les plateaux de l'est (Batéké) s'élèvent à 700-800 m.",
    stat: '1 575 m — Mont Iboundji',
  },
  {
    icon: 'droplets',
    title: "L'Ogooué — Fleuve Royal",
    text: "Long de 1 200 km, l'Ogooué est le fleuve principal du Gabon et l'un des plus grands d'Afrique centrale. Il traverse 7 des 9 provinces et constitue la principale voie de communication historique. Son delta forme un écosystème de mangroves unique.",
    stat: '1 200 km de long',
  },
  {
    icon: 'sun',
    title: "Climat équatorial",
    text: "Le Gabon a un climat équatorial chaud et humide : température moyenne 25-28°C, humidité 80-90%. Deux saisons des pluies (mars-mai et octobre-décembre) alternent avec deux saisons sèches. L'équateur traverse le pays à hauteur de Lambaréné.",
    stat: '25-28°C toute l\'année',
  },
  {
    icon: 'sprout',
    title: "Biodiversité record",
    text: "Le Gabon abrite 80% de la faune forestière d'Afrique centrale : 35 000 gorilles, 60 000 éléphants, 640 espèces d'oiseaux, 1 000 espèces de papillons et plus de 8 000 espèces végétales. Un laboratoire naturel unique sur Terre.",
    stat: '80% de la faune d\'Afrique centrale',
  },
];

const PEOPLES = [
  {
    icon: 'landmark',
    name: 'Peuple Fang',
    zone: 'Nord · Woleu-Ntem · Estuaire',
    text: "Le peuple Fang est le plus nombreux du Gabon (~30% de la population). Guerriers et artistes, ils sont réputés pour leurs sculptures en bois — notamment les célèbres têtes de reliquaire byeri — et leur maîtrise de la harpe à 8 cordes ngombi. Le rite initiatique Bwiti, inscrit à l'UNESCO, trouve ses origines chez les Fang.",
    tags: ['Sculpture byeri', 'Harpe ngombi', 'Rite Bwiti', 'Agriculture'],
  },
  {
    icon: 'drama',
    name: 'Peuple Punu',
    zone: 'Sud · Ngounié · Nyanga',
    text: "Les Punu sont célèbres dans le monde entier pour leurs masques Okuyi à visage blanc, symboles de l'esprit des ancêtres. Ces masques, portés lors de cérémonies funéraires par des danseurs sur des échasses, représentent une femme idéalisée. Ils sont exposés dans les plus grands musées du monde.",
    tags: ['Masques Okuyi', 'Danse sur échasses', 'Cérémonies funéraires'],
  },
  {
    icon: 'boat',
    name: 'Peuple Myènè',
    zone: 'Côte · Estuaire · Ogooué-Maritime',
    text: "Maîtres des eaux et navigateurs exceptionnels, les Myènè (dont les Mpongwè) ont été les premiers intermédiaires commerciaux entre l'intérieur du Gabon et les Européens. Libreville est fondée sur leurs terres ancestrales. Leur culture maritime et leur sens du commerce sont légendaires.",
    tags: ['Navigation', 'Commerce', 'Diplomatie', 'Culture maritime'],
  },
  {
    icon: 'leaf',
    name: 'Peuples Pygmées Baka',
    zone: 'Forêts profondes · Woleu-Ntem · Ogooué-Ivindo',
    text: "Les Baka sont les habitants originels de la forêt gabonaise, présents depuis 60 000 ans. Chasseurs-cueilleurs nomades, ils possèdent une connaissance encyclopédique des plantes médicinales, des animaux et des cycles forestiers. Leur musique polyphonique (chant yodlé aka) est classée au patrimoine immatériel de l'UNESCO.",
    tags: ['Médecine traditionnelle', 'Chant aka UNESCO', 'Chasse traditionnelle'],
  },
  {
    icon: 'sparkles',
    name: 'Peuple Mitsogo',
    zone: 'Centre · Ngounié',
    text: "Les Mitsogo sont les gardiens du Bwiti dans sa forme la plus pure — une philosophie initiatique millénaire qui utilise l'iboga (plante hallucinogène sacrée) pour communiquer avec les ancêtres. Le Bwiti mitsogo, décrit comme 'la religion de la forêt', est pratiqué lors de cérémonies nocturnes intenses.",
    tags: ['Bwiti originel', 'Iboga sacré', 'Rites initiatiques'],
  },
  {
    icon: 'hammer',
    name: 'Peuple Nzebi',
    zone: 'Centre-Est · Ogooué-Lolo · Haut-Ogooué',
    text: "Les Nzebi sont réputés pour leur excellence dans la forge et le travail du métal — une tradition millénaire qui leur valut un rôle central dans les échanges commerciaux de la région. Leurs forgerons étaient considérés comme des personnages sacrés, intermédiaires entre le monde des vivants et celui des esprits.",
    tags: ['Forge traditionnelle', 'Commerce', 'Métallurgie sacrée'],
  },
];

const MASKS = [
  {
    img: masquePunu1,
    name: 'Masque Okuyi Punu',
    people: 'Peuple Punu · Ngounié',
    desc: "Le masque Okuyi est l'un des plus reconnaissables d'Afrique. Son visage blanc comme la craie représente un esprit féminin idéalisé — la kaolin symbolisant la pureté et le monde des ancêtres. Porté lors des danses funéraires par des hommes sur des échasses de 2 mètres, il incarne le passage entre les vivants et les morts.",
    detail: "La coiffure en chignon, les yeux mi-clos et le nez fin sont des caractéristiques distinctives. Chaque masque est unique et peut valoir plusieurs milliers d'euros sur le marché de l'art africain."
  },
  {
    img: masquePunu2,
    name: 'Masque Okuyi — variante',
    people: 'Peuple Punu · Nyanga',
    desc: "Cette variante du masque Okuyi présente des scarifications sur les tempes — marques d'identité tribale. La polychromie subtile (blanc, ocre, noir) est obtenue avec des pigments naturels : kaolin blanc, terre rouge et charbon de bois.",
    detail: "Ces masques étaient utilisés lors du Mwiri, société secrète masculine qui régulait la vie sociale et spirituelle de la communauté Punu."
  },
  {
    img: masqueFang1,
    name: 'Masque Ngil Fang',
    people: 'Peuple Fang · Nord Gabon',
    desc: "Le masque Ngil des Fang, long et étroit au visage blanc, était utilisé par la société secrète Ngil — une société de justice qui traquait les sorciers. Son apparition nocturne lors des cérémonies inspirait une crainte profonde. Ces masques sont parmi les plus rares et les plus précieux d'Afrique.",
    detail: "Moins de 30 masques Ngil authentiques sont répertoriés dans le monde. L'un d'eux a été vendu 5,9 millions d'euros chez Christie's à Paris en 2006."
  },
  {
    img: masqueFang2,
    name: 'Masque Byeri Fang',
    people: 'Peuple Fang · Woleu-Ntem',
    desc: "Le masque Byeri (ou tête reliquaire) est fixé sur une boîte contenant les crânes des ancêtres. Gardien des reliques familiales, il était consulté avant toute décision importante — guerre, chasse, mariage. Son style géométrique et synthétique a profondément inspiré les artistes cubistes européens, notamment Picasso.",
    detail: "C'est en voyant des masques Fang au Trocadéro en 1907 que Picasso aurait eu l'illumination qui l'a conduit à peindre Les Demoiselles d'Avignon, fondement du cubisme."
  },
];

const ECONOMY = [
  {
    icon: 'fuel',
    title: 'Pétrole',
    text: "Découvert en 1956 au large de Port-Gentil, le pétrole représente encore 50% des recettes d'exportation du Gabon. Les réserves s'épuisent progressivement et le pays diversifie son économie vers le tourisme vert et l'industrie du bois certifié.",
    num: '50% des exports',
  },
  {
    icon: 'pickaxe',
    title: 'Manganèse',
    text: "Le Gabon est le 1er producteur mondial de manganèse de haute qualité. Les mines de Moanda (Haut-Ogooué) exploitent depuis 1962 l'un des plus grands gisements mondiaux. Ce métal est indispensable à la fabrication de l'acier inoxydable.",
    num: 'N°1 mondial',
  },
  {
    icon: 'tree',
    title: 'Bois & Forêt',
    text: "L'okoumé, bois léger et résistant endémique au Gabon, est exporté massivement. Depuis 2010, le Gabon interdit l'exportation de grumes brutes, favorisant la transformation locale. Le pays vise une gestion durable certifiée FSC de ses forêts.",
    num: '230 000 km² de forêts',
  },
  {
    icon: 'leaf',
    title: 'Tourisme vert',
    text: "L'écotourisme est le secteur d'avenir du Gabon. Les 13 parcs nationaux, la faune exceptionnelle et les plages préservées attirent des voyageurs du monde entier. Le gouvernement investit massivement dans les lodges écotouristiques certifiés.",
    num: 'Secteur en forte croissance',
  },
  {
    icon: 'sun',
    title: 'Énergie',
    text: "Le Gabon développe son potentiel hydroélectrique avec le complexe de Poubara sur l'Ogooué. L'objectif est de couvrir 80% des besoins en électricité par des énergies renouvelables d'ici 2030, réduisant la dépendance aux centrales thermiques au fioul.",
    num: '80% ENR visés en 2030',
  },
  {
    icon: 'graduation',
    title: 'Éducation & Jeunesse',
    text: "Avec un taux d'alphabétisation de 84%, le Gabon est l'un des pays les plus instruits d'Afrique subsaharienne. L'Université Omar Bongo de Libreville accueille 20 000 étudiants. Le pays investit dans la formation aux métiers de l'environnement et du tourisme.",
    num: '84% d\'alphabétisation',
  },
];

const FACTS = [
  {
    num: '01',
    title: 'Gabon = manteau en portugais',
    text: "Le nom 'Gabon' vient du portugais 'gabão' (manteau à capuche), en référence à la forme de l'estuaire du fleuve Gabon que les navigateurs portugais aperçurent en 1472.",
  },
  {
    num: '02',
    title: "L'Ogooué réacteur nucléaire naturel",
    text: "En 1972, des scientifiques découvrent qu'un réacteur nucléaire de fission s'est activé naturellement il y a 2 milliards d'années dans la mine d'uranium d'Oklo (Haut-Ogooué). C'est le seul réacteur nucléaire naturel connu sur Terre.",
  },
  {
    num: '03',
    title: 'Picasso et les masques Fang',
    text: "En voyant des masques Fang du Gabon au musée du Trocadéro à Paris en 1907, Picasso reçoit l'illumination qui l'amène à créer 'Les Demoiselles d'Avignon', tableau fondateur du cubisme. L'art gabonais a donc changé l'histoire de l'art occidental.",
  },
  {
    num: '04',
    title: 'La grenouille Goliath',
    text: "La grenouille Goliath, la plus grande grenouille du monde (32 cm, 3 kg), vit uniquement dans les rivières des Monts de Cristal au Gabon. Elle peut sauter à 3 mètres de hauteur et construit des nids en déplaçant des rochers.",
  },
  {
    num: '05',
    title: '11% du territoire protégé',
    text: "En créant 13 parcs nationaux en une seule journée en 2002, le Gabon a placé 11% de son territoire sous protection stricte — un record mondial pour un pays en développement, supérieur à la moyenne mondiale de 5%.",
  },
  {
    num: '06',
    title: 'Libreville fondée par des esclaves libres',
    text: "En 1849, la marine française libère 52 esclaves à bord d'un navire négrier et les installe sur la côte gabonaise. Ils fondent une ville qu'ils nomment 'Libreville' — ville des hommes libres — en référence à leur liberté retrouvée.",
  },
];

/* ═══════════════════════════════════════════════════
   COMPOSANTS
═══════════════════════════════════════════════════ */

/* Compteur animé */
function Counter({ val, unit }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const num = parseFloat(val.replace(/[^0-9.]/g, ''));
      if (isNaN(num)) { setDisplay(val); io.disconnect(); return; }
      let start = 0;
      const steps = 60;
      const step = num / steps;
      const t = setInterval(() => {
        start += step;
        if (start >= num) {
          setDisplay(val);
          clearInterval(t);
        } else {
          const suffix = val.replace(/[0-9., ]/g, '');
          setDisplay(Number(start.toFixed(0)).toLocaleString('fr') + suffix);
        }
      }, 22);
      io.disconnect();
    }, { threshold: .5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [val]);

  return (
    <div className="edu-stat-val" ref={ref}>
      {display}
      {unit && <span>{unit}</span>}
    </div>
  );
}

/* Modal masque */
function MaskModal({ mask, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="edu-modal" onClick={onClose}>
      <div className="edu-modal-inner" onClick={e => e.stopPropagation()}>
        <img src={mask.img} alt={mask.name} className="edu-modal-img"/>
        <div className="edu-modal-info">
          <div>
            <div className="edu-modal-label">{mask.people}</div>
            <div className="edu-modal-name">{mask.name}</div>
            <p className="edu-modal-text">{mask.desc}</p>
            <p className="edu-modal-text" style={{ marginTop:14, color:'rgba(212,175,55,.65)' }}>
              <Icon name="lightbulb" className="icon-inline"/>{mask.detail}
            </p>
          </div>
          <button className="edu-modal-close" onClick={onClose}>
            Fermer ×
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════ */
export default function Education() {
  const navigate = useNavigate();
  const [activeMask, setActiveMask] = useState(null);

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
  }, []);

  return (
    <>
      <Navbar/>
      {activeMask !== null && (
        <MaskModal mask={MASKS[activeMask]} onClose={() => setActiveMask(null)}/>
      )}
      <main className="edu-page">

        {/* ── HERO ── */}
        <section className="edu-hero">
          {/* Image forêt en fond */}
          <div style={{
            position:'absolute', inset:0, zIndex:0,
            backgroundImage:`url(${forestImg})`,
            backgroundSize:'cover',
            backgroundPosition:'center',
            animation:'eduBgZoom 20s ease-in-out infinite alternate',
          }}/>
          <style>{`@keyframes eduBgZoom{from{transform:scale(1)}to{transform:scale(1.05)}}`}</style>
          <div className="edu-hero-bg"/>
          <div className="container edu-hero-content">
            <p className="s-label">Éducation & Découverte</p>
            <h1 className="s-title">
              Comprendre le Gabon
              <em style={{
                fontFamily:'var(--font-body)', fontStyle:'italic',
                fontSize:'.65em', color:'var(--fog)', display:'block',
                lineHeight:1.2, marginTop:8,
              }}>
                Histoire · Géographie · Cultures · Économie
              </em>
            </h1>
            <p className="s-sub" style={{ maxWidth:560, marginTop:20 }}>
              Tout ce que vous devez savoir sur la République du Gabon —
              de ses origines préhistoriques à sa position de champion
              mondial de la conservation environnementale.
            </p>
            <div className="edu-hero-tags">
              {['Histoire','Géographie','Peuples & Cultures','Masques','Économie','Faits insolites'].map(t => (
                <button key={t} className="edu-hero-tag"
                  onClick={() => {
                    const id = t.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-').replace(/è/g,'e');
                    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
                  }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── CHIFFRES CLÉS ── */}
        <section className="edu-stats">
          <div className="container">
            <p className="s-label reveal">Chiffres clés</p>
            <h2 className="s-title reveal reveal-d1">Le Gabon en chiffres</h2>
          </div>
          <div className="edu-stats-grid" style={{ marginTop:40 }}>
            {STATS.map((s,i) => (
              <div key={i} className="edu-stat-card reveal" style={{ transitionDelay:`${i*.07}s` }}>
                <Counter val={s.val} unit={s.unit}/>
                <div className="edu-stat-lbl">{s.lbl}</div>
                <div className="edu-stat-sub">{s.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TIMELINE HISTOIRE ── */}
        <section className="edu-history" id="histoire">
          {/* Image histoire en bandeau intro */}
          <div style={{
            width:'100%', height:'320px', overflow:'hidden',
            position:'relative', marginBottom:0,
          }}>
            <img src={histoireImg} alt="Histoire du Gabon" style={{
              width:'100%', height:'100%', objectFit:'cover',
              objectPosition:'center',
              filter:'brightness(.5)',
            }}/>
            <div style={{
              position:'absolute', inset:0,
              background:'linear-gradient(to bottom, transparent 30%, var(--ink) 100%)',
            }}/>
            <div style={{
              position:'absolute', bottom:32, left:'50%',
              transform:'translateX(-50%)',
              textAlign:'center',
            }}>
              <p className="s-label" style={{color:'var(--lagoon)'}}>Depuis 60 000 ans</p>
              <h2 className="s-title" style={{color:'var(--white)'}}>Histoire du Gabon</h2>
            </div>
          </div>
          <div className="container" style={{paddingTop:'clamp(40px,5vh,64px)'}}>
            <p className="s-sub reveal" style={{maxWidth:600}}>
              Des Pygmées Baka aux explorateurs portugais, de la colonisation
              à l'indépendance — retrace les grandes étapes qui ont façonné le Gabon d'aujourd'hui.
            </p>
            <div className="edu-timeline">
              {TIMELINE.map((item, i) => (
                <div key={i} className="edu-tl-item reveal" style={{ transitionDelay:`${i*.08}s` }}>
                  <div className="edu-tl-left">
                    {i % 2 === 0 && (
                      <>
                        <div className="edu-tl-year">{item.year}</div>
                        <div className="edu-tl-title">{item.title}</div>
                        <p className="edu-tl-text">{item.text}</p>
                      </>
                    )}
                  </div>
                  <div className="edu-tl-center">
                    <div className="edu-tl-dot"/>
                  </div>
                  <div className="edu-tl-right">
                    {i % 2 !== 0 && (
                      <>
                        <div className="edu-tl-year">{item.year}</div>
                        <div className="edu-tl-title">{item.title}</div>
                        <p className="edu-tl-text">{item.text}</p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="edu-geo" id="geographie">
          <div className="container">
            <p className="s-label reveal">Territoire</p>
            <h2 className="s-title reveal reveal-d1">Géographie du Gabon</h2>
            <div style={{
              display:'grid', gridTemplateColumns:'1fr 1fr',
              gap:'clamp(32px,5vw,80px)', alignItems:'center',
              margin:'40px 0 48px',
            }} className="reveal">
              <div style={{ position:'relative', overflow:'hidden', height:340, cursor:'default' }}>
                <img src={geoImg} alt="Géographie du Gabon" style={{
                  width:'100%', height:'100%', objectFit:'cover', display:'block',
                  transition:'transform .7s cubic-bezier(.22,.6,.36,1)',
                }}
                  onMouseEnter={e=>e.currentTarget.style.transform='scale(1.05)'}
                  onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}
                />
                <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(6,13,8,.25) 0%,transparent 60%)'}}/>
              </div>
              <div>
                <p className="s-sub" style={{marginTop:0,color:'rgba(250,250,250,.62)'}}>
                  Situé à cheval sur l'équateur en Afrique centrale, le Gabon
                  est une mosaïque de paysages : forêts équatoriales denses,
                  savanes herbeuses, côtes atlantiques préservées et massifs
                  montagneux culminant à 1 575 m au Mont Iboundji.
                </p>
              </div>
            </div>
            <div className="edu-geo-grid">
              {GEO_CARDS.map((c,i) => (
                <div key={i} className={`edu-geo-card reveal reveal-d${(i%3)+1}`}>
                  <span className="edu-geo-icon"><Icon name={c.icon}/></span>
                  <div className="edu-geo-title">{c.title}</div>
                  <p className="edu-geo-text">{c.text}</p>
                  <span className="edu-geo-stat">{c.stat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PEUPLES & CULTURES ── */}
        <section className="edu-cultures" id="peuples-cultures">
          {/* Bandeau image culture */}
          <div style={{
            position:'relative', height:280, overflow:'hidden',
          }}>
            <img src={cultureImg} alt="Cultures du Gabon" style={{
              width:'100%', height:'100%', objectFit:'cover',
              objectPosition:'center 30%',
              filter:'brightness(.45)',
            }}/>
            <div style={{
              position:'absolute', inset:0,
              background:'linear-gradient(to bottom, transparent 20%, var(--ink) 100%)',
            }}/>
            <div style={{
              position:'absolute', bottom:28, left:0, right:0,
              textAlign:'center',
            }}>
              <p className="s-label" style={{color:'var(--lagoon)', marginBottom:8}}>Diversité humaine</p>
              <h2 className="s-title" style={{color:'var(--white)'}}>Peuples & Cultures</h2>
            </div>
          </div>
          <div className="container">
            <p className="s-sub reveal" style={{marginTop:32, maxWidth:600}}>
              Plus de 40 ethnies cohabitent au Gabon, chacune avec sa langue,
              ses rites, son art et sa vision du monde. Une richesse humaine
              aussi précieuse que la biodiversité de ses forêts.
            </p>
            <div className="edu-cultures-grid">
              {PEOPLES.map((p,i) => (
                <div key={i} className={`edu-culture-card reveal reveal-d${(i%2)+1}`}>
                  <div className="edu-culture-icon-wrap"><Icon name={p.icon}/></div>
                  <div>
                    <div className="edu-culture-name">{p.name}</div>
                    <div className="edu-culture-zone">{p.zone}</div>
                    <p className="edu-culture-text">{p.text}</p>
                    <div className="edu-culture-tags">
                      {p.tags.map(t => (
                        <span key={t} className="edu-culture-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MASQUES (cliquables) ── */}
        <section className="edu-masks" id="masques">
          <div className="container">
            <p className="s-label reveal">Art traditionnel</p>
            <h2 className="s-title reveal reveal-d1">Les masques sacrés</h2>
            <p className="s-sub reveal reveal-d2">
              Les masques gabonais sont parmi les plus précieux au monde.
              Cliquez sur chaque masque pour en découvrir l'histoire,
              la symbolique et les rites associés.
            </p>
          </div>
          <div className="edu-masks-grid" style={{ marginTop:40 }}>
            {MASKS.map((mask,i) => (
              <div
                key={i}
                className="edu-mask-card reveal"
                style={{ transitionDelay:`${i*.1}s` }}
                onClick={() => setActiveMask(i)}
              >
                <img src={mask.img} alt={mask.name}/>
                <div className="edu-mask-overlay"/>
                <div className="edu-mask-zoom"><Icon name="search"/></div>
                <div className="edu-mask-info">
                  <div className="edu-mask-name">{mask.name}</div>
                  <div className="edu-mask-people">{mask.people}</div>
                  <p className="edu-mask-desc">{mask.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── ÉCONOMIE ── */}
        <section className="edu-economy" id="economie">
          <div className="container">
            <p className="s-label reveal">Ressources & Développement</p>
            <h2 className="s-title reveal reveal-d1">Économie du Gabon</h2>
            <div style={{
              display:'grid', gridTemplateColumns:'1.2fr 1fr',
              gap:'clamp(32px,5vw,80px)', alignItems:'center',
              margin:'40px 0 48px',
            }} className="reveal">
              <p className="s-sub" style={{marginTop:0, color:'rgba(250,250,250,.62)'}}>
                Entre pétrole, manganèse et tourisme vert, le Gabon est
                en pleine mutation vers un modèle de développement durable
                qui préserve ses richesses naturelles exceptionnelles.
                Le pays mise sur l'écotourisme comme pilier d'un avenir
                post-pétrolier.
              </p>
              <div style={{ position:'relative', overflow:'hidden', height:280, cursor:'default' }}>
                <img src={villageImg} alt="Village gabonais" style={{
                  width:'100%', height:'100%', objectFit:'cover', display:'block',
                  transition:'transform .7s cubic-bezier(.22,.6,.36,1)',
                }}
                  onMouseEnter={e=>e.currentTarget.style.transform='scale(1.05)'}
                  onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}
                />
                <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(6,13,8,.2) 0%,transparent 60%)'}}/>
              </div>
            </div>
            <div className="edu-economy-grid">
              {ECONOMY.map((e,i) => (
                <div key={i} className={`edu-eco-card reveal reveal-d${(i%3)+1}`}>
                  <span className="edu-eco-icon"><Icon name={e.icon}/></span>
                  <div className="edu-eco-title">{e.title}</div>
                  <p className="edu-eco-text">{e.text}</p>
                  <span className="edu-eco-num">{e.num}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAITS INSOLITES ── */}
        <section className="edu-facts" id="faits-insolites">
          <div className="container">
            <p className="s-label reveal">Le saviez-vous ?</p>
            <h2 className="s-title reveal reveal-d1">6 faits surprenants sur le Gabon</h2>
            <div className="edu-facts-grid" style={{ marginTop:48 }}>
              {FACTS.map((f,i) => (
                <div key={i} className={`edu-fact-card reveal reveal-d${(i%3)+1}`}>
                  <div className="edu-fact-num">{f.num}</div>
                  <div className="edu-fact-title">{f.title}</div>
                  <p className="edu-fact-text">{f.text}</p>
                </div>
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
            <p className="s-label gold reveal">Aller plus loin</p>
            <h2 className="s-title reveal" style={{ maxWidth:560, margin:'0 auto' }}>
              Prêt à vivre le Gabon ?
            </h2>
            <div className="divider gold reveal" style={{ margin:'28px auto' }}/>
            <p className="s-sub reveal" style={{ margin:'0 auto 40px', textAlign:'center' }}>
              Maintenant que vous connaissez le Gabon, explorez ses parcs,
              sa faune et planifiez votre voyage.
            </p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}
                 className="reveal">
              <button className="btn-gold" onClick={() => navigate('/wildlife')}>
                Découvrir la faune
              </button>
              <button className="btn-ghost" onClick={() => navigate('/parks')}>
                Explorer les parcs
              </button>
              <button className="btn-primary" onClick={() => navigate('/travel')}>
                Infos voyage & Santé →
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}