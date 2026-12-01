import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import { PROVINCES_GEO, MAP_VIEWBOX } from '../data/gabonMap';
import '../styles/global.css';
import './Map.css';

/* ─────────────────────────────────────────────
   DONNÉES PROVINCES
───────────────────────────────────────────── */
const PROVINCES = [
  {
    id: 'Estuaire',
    name: 'Estuaire',
    capital: 'Libreville',
    area: '20 740',
    pop: '800 000',
    ville: "Libreville, fondée en 1849 par des esclaves libérés, est la capitale politique, économique et culturelle du Gabon. Elle concentre près de la moitié de la population nationale, les ambassades, les grandes entreprises et les meilleures infrastructures du pays.",
    faune: "Lamantin d'Afrique, dauphin à bosse de l'Atlantique, tortue verte, aigrette, martin-pêcheur, colobe bai de Pennant.",
    desc: "Cœur battant du Gabon, la province de l'Estuaire accueille la capitale et la majeure partie de l'activité économique du pays. L'estuaire du fleuve Gabon, l'un des plus grands d'Afrique, offre un écosystème de mangroves et de forêts côtières d'une richesse exceptionnelle.",
    highlights: ["Libreville — capitale et plus grande ville du Gabon","Parc National de Pongara, en face de Libreville","Plages de Pointe-Denis accessibles en 20 min de pirogue","Centre diplomatique, universitaire et médiatique du pays"],
  },
  {
    id: 'Haut-Ogooué',
    name: 'Haut-Ogooué',
    capital: 'Franceville',
    area: '36 547',
    pop: '247 000',
    ville: "Franceville est la troisième ville du Gabon et la capitale économique du sud-est. Fondée par Brazza en 1880, elle doit son essor aux gisements de manganèse de Moanda. Terminus du chemin de fer Transgabonais.",
    faune: "Éléphant de savane, buffle de savane, hippotrague, phacochère, léopard, guépard (présence historique).",
    desc: "Province la plus industrialisée du Gabon, le Haut-Ogooué est le moteur minier du pays grâce aux plus grandes réserves de manganèse au monde.",
    highlights: ["Mines de Moanda — 1er producteur mondial de manganèse","Chemin de fer Transgabonais — Libreville–Franceville (650 km)","Parc National des Plateaux Batéké — savanes et forêts galeries","Complexe hydroélectrique de Poubara sur l'Ogooué"],
  },
  {
    id: 'Moyen-Ogooué',
    name: 'Moyen-Ogooué',
    capital: 'Lambaréné',
    area: '7 310',
    pop: '59 000',
    ville: "Lambaréné est une ville insulaire bâtie sur les îles et les rives de l'Ogooué. Rendue mondialement célèbre par Albert Schweitzer qui y fonda son hôpital en 1913.",
    faune: "Hippopotame, crocodile du Nil, crocodile nain, lamentin, loutre à joues blanches, aigle pêcheur, héron Goliath.",
    desc: "La plus petite province du Gabon est entièrement traversée par l'Ogooué. Paysage de lacs, de galeries forestières et de marécages.",
    highlights: ["Hôpital Albert Schweitzer — patrimoine historique mondial","Fleuve Ogooué — principale voie de navigation","Lac Evaro et Lac Oguemoué — zones Ramsar","Parc National de Waka accessible depuis Lambaréné"],
  },
  {
    id: 'Ngounié',
    name: 'Ngounié',
    capital: 'Mouila',
    area: '37 750',
    pop: '100 000',
    ville: "Mouila est une ville verdoyante posée au confluent de la Ngounié et de la Douya. Calme et attachante, elle est le centre administratif d'une province très rurale.",
    faune: "Gorille de plaine, chimpanzé, léopard, nandinie, genette géante, céphalophe à dos jaune, pangolin à longue queue.",
    desc: "Grande province du centre-sud traversée par la rivière Ngounié. Terre des peuples Punu, Mitsogo et Nzebi, conservatoire des arts traditionnels gabonais.",
    highlights: ["Rivière Ngounié (300 km) — navigation et pêche traditionnelle","Rite initiatique Bwiti — patrimoine culturel immatériel UNESCO","Parc National de Moukalaba-Doudou — gorilles et hippos","Chutes de la Louétsi et gorges spectaculaires"],
  },
  {
    id: 'Nyanga',
    name: 'Nyanga',
    capital: 'Tchibanga',
    area: '21 285',
    pop: '55 000',
    ville: "Tchibanga est la ville la plus méridionale du Gabon. Ville tranquille et peu connue des touristes, porte d'entrée vers le Parc National de Mayumba.",
    faune: "Tortue luth (plus grande population nidifiante d'Afrique), tortue verte, baleine à bosse, dauphin, buffle de forêt, hippopotame, sitatunga.",
    desc: "Province la plus méridionale du Gabon, frontalière du Congo. Entre savanes herbeuses, galeries forestières et littoral atlantique sauvage.",
    highlights: ["Parc National de Mayumba — plus grand site de ponte de tortues luth au monde","90 km de plages atlantiques préservées","Rivière Nyanga (200 km) et ses zones humides","Frontière avec la République du Congo"],
  },
  {
    id: 'Ogooué-Ivindo',
    name: 'Ogooué-Ivindo',
    capital: 'Makokou',
    area: '46 075',
    pop: '65 000',
    ville: "Makokou est l'une des villes les plus isolées du Gabon, accessible principalement par avion. Point de départ incontournable pour le Parc National d'Ivindo.",
    faune: "Gorille de plaine (densité exceptionnelle), éléphant de forêt, chimpanzé, bongo, panthère, python de Seba, poisson-scie, crocodile nain.",
    desc: "La plus grande province du Gabon par superficie est un sanctuaire de forêt vierge dans le nord-est du pays. Elle abrite les chutes Kongou parmi les plus larges d'Afrique.",
    highlights: ["Parc National d'Ivindo — 3 000 km² classé UNESCO","Chutes Kongou — 150 m de large, parmi les plus spectaculaires d'Afrique","Rivière Ivindo (400 km), corridor écologique majeur","Station de recherche de Makokou — primatologie mondiale"],
  },
  {
    id: 'Ogooué-Lolo',
    name: 'Ogooué-Lolo',
    capital: 'Koulamoutou',
    area: '25 380',
    pop: '63 000',
    ville: "Koulamoutou, surnommée 'la Belle', est une petite ville paisible posée sur les rives de la rivière Lolo. Entourée de collines verdoyantes et de forêts.",
    faune: "Gorille de plaine, chimpanzé, mandrill, céphalophe à dos jaune, chevrotain aquatique, python royal, varan du Nil, perroquet jaco.",
    desc: "Province de transition entre le nord forestier et le sud plus ouvert, traversée par la rivière Lolo aux eaux limpides.",
    highlights: ["Rivière Lolo — rapides, baignade et pêche traditionnelle","Communautés Pygmées Baka — culture et savoirs ancestraux","Forêts de transition uniques en biodiversité","Accès au Parc National de Lopé (UNESCO)"],
  },
  {
    id: 'Ogooué-Maritime',
    name: 'Ogooué-Maritime',
    capital: 'Port-Gentil',
    area: '22 890',
    pop: '150 000',
    ville: "Port-Gentil est la capitale économique du Gabon et la ville du pétrole. Île inaccessible par la route depuis Libreville, elle vit au rythme des plateformes offshore.",
    faune: "Baleine à bosse (juin–octobre), dauphin souffleur, tortue luth, lamantin d'Afrique, requin-baleine, raie manta.",
    desc: "Province côtière baignée par l'Atlantique. Entre pétrole offshore et nature sauvage, le delta de l'Ogooué forme l'un des plus grands deltas forestiers d'Afrique.",
    highlights: ["Port-Gentil — capitale pétrolière, 2e ville du Gabon","Parc National de Loango — 'Afrique des derniers Édens'","Delta de l'Ogooué — labyrinthes de mangroves","Baleines à bosse en saison (juin à octobre)"],
  },
  {
    id: 'Wouleu-Ntem',
    name: 'Woleu-Ntem',
    capital: 'Oyem',
    area: '38 465',
    pop: '241 000',
    ville: "Oyem est la capitale du nord gabonais, carrefour commercial entre le Gabon, le Cameroun et la Guinée-Équatoriale. Centre culturel du peuple Fang.",
    faune: "Gorille de plaine de l'Ouest, chimpanzé, mandrill, éléphant de forêt, buffle nain, pangolin géant, perroquet gris du Gabon.",
    desc: "Province la plus septentrionale du Gabon, berceau du peuple Fang. Vaste forêt équatoriale traversée de rivières poissonneuses.",
    highlights: ["Parc National de Minkébé — 7 560 km² de forêt primaire intacte","Frontière avec le Cameroun (345 km)","Forêt équatoriale couvrant plus de 90% du territoire","Peuple Fang — masques, harpes ngombi et rites Bwiti"],
  },
];

/* ─────────────────────────────────────────────
   COMPOSANT MAP
───────────────────────────────────────────── */
export default function Map() {
  const [selected, setSelected] = useState(null);
  const [hovered,  setHovered]  = useState(null);
  const [tipPos,   setTipPos]   = useState({ x:0, y:0 });
  const svgRef   = useRef(null);
  const navigate = useNavigate();

  const selectedData = PROVINCES.find(p => p.id === selected);

  const handleMouseMove = useCallback((e) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    setTipPos({ x: e.clientX - rect.left + 14, y: e.clientY - rect.top - 12 });
  }, []);

  return (
    <>
      <Navbar/>
      <main className="map-page">

        {/* Hero */}
        <section className="map-hero">
          <div className="container">
            <p className="s-label">Carte interactive</p>
            <h1 className="s-title">Les 9 provinces du Gabon</h1>
            <p className="s-sub" style={{ margin:'12px auto 0', textAlign:'center' }}>
              Cliquez sur une province pour découvrir ses richesses, villes et parcs nationaux.
            </p>
          </div>
        </section>

        {/* Layout */}
        <div className="map-layout">

          {/* Carte SVG */}
          <div className="map-canvas-wrap" onMouseMove={handleMouseMove}>

            {/* Tooltip */}
            <div className={`map-hover-tip${hovered ? ' visible' : ''}`}
                 style={{ left: tipPos.x, top: tipPos.y }}>
              {hovered && (PROVINCES.find(p => p.id === hovered)?.name || hovered)}
            </div>

            <div className="map-svg-container" ref={svgRef}>
              <svg
                viewBox={MAP_VIEWBOX}
                xmlns="http://www.w3.org/2000/svg"
                style={{ display:'block', width:'100%' }}
              >
                <rect width="520" height="580" fill="#060e09"/>

                {/* Provinces depuis données GADM officielles */}
                {Object.entries(PROVINCES_GEO).map(([name, geo]) => {
                  const isSelected = selected === name;
                  const isHovered  = hovered  === name;
                  return (
                    <path
                      key={name}
                      d={geo.d}
                      fill={geo.color}
                      stroke="#0d1b1e"
                      strokeWidth="0.8"
                      style={{
                        cursor: 'pointer',
                        filter: isSelected
                          ? 'brightness(1.5) drop-shadow(0 0 6px rgba(212,175,55,.5))'
                          : isHovered
                          ? 'brightness(1.25)'
                          : 'brightness(1)',
                        transition: 'filter .25s',
                        opacity: selected && !isSelected ? .65 : 1,
                      }}
                      onMouseEnter={() => setHovered(name)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => setSelected(name === selected ? null : name)}
                    />
                  );
                })}

                {/* Noms des provinces */}
                {Object.entries(PROVINCES_GEO).map(([name, geo]) => {
                  const prov = PROVINCES.find(p => p.id === name);
                  const displayName = prov?.name || name;
                  const isSelected = selected === name;
                  const words = displayName.split(' ');
                  const isSmall = name === 'Moyen-Ogooué' || name === 'Estuaire';
                  return (
                    <g key={`label-${name}`} style={{ pointerEvents:'none', userSelect:'none' }}>
                      {words.length > 2 ? (
                        <>
                          <text
                            x={geo.cx} y={geo.cy - 6}
                            textAnchor="middle"
                            fontFamily="Georgia, serif"
                            fontWeight="bold"
                            fontSize={isSmall ? '7' : '8.5'}
                            fill={isSelected ? '#D4AF37' : 'rgba(220,240,220,.88)'}
                            letterSpacing=".06em"
                          >
                            {words.slice(0, Math.ceil(words.length/2)).join(' ')}
                          </text>
                          <text
                            x={geo.cx} y={geo.cy + 8}
                            textAnchor="middle"
                            fontFamily="Georgia, serif"
                            fontWeight="bold"
                            fontSize={isSmall ? '7' : '8.5'}
                            fill={isSelected ? '#D4AF37' : 'rgba(220,240,220,.88)'}
                            letterSpacing=".06em"
                          >
                            {words.slice(Math.ceil(words.length/2)).join(' ')}
                          </text>
                        </>
                      ) : (
                        <text
                          x={geo.cx} y={geo.cy + 4}
                          textAnchor="middle"
                          fontFamily="Georgia, serif"
                          fontWeight="bold"
                          fontSize={isSmall ? '7' : '8.5'}
                          fill={isSelected ? '#D4AF37' : 'rgba(220,240,220,.88)'}
                          letterSpacing=".06em"
                        >
                          {displayName}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Villes principales */}
                {[
                  { name:'Libreville', lon:9.45,  lat:0.39,  main:true  },
                  { name:'Port-Gentil', lon:8.78,  lat:-0.72, main:false },
                  { name:'Franceville', lon:13.58, lat:-1.63, main:false },
                  { name:'Oyem',        lon:11.58, lat:1.67,  main:false },
                  { name:'Makokou',     lon:12.87, lat:0.56,  main:false },
                  { name:'Lambaréné',   lon:10.22, lat:-0.70, main:false },
                  { name:'Mouila',      lon:11.06, lat:-1.87, main:false },
                  { name:'Tchibanga',   lon:11.03, lat:-2.85, main:false },
                  { name:'Koulamoutou', lon:12.48, lat:-1.13, main:false },
                ].map(city => {
                  // Projection manuelle depuis lat/lon vers SVG
                  const minLon=8.6996, maxLon=14.5023;
                  const minLat=-3.9907, maxLat=2.3156;
                  const W=520, H=580, PAD=20;
                  const cx = PAD + (city.lon - minLon) / (maxLon - minLon) * (W - 2*PAD);
                  const cy = PAD + (maxLat - city.lat) / (maxLat - minLat) * (H - 2*PAD);
                  return (
                    <g key={city.name}>
                      {city.main && <circle cx={cx} cy={cy} r="9" fill="#D4AF37" opacity=".18"/>}
                      <circle cx={cx} cy={cy} r={city.main ? 5 : 3.5}
                        fill={city.main ? '#D4AF37' : '#c4d4bf'} opacity={city.main ? 1 : .8}/>
                      <circle cx={cx} cy={cy} r={city.main ? 2.2 : 1.5} fill="#060e09"/>
                      <text x={cx+7} y={cy+4}
                        fontFamily="Georgia,serif"
                        fontSize={city.main ? '9.5' : '7.5'}
                        fontWeight={city.main ? 'bold' : 'normal'}
                        fill={city.main ? '#D4AF37' : '#c4d4bf'}
                        opacity={city.main ? 1 : .82}
                        style={{ pointerEvents:'none', userSelect:'none' }}>
                        {city.name}
                      </text>
                    </g>
                  );
                })}

                {/* Rose des vents */}
                <g transform="translate(480,540)">
                  <circle r="16" fill="rgba(6,14,9,.9)" stroke="rgba(212,175,55,.35)" strokeWidth="1"/>
                  <polygon points="0,-13 -2.5,-5 0,-8 2.5,-5" fill="#D4AF37" opacity=".9"/>
                  <text x="0" y="-16" textAnchor="middle" fontFamily="Georgia,serif"
                    fontSize="8" fontWeight="bold" fill="#D4AF37" style={{userSelect:'none'}}>N</text>
                </g>

                {/* Équateur */}
                {(() => {
                  const minLat=-3.9907, maxLat=2.3156;
                  const H=580, PAD=20;
                  const y = PAD + (maxLat - 0) / (maxLat - minLat) * (H - 2*PAD);
                  return (
                    <g>
                      <line x1="20" y1={y} x2="500" y2={y}
                        stroke="rgba(212,175,55,.25)" strokeWidth="0.8"
                        strokeDasharray="6 4"/>
                      <text x="504" y={y+3} fontFamily="Georgia,serif"
                        fontSize="7" fill="rgba(212,175,55,.4)" style={{userSelect:'none'}}>0°</text>
                    </g>
                  );
                })()}

              </svg>
            </div>
          </div>

          {/* Panneau latéral */}
          <div className="map-panel">
            {!selected ? (
              <div className="map-panel-empty">
                <div className="map-panel-empty-icon"><Icon name="map" strokeWidth={1}/></div>
                <p>Cliquez sur une province pour explorer ses détails, villes et parcs nationaux.</p>
              </div>
            ) : (
              <div className="map-panel-content" key={selected}>
                <div className="panel-header">
                  <div className="panel-province-label">Province du Gabon</div>
                  <div className="panel-province-name">{selectedData?.name}</div>
                  <div className="panel-province-capital">Chef-lieu : {selectedData?.capital}</div>
                </div>

                <div className="panel-stats">
                  <div className="panel-stat">
                    <div className="panel-stat-value">{selectedData?.area}</div>
                    <div className="panel-stat-label">km²</div>
                  </div>
                  <div className="panel-stat">
                    <div className="panel-stat-value">{selectedData?.pop}</div>
                    <div className="panel-stat-label">habitants</div>
                  </div>
                </div>

                <div className="panel-desc"><p>{selectedData?.desc}</p></div>

                <div className="panel-highlights">
                  <h4>Points clés</h4>
                  {selectedData?.highlights.map((h,i) => (
                    <div key={i} className="panel-highlight-item">
                      <div className="panel-highlight-dot"/>
                      <div className="panel-highlight-text">{h}</div>
                    </div>
                  ))}
                </div>

                <div className="panel-highlights" style={{ borderTop:'1px solid rgba(64,145,108,.08)' }}>
                  <h4>La ville — {selectedData?.capital}</h4>
                  <p style={{ fontFamily:'var(--font-body)', fontStyle:'italic',
                    fontSize:'.95rem', color:'rgba(250,250,250,.55)', lineHeight:1.75 }}>
                    {selectedData?.ville}
                  </p>
                </div>

                <div className="panel-highlights" style={{ borderTop:'1px solid rgba(64,145,108,.08)' }}>
                  <h4>Faune observable</h4>
                  <p style={{ fontFamily:'var(--font-ui)', fontWeight:300,
                    fontSize:'.78rem', color:'rgba(196,212,191,.65)', lineHeight:1.8 }}>
                    {selectedData?.faune}
                  </p>
                </div>

                <div className="panel-cta">
                  <button className="btn-ghost" style={{ width:'100%' }}
                    onClick={() => navigate('/parks')}>
                    Voir les parcs associés →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Grille 9 provinces */}
        <section className="map-provinces-list">
          <div className="container">
            <div style={{ marginBottom:32 }}>
              <p className="s-label">Toutes les provinces</p>
              <h2 className="s-title" style={{ fontSize:'clamp(1.8rem,3vw,2.8rem)' }}>
                Explorez chaque région
              </h2>
            </div>
            <div className="map-provinces-grid">
              {PROVINCES.map(prov => (
                <div key={prov.id}
                  className={`province-card${selected===prov.id?' active':''}`}
                  onClick={() => {
                    setSelected(prov.id === selected ? null : prov.id);
                    window.scrollTo({ top:0, behavior:'smooth' });
                  }}>
                  <div className="province-card-bar"
                    style={{ background: PROVINCES_GEO[prov.id]?.color || '#2d6a4f' }}/>
                  <div className="province-card-name">{prov.name}</div>
                  <div className="province-card-capital">{prov.capital}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}