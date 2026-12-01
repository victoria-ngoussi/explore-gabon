import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import '../styles/global.css';
import './Travel.css';

/* ── Images ── */
import airportImg  from '../assets/images/travel/gabon_airport.webp';
import passportImg from '../assets/images/travel/travel_passport.webp';
import healthImg   from '../assets/images/travel/tropical_health.webp';
import vaccineImg  from '../assets/images/travel/vaccine.webp';

/* ═══════════════════════════════════════════════════
   DONNÉES
═══════════════════════════════════════════════════ */

const VACCINES = [
  {
    level: 'obligatoire',
    name: 'Fièvre jaune',
    desc: "Vaccination OBLIGATOIRE pour entrer au Gabon. Le certificat international de vaccination (carnet jaune) vous sera demandé à l'arrivée à l'aéroport de Libreville. Sans ce document, l'entrée sur le territoire peut vous être refusée.",
    timing: 'Au moins 10 jours avant le départ · Valable à vie',
  },
  {
    level: 'recommande',
    name: 'Hépatite A',
    desc: "Fortement recommandée. L'hépatite A se transmet par l'eau et les aliments contaminés. Le risque est élevé dans les zones rurales et lors de la consommation de nourriture locale non contrôlée.",
    timing: '2 semaines avant · Protection 25 ans après rappel',
  },
  {
    level: 'recommande',
    name: 'Typhoïde',
    desc: "Recommandée, surtout pour les séjours prolongés ou en zone rurale. La typhoïde se transmet par la nourriture et l'eau contaminées. Particulièrement conseillée si vous prévoyez de vivre chez l'habitant.",
    timing: '2 semaines avant le départ · Rappel tous les 3 ans',
  },
  {
    level: 'recommande',
    name: 'Hépatite B',
    desc: "Recommandée pour tous les voyageurs. L'hépatite B se transmet par contact sanguin et rapports sexuels. En cas de blessure ou d'intervention médicale locale, le risque est réel.",
    timing: 'Série de 3 injections sur 6 mois · Protection à vie',
  },
  {
    level: 'recommande',
    name: 'Méningite A+C',
    desc: "Recommandée notamment pour les séjours de longue durée et les contacts avec les populations locales. La méningite à méningocoques peut sévir en zone équatoriale africaine.",
    timing: '2 semaines avant le départ · Rappel tous les 3-5 ans',
  },
  {
    level: 'recommande',
    name: 'Rage',
    desc: "Recommandée pour les séjours aventure en forêt, les treks et tout contact avec la faune sauvage. En cas de morsure par un animal suspect, un traitement post-exposition reste indispensable.",
    timing: 'Série de 3 injections avant le départ',
  },
  {
    level: 'recommande',
    name: 'DTP (rappel)',
    desc: "Vérifiez que votre vaccination Diphtérie-Tétanos-Polio est à jour. Un rappel est recommandé si le dernier date de plus de 10 ans. Indispensable avant tout voyage international.",
    timing: 'Rappel si > 10 ans · À vérifier impérativement',
  },
  {
    level: 'optionnel',
    name: 'Choléra',
    desc: "Rarement nécessaire mais peut être recommandé pour les humanitaires et professionnels de santé. Le risque pour les touristes classiques est faible si les règles d'hygiène alimentaire sont respectées.",
    timing: 'Sur avis médical uniquement',
  },
  {
    level: 'optionnel',
    name: 'Encéphalite japonaise',
    desc: "Non nécessaire pour le Gabon. Mentionné ici uniquement pour information. Consultez toujours votre médecin ou un centre de vaccinations internationales pour un avis personnalisé.",
    timing: 'Non applicable au Gabon',
  },
];

const SEASONS = [
  {
    type: 'dry',
    icon: 'sun',
    name: 'Grande saison sèche',
    months: 'Juin — Septembre',
    text: "La meilleure période pour visiter. Pistes praticables, faune concentrée autour des points d'eau, baleines à bosse à Loango. Températures plus fraîches (22-26°C).",
    temp: '22–26°C',
  },
  {
    type: 'rain',
    icon: 'rain',
    name: 'Grande saison des pluies',
    months: 'Octobre — Décembre',
    text: "Pluies abondantes et fréquentes. Pistes difficiles. Forêt luxuriante. Période idéale pour observer les tortues luth à Mayumba (novembre–mars).",
    temp: '26–30°C',
  },
  {
    type: 'dry',
    icon: 'cloud-sun',
    name: 'Petite saison sèche',
    months: 'Janvier — Février',
    text: "Courte période sèche. Agréable pour visiter. Tortues luth encore présentes à Mayumba. Températures élevées mais humidité moindre.",
    temp: '25–28°C',
  },
  {
    type: 'rain',
    icon: 'storm',
    name: 'Petite saison des pluies',
    months: 'Mars — Mai',
    text: "Pluies modérées alternant avec des éclaircies. Végétation verdoyante. Bonnes conditions pour les gorilles dans les parcs forestiers.",
    temp: '26–30°C',
  },
];

const PRACTICAL = [
  {
    icon: 'plane',
    title: 'Vols & Accès',
    text: "Vols directs depuis Paris-CDG (Air France, 7h), Istanbul (Turkish Airlines), Casablanca (Royal Air Maroc), Addis-Abeba (Ethiopian Airlines). L'aéroport international Léon Mba de Libreville est le principal point d'entrée.",
    highlight: 'Depuis Paris : ~7h de vol',
  },
  {
    icon: 'clipboard',
    title: 'Visa',
    text: "Un visa est obligatoire pour la plupart des nationalités. E-visa disponible sur le portail officiel gabonais (evisa.gouv.ga). Il peut aussi être obtenu à l'arrivée à Libreville. Délai de traitement : 3-5 jours ouvrés.",
    highlight: 'E-visa : evisa.gouv.ga',
  },
  {
    icon: 'banknote',
    title: 'Monnaie & Budget',
    text: "Monnaie : Franc CFA d'Afrique centrale (XAF). 1€ ≈ 655 XAF (taux fixe). Les distributeurs ATM sont disponibles à Libreville et dans les grandes villes. Emportez du cash pour les zones rurales et les parcs.",
    highlight: '1€ = 655 XAF',
  },
  {
    icon: 'phone',
    title: 'Téléphone & Internet',
    text: "Trois opérateurs principaux : Airtel, Moov et Gabon Télécom. Achetez une carte SIM locale à l'aéroport (quelques euros). La 4G est disponible à Libreville. La couverture est faible dans les zones forestières.",
    highlight: 'SIM locale recommandée',
  },
  {
    icon: 'thermometer',
    title: 'Santé sur place',
    text: "Clinique El Rapha et Hôpital de l'Amitié Sino-Gabonaise à Libreville sont les meilleures structures. Emportez une trousse de premiers secours complète. L'eau du robinet n'est pas potable — buvez de l'eau en bouteille.",
    highlight: 'Eau en bouteille obligatoire',
  },
  {
    icon: 'lock',
    title: 'Sécurité',
    text: "Le Gabon est l'un des pays les plus stables d'Afrique centrale. La criminalité touristique est faible. Restez vigilant à Libreville la nuit. Dans les parcs, suivez toujours les instructions des éco-gardes certifiés.",
    highlight: 'Pays stable — risque faible',
  },
  {
    icon: 'spray',
    title: 'Antipaludéen',
    text: "Le paludisme est présent dans tout le Gabon, toute l'année. Une prophylaxie antipaludéenne est FORTEMENT recommandée (Malarone, Doxycycline ou Lariam selon avis médical). À débuter avant le départ et poursuivre après.",
    highlight: 'Commencer avant le départ',
  },
  {
    icon: 'stethoscope',
    title: 'Assurance voyage',
    text: "Une assurance voyage avec rapatriement médical est INDISPENSABLE. Vérifiez qu'elle couvre les activités en forêt, la plongée et les safaris si vous les pratiquez. Conservez les numéros d'urgence sur vous.",
    highlight: 'Rapatriement médical inclus',
  },
  {
    icon: 'leaf',
    title: 'Alimentation',
    text: "Évitez les glaçons, les crudités lavées à l'eau du robinet et la viande de brousse (illégale). Les restaurants de Libreville sont généralement sûrs. En forêt, consommez uniquement des aliments cuits ou des fruits que vous épluchez vous-même.",
    highlight: 'Fruits à éplucher soi-même',
  },
];

const CHECKLIST_GROUPS = [
  {
    icon: 'document',
    title: 'Documents',
    items: [
      'Passeport valide 6 mois après le retour',
      'Visa ou confirmation e-visa',
      'Certificat de vaccination fièvre jaune (carnet jaune)',
      'Assurance voyage avec rapatriement',
      'Billet d\'avion aller-retour',
      'Réservations hébergements imprimées',
      'Permis ANPN pour les parcs nationaux',
      'Photocopies de tous les documents (à part)',
    ],
  },
  {
    icon: 'pill',
    title: 'Santé & Médicaments',
    items: [
      'Antipaludéen (commencé avant le départ)',
      'Répulsif anti-moustiques DEET 50%+',
      'Crème solaire indice 50+',
      'Antihistaminiques (piqûres, allergies)',
      'Antidiarrhéiques (Imodium)',
      'Paracétamol et ibuprofène',
      'Pansements et antiseptique',
      'Thermomètre médical',
    ],
  },
  {
    icon: 'backpack',
    title: 'Équipement forêt',
    items: [
      'Vêtements légers manches longues (anti-moustiques)',
      'Chaussures de trek imperméables',
      'Poncho ou imperméable léger',
      'Gourde filtrante ou pastilles purification',
      'Lampe frontale avec piles de rechange',
      'Jumelles pour l\'observation faune',
      'Appareil photo avec protection pluie',
      'Sac étanche pour vos affaires',
    ],
  },
  {
    icon: 'wallet',
    title: 'Argent & Pratique',
    items: [
      'Espèces en XAF ou euros (à changer sur place)',
      'Carte bancaire Visa/Mastercard',
      'Adaptateur électrique universel (220V)',
      'Téléphone débloqué pour SIM locale',
      'Chargeur solaire ou batterie externe',
      'Guide de voyage ou application hors-ligne',
      'Numéros d\'urgence notés sur papier',
    ],
  },
];

const EMERGENCIES = [
  {
    icon: 'ambulance',
    title: 'SAMU Gabon',
    number: '1300',
    desc: 'Service d\'aide médicale urgente. Disponible 24h/24 à Libreville.',
  },
  {
    icon: 'flame',
    title: 'Pompiers',
    number: '18',
    desc: 'Secours incendie et assistance urgente sur tout le territoire.',
  },
  {
    icon: 'siren',
    title: 'Police nationale',
    number: '1730',
    desc: 'Police secours. Numéro d\'urgence national.',
  },
  {
    icon: 'hospital',
    title: 'Clinique El Rapha',
    number: '+241 011 72 11 42',
    desc: 'Meilleure clinique privée de Libreville. Personnel francophone.',
  },
  {
    icon: '🇫🇷',
    title: 'Ambassade de France',
    number: '+241 011 79 40 00',
    desc: 'Pour les ressortissants français en situation d\'urgence.',
  },
  {
    icon: 'globe',
    title: 'Numéro d\'urgence européen',
    number: '+241 011 76 00 00',
    desc: 'Consulat pour les ressortissants UE sans représentation au Gabon.',
  },
];

/* ═══════════════════════════════════════════════════
   COMPOSANT CHECKLIST INTERACTIF
═══════════════════════════════════════════════════ */
function ChecklistGroup({ group }) {
  const [checked, setChecked] = useState(Array(group.items.length).fill(false));

  const toggle = (i) => {
    setChecked(prev => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  };

  const count = checked.filter(Boolean).length;
  const pct   = Math.round((count / group.items.length) * 100);

  return (
    <div className="checklist-group">
      <div className="checklist-group-title">
        <span className="checklist-group-icon"><Icon name={group.icon}/></span>
        {group.title}
      </div>
      {group.items.map((item, i) => (
        <div
          key={i}
          className={`checklist-item${checked[i] ? ' checked' : ''}`}
          onClick={() => toggle(i)}
        >
          <div className="checklist-box"/>
          <span className="checklist-label">{item}</span>
        </div>
      ))}
      <div className="checklist-progress">
        {count}/{group.items.length} complété
        <div className="checklist-bar">
          <div className="checklist-bar-fill" style={{ width:`${pct}%` }}/>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════ */
export default function Travel() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('vaccins');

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

  const scrollTo = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Navbar/>
      <main className="travel-page">

        {/* ── HERO ── */}
        <section className="travel-hero">
          {/* Image aéroport en fond */}
          <div style={{
            position:'absolute', inset:0, zIndex:0,
            backgroundImage:`url(${airportImg})`,
            backgroundSize:'cover',
            backgroundPosition:'center',
            animation:'travelBgZoom 18s ease-in-out infinite alternate',
          }}/>
          <div className="travel-hero-bg"/>
          <div className="container travel-hero-content">
            <p className="s-label">Préparer son voyage</p>
            <h1 className="s-title">
              Santé & Infos pratiques
              <em style={{
                fontFamily:'var(--font-body)', fontStyle:'italic',
                fontSize:'.65em', color:'var(--fog)', display:'block',
                lineHeight:1.2, marginTop:8,
              }}>
                Vaccins · Checklist · Urgences · Météo
              </em>
            </h1>
            <p className="s-sub" style={{ maxWidth:540, marginTop:20 }}>
              Tout ce qu'il faut savoir pour préparer votre voyage au Gabon
              en toute sérénité — de la vaccination à la trousse de secours,
              des numéros d'urgence aux meilleures saisons.
            </p>
          </div>
        </section>

        {/* ── NAVIGATION ── */}
        <div className="travel-nav">
          <div className="container">
            <div className="travel-nav-inner">
              {[
                { id:'vaccins',   label:'Vaccins & Santé' },
                { id:'saisons',   label:'Météo & Saisons' },
                { id:'pratique',  label:'Infos pratiques' },
                { id:'checklist', label:'Checklist départ' },
                { id:'urgences',  label:'Urgences & Contacts' },
              ].map(n => (
                <button key={n.id}
                  className={`travel-nav-btn${activeNav===n.id?' active':''}`}
                  onClick={() => scrollTo(n.id)}>
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── VACCINS ── */}
        <section className="travel-section" id="vaccins">
          <div className="container">
            <p className="s-label reveal">Santé & Prévention</p>
            <h2 className="s-title reveal reveal-d1">Vaccinations recommandées</h2>

            {/* Images vaccin + santé tropicale */}
            <div style={{
              display:'grid', gridTemplateColumns:'1fr 1fr',
              gap:3, marginTop:40, marginBottom:40, height:260,
            }} className="reveal">
              {[vaccineImg, healthImg].map((img, i) => (
                <div key={i} style={{ position:'relative', overflow:'hidden' }}>
                  <img src={img} alt="" style={{
                    width:'100%', height:'100%', objectFit:'cover', display:'block',
                    filter:'brightness(.55)',
                    transition:'transform .7s cubic-bezier(.22,.6,.36,1)',
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform='scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
                  />
                  <div style={{
                    position:'absolute', inset:0,
                    background:'linear-gradient(to top, rgba(6,13,8,.85) 0%, transparent 60%)',
                  }}/>
                  <div style={{
                    position:'absolute', bottom:20, left:22,
                    fontFamily:'var(--font-display)', fontSize:'1rem',
                    color:'var(--white)', letterSpacing:'.08em',
                  }}>
                    {i === 0 ? 'Vaccinations obligatoires & recommandées' : 'Santé tropicale au Gabon'}
                  </div>
                </div>
              ))}
            </div>

            <p className="s-sub reveal reveal-d2" style={{ maxWidth:600 }}>
              Consultez votre médecin ou un centre de vaccinations internationales
              <strong style={{color:'var(--white)'}}> au minimum 6 semaines avant le départ</strong>.
              Certains vaccins nécessitent plusieurs injections espacées.
            </p>

            {/* Légende */}
            <div style={{
              display:'flex', gap:16, flexWrap:'wrap', marginTop:28,
              marginBottom:8,
            }} className="reveal">
              {[
                { cls:'obligatoire', label:'Obligatoire' },
                { cls:'recommande',  label:'Recommandé' },
                { cls:'optionnel',   label:'Optionnel / Sur avis' },
              ].map(l => (
                <span key={l.cls} className={`vaccine-badge ${l.cls}`}>{l.label}</span>
              ))}
            </div>

            <div className="vaccines-grid">
              {VACCINES.map((v, i) => (
                <div key={i} className={`vaccine-card ${v.level} reveal`}
                     style={{ transitionDelay:`${i*.07}s` }}>
                  <span className={`vaccine-badge ${v.level}`}>
                    {v.level === 'obligatoire' ? 'Obligatoire'
                      : v.level === 'recommande' ? 'Recommandé' : 'Optionnel'}
                  </span>
                  <div className="vaccine-name">{v.name}</div>
                  <p className="vaccine-desc">{v.desc}</p>
                  <div className="vaccine-timing">{v.timing}</div>
                </div>
              ))}
            </div>

            {/* Alerte paludisme */}
            <div className="malaria-alert reveal" style={{ marginTop:40 }}>
              <span className="malaria-icon"><Icon name="bug"/></span>
              <div>
                <div className="malaria-title">Paludisme — Risque élevé dans tout le Gabon</div>
                <p className="malaria-text">
                  Le paludisme (malaria) est endémique au Gabon toute l'année.
                  Une <strong style={{color:'#ffd080'}}>chimioprophylaxie antipaludéenne est fortement recommandée</strong> pour tous les voyageurs.
                  Les médicaments les plus utilisés sont la Malarone (atovaquone-proguanil),
                  la Doxycycline et la Méfloquine (Lariam). Le traitement doit être prescrit
                  par un médecin et débuté avant l'arrivée au Gabon.
                  En parallèle, utilisez des répulsifs DEET 50%+, dormez sous moustiquaire
                  et portez des vêtements à manches longues après le coucher du soleil.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── MÉTÉO & SAISONS ── */}
        <section className="travel-section alt" id="saisons">
          <div className="container">
            <p className="s-label reveal">Quand partir ?</p>
            <h2 className="s-title reveal reveal-d1">Météo & Saisons</h2>
            <p className="s-sub reveal reveal-d2" style={{ maxWidth:560 }}>
              Le Gabon a un climat équatorial avec 4 saisons. La grande saison sèche
              (juin–septembre) est idéale pour les safaris et les randonnées.
            </p>
            <div className="seasons-grid">
              {SEASONS.map((s, i) => (
                <div key={i} className={`season-card ${s.type} reveal`}
                     style={{ transitionDelay:`${i*.1}s` }}>
                  <span className="season-icon"><Icon name={s.icon}/></span>
                  <div className="season-name">{s.name}</div>
                  <div className="season-months">{s.months}</div>
                  <p className="season-text">{s.text}</p>
                  <span className="season-temp">{s.temp}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INFOS PRATIQUES ── */}
        <section className="travel-section" id="pratique">
          <div className="container">
            <p className="s-label reveal">À savoir avant de partir</p>
            <h2 className="s-title reveal reveal-d1">Informations pratiques</h2>

            {/* Image passeport */}
            <div style={{
              position:'relative', height:220, overflow:'hidden',
              marginTop:40, marginBottom:40,
            }} className="reveal">
              <img src={passportImg} alt="Passeport voyage Gabon" style={{
                width:'100%', height:'100%', objectFit:'cover',
                objectPosition:'center 40%',
                filter:'brightness(.5)',
                display:'block',
              }}/>
              <div style={{
                position:'absolute', inset:0,
                background:'linear-gradient(to right, rgba(6,13,8,.9) 0%, rgba(6,13,8,.4) 50%, transparent 100%)',
              }}/>
              <div style={{
                position:'absolute', top:'50%', left:'clamp(24px,5vw,60px)',
                transform:'translateY(-50%)',
              }}>
                <p style={{
                  fontFamily:'var(--font-body)', fontStyle:'italic',
                  fontSize:'clamp(1rem,2vw,1.4rem)',
                  color:'rgba(250,250,250,.8)', maxWidth:480, lineHeight:1.65,
                }}>
                  "Bien préparer son voyage, c'est s'assurer de profiter
                  pleinement de chaque moment au Gabon."
                </p>
              </div>
            </div>

            <p className="s-sub reveal reveal-d2" style={{ maxWidth:560 }}>
              Visa, monnaie, téléphone, sécurité — tout ce qu'il faut savoir
              pour voyager au Gabon sans mauvaise surprise.
            </p>
            <div className="practical-grid">
              {PRACTICAL.map((p, i) => (
                <div key={i} className={`practical-card reveal reveal-d${(i%3)+1}`}>
                  <span className="practical-icon"><Icon name={p.icon}/></span>
                  <div className="practical-title">{p.title}</div>
                  <p className="practical-text">{p.text}</p>
                  <span className="practical-highlight">{p.highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CHECKLIST ── */}
        <section className="travel-section alt" id="checklist">
          <div className="container">
            <p className="s-label reveal">Avant de partir</p>
            <h2 className="s-title reveal reveal-d1">Checklist de voyage</h2>
            <p className="s-sub reveal reveal-d2" style={{ maxWidth:560 }}>
              Cochez chaque élément au fur et à mesure de votre préparation.
              Votre progression est sauvegardée pendant votre visite.
            </p>
            <div className="checklist-grid">
              {CHECKLIST_GROUPS.map((g, i) => (
                <div key={i} className="reveal" style={{ transitionDelay:`${i*.1}s` }}>
                  <ChecklistGroup group={g}/>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── URGENCES ── */}
        <section className="travel-section dark" id="urgences">
          <div className="container">
            <p className="s-label reveal">En cas de problème</p>
            <h2 className="s-title reveal reveal-d1">Contacts d'urgence</h2>
            <p className="s-sub reveal reveal-d2" style={{ maxWidth:560 }}>
              Notez ces numéros sur papier et gardez-les avec vous.
              En forêt, le réseau peut être absent — anticipez.
            </p>
            <div className="emergency-grid">
              {EMERGENCIES.map((e, i) => (
                <div key={i} className={`emergency-card reveal reveal-d${(i%2)+1}`}>
                  <div className="emergency-icon"><Icon name={e.icon}/></div>
                  <div>
                    <div className="emergency-title">{e.title}</div>
                    <div className="emergency-number">{e.number}</div>
                    <p className="emergency-desc">{e.desc}</p>
                  </div>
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
            <p className="s-label gold reveal">Vous êtes prêt !</p>
            <h2 className="s-title reveal" style={{ maxWidth:540, margin:'0 auto' }}>
              Partez à l'aventure au Gabon
            </h2>
            <div className="divider gold reveal" style={{ margin:'28px auto' }}/>
            <p className="s-sub reveal" style={{ margin:'0 auto 40px', textAlign:'center' }}>
              Maintenant que vous êtes parfaitement préparé,
              explorez les parcs nationaux et la faune du Gabon.
            </p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}
                 className="reveal">
              <button className="btn-gold" onClick={() => navigate('/contact')}>
                Poser une question
              </button>
              <button className="btn-ghost" onClick={() => navigate('/parks')}>
                Découvrir les parcs
              </button>
              <button className="btn-primary" onClick={() => navigate('/education')}>
                ← Retour Éducation
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}