import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
import '../styles/global.css';
import './Parks.css';

/* ═══════════════════════════════════════════════════════
   DONNÉES — 13 PARCS NATIONAUX DU GABON
   Créés par décret présidentiel en août 2002 (Ali Bongo
   alors Ministre des Eaux et Forêts).
═══════════════════════════════════════════════════════ */
const PARKS = [
  {
    id: 'lope',
    name: 'Lopé',
    fullName: 'Parc National de la Lopé',
    province: 'Moyen-Ogooué / Ogooué-Lolo',
    created: '2002',
    area: '4 969',
    status: 'UNESCO Patrimoine Mondial',
    accent: '#2D6A4F',
    icon: 'leaf',
    featured: true,
    shortDesc: "Joyau du patrimoine mondial, la Lopé est l'unique parc africain combinant forêt équatoriale dense et savanes anciennes. Un espace où la préhistoire et la nature sauvage se rencontrent.",
    histoire: "La Lopé est l'un des espaces naturels protégés les plus anciens du Gabon. Une réserve de faune y fut créée dès 1946 par les autorités coloniales françaises, puis transformée en parc national en 2002. En 2007, l'UNESCO l'inscrit sur la Liste du Patrimoine Mondial en raison de l'exceptionnelle combinaison forêt-savane et de la présence de milliers de gravures rupestres datant du néolithique.",
    faune: ['Gorille de plaine de l\'Ouest (plus de 10 000 individus)', 'Éléphant de forêt (5 000 à 8 000 individus)', 'Buffle nain', 'Chimpanzé commun', 'Panthère / Léopard', 'Bongo de forêt', 'Mandrill (troupes de 200+)', 'Sitatunga', 'Céphalophe de Peters'],
    acces: "Accessible par le Transgabonais (train depuis Libreville, ~5h). Station de Lopé au cœur du parc. Route nationale N1 depuis Libreville (~300 km). L'Agence Nationale des Parcs Nationaux (ANPN) gère les permis.",
    activites: ['Safari en véhicule dans les savanes', 'Trekking en forêt guidé par des experts', 'Observation des gorilles et mandrilles', 'Visite des gravures rupestres néolithiques', 'Croisière sur l\'Ogooué'],
    anecdote: "La Lopé est le seul endroit au monde où l'on peut observer des troupes de mandrilles de plus de 200 individus. Ces primates colorés se rassemblent en hordes spectaculaires pour se nourrir dans les savanes.",
  },
  {
    id: 'loango',
    name: 'Loango',
    fullName: 'Parc National de Loango',
    province: 'Ogooué-Maritime',
    created: '2002',
    area: '1 550',
    status: 'Éden Africain',
    accent: '#40916C',
    icon: 'paw',
    featured: true,
    shortDesc: "Surnommé 'l'Afrique des derniers Édens', Loango est le seul endroit sur Terre où l'on peut voir des éléphants et des buffles se promener sur la plage, au bord de l'océan Atlantique.",
    histoire: "Loango était à l'origine une réserve de faune créée dans les années 1950. Élevé au rang de parc national en 2002, il est rapidement devenu l'une des destinations écotouristiques les plus prisées d'Afrique. L'explorateur américain Michael Fay y réalisa des photos iconiques d'éléphants surfant dans les vagues, faisant le tour du monde et attirant l'attention internationale sur le Gabon.",
    faune: ['Éléphant de forêt (sur la plage !)', 'Buffle nain', 'Hippopotame', 'Baleine à bosse (juin–octobre)', 'Dauphin souffleur', 'Gorille de plaine', 'Léopard', 'Tortue luth (nidification)', 'Lamentin d\'Afrique', 'Lion de mer'],
    acces: "Depuis Port-Gentil en bateau ou avion léger jusqu'à Omboué. Ensuite en pirogue ou 4x4 selon la saison. Aucune route goudronnée dans le parc. Saison sèche (juin–septembre) recommandée pour les pistes.",
    activites: ['Observation des éléphants sur la plage', 'Safari bateau sur les lagunes', 'Whale watching (juin–octobre)', 'Kayak de mer et plongée snorkeling', 'Observation des tortues (nuit, novembre–mars)'],
    anecdote: "C'est à Loango qu'ont été prises les premières photos au monde montrant des éléphants en train de surfer dans les vagues de l'Atlantique. Ces images, publiées dans National Geographic, ont révélé le Gabon au monde entier.",
  },
  {
    id: 'ivindo',
    name: 'Ivindo',
    fullName: 'Parc National d\'Ivindo',
    province: 'Ogooué-Ivindo',
    created: '2002',
    area: '3 000',
    status: 'Réserve de Biosphère UNESCO',
    accent: '#1B4332',
    icon: 'droplets',
    featured: false,
    shortDesc: "Sanctuaire de forêt primaire traversé par la rivière Ivindo, ce parc abrite les majestueuses chutes Kongou, parmi les plus larges d'Afrique, et l'une des plus grandes densités de grands mammifères du continent.",
    histoire: "La région d'Ivindo fut l'une des dernières à être explorée par les Européens au Gabon, tant la forêt y est dense et inhospitalière. Classé en 2002, ce parc est inscrit en Réserve de Biosphère UNESCO. La rivière Ivindo, longue de 400 km, est l'un des derniers fleuves africains à couler en grande partie dans une forêt entièrement intacte.",
    faune: ['Gorille de plaine (densité exceptionnelle)', 'Éléphant de forêt', 'Chimpanzé', 'Bongo', 'Panthère', 'Python de Seba', 'Poisson-scie', 'Crocodile nain', 'Touraco géant'],
    acces: "Depuis Makokou (chef-lieu) en pirogue sur la rivière Ivindo. Piste forestière depuis Makokou (~50 km). Makokou accessible par vol depuis Libreville (1h) ou route nationale (~600 km, 2 jours).",
    activites: ['Descente de la rivière Ivindo en pirogue', 'Observation des gorilles et chimpanzés', 'Visite des chutes Kongou et Mingouli', 'Nuit en camp forestier', 'Pêche sportive dans l\'Ivindo'],
    anecdote: "Les chutes Kongou mesurent 150 mètres de large et tombent de 20 mètres de haut. Pendant la saison des pluies, leur débit peut atteindre celui des chutes Victoria en Zambie.",
  },
  {
    id: 'minkebe',
    name: 'Minkébé',
    fullName: 'Parc National de Minkébé',
    province: 'Woleu-Ntem',
    created: '2002',
    area: '7 560',
    status: 'Forêt primaire transfrontalière',
    accent: '#255c42',
    icon: 'paw',
    featured: false,
    shortDesc: "Le plus grand parc du Gabon et l'un des plus grands massifs de forêt tropicale intacte d'Afrique centrale. Une forteresse végétale quasi inaccessible abritant des milliers d'éléphants et de gorilles.",
    histoire: "Minkébé est longtemps resté une zone blanche sur les cartes, tellement la forêt y est impénétrable. Classé en 2002, il s'inscrit dans le cadre du trinational Dja-Odzala-Minkébé (TRIDOM), l'un des plus grands espaces naturels protégés d'Afrique. Ce parc a été le théâtre d'une épidémie d'Ebola dans les années 1990 qui décima les populations de gorilles.",
    faune: ['Éléphant de forêt (plus de 25 000 individus)', 'Gorille de plaine', 'Chimpanzé', 'Mandrill', 'Panthère', 'Bongo', 'Buffle nain', 'Pangolin géant'],
    acces: "Très difficile d'accès. Depuis Minvoul (nord) ou Makokou (est) en 4x4 et pirogue. Aucune infrastructure touristique développée. Réservé aux expéditions scientifiques et aux aventuriers confirmés.",
    activites: ['Expéditions scientifiques', 'Observation de la grande faune depuis les pistes forestières', 'Rencontres avec les communautés Baka'],
    anecdote: "Minkébé abrite la plus grande population d'éléphants de forêt contiguë d'Afrique centrale. Des études scientifiques ont recensé jusqu'à 25 000 éléphants dans ce seul parc.",
  },
  {
    id: 'mayumba',
    name: 'Mayumba',
    fullName: 'Parc National de Mayumba',
    province: 'Nyanga',
    created: '2002',
    area: '970',
    status: 'Site Ramsar · Tortues luth',
    accent: '#40916C',
    icon: 'turtle',
    featured: false,
    shortDesc: "Une fine bande de terre entre l'Atlantique et la lagune Ndogo, Mayumba est le sanctuaire mondial le plus important pour la nidification de la tortue luth, plus grande tortue marine du monde.",
    histoire: "Mayumba est l'une des rares plages encore vierges d'Afrique occidentale. La protection de ce site a été initiée dans les années 1980 par des biologistes américains fascinés par la concentration exceptionnelle de tortues luth. Classé parc national en 2002 et site Ramsar en 2009, Mayumba accueille chaque année entre 8 000 et 12 000 femelles venues pondre.",
    faune: ['Tortue luth (jusqu\'à 12 000 femelles/an)', 'Tortue verte', 'Tortue olivâtre', 'Baleine à bosse', 'Dauphin à bosse de l\'Atlantique', 'Maquereau', 'Requin-marteau', 'Hippopotame'],
    acces: "Depuis Tchibanga en 4x4 (80 km). Vol charter depuis Libreville jusqu'à Mayumba. La saison de nidification (novembre–mars) est la période idéale. Hébergements écotouristiques disponibles.",
    activites: ['Observation nocturne de la ponte des tortues', 'Snorkeling avec les tortues marines', 'Whale watching (baleine à bosse)', 'Pêche au gros sportive', 'Randonnée sur la péninsule'],
    anecdote: "Une seule tortue luth peut peser jusqu'à 900 kg et mesurer 2 mètres. Elles parcourent des milliers de kilomètres depuis les côtes d'Amérique du Sud pour venir pondre sur les plages de Mayumba.",
  },
  {
    id: 'pongara',
    name: 'Pongara',
    fullName: 'Parc National de Pongara',
    province: 'Estuaire',
    created: '2002',
    area: '870',
    status: 'Porte de Libreville',
    accent: '#1B4332',
    icon: 'fish',
    featured: false,
    shortDesc: "En face de Libreville, accessible en 20 minutes de pirogue, Pongara est le parc national le plus proche d'une capitale en Afrique. Mangroves, plages de sable blanc et dauphins à portée de main.",
    histoire: "Pongara est une presqu'île qui ferme l'estuaire du Gabon au sud. Longtemps utilisée comme lieu de villégiature par les colons français, elle fut classée réserve puis parc national pour protéger ses mangroves et ses plages de nidification. C'est à Pongara que des esclaves libérés fondèrent les premières colonies qui donnèrent naissance à Libreville en 1849.",
    faune: ['Dauphin à bosse de l\'Atlantique', 'Lamantin d\'Afrique', 'Tortue luth et verte', 'Mandrill', 'Buffle nain', 'Sitatunga', 'Aigle pêcheur africain', 'Flamant rose', 'Pélican'],
    acces: "Pirogue depuis le port de Libreville (20 min). Le plus accessible de tous les parcs gabonais. Idéal pour une excursion à la journée depuis la capitale. Guides disponibles sur place.",
    activites: ['Excursion en pirogue dans les mangroves', 'Observation des dauphins en mer', 'Plage de Pointe-Denis (sable blanc)', 'Visite des sites historiques de l\'esclavage', 'Pêche et baignade'],
    anecdote: "Pongara est le seul parc national gabonais que l'on peut observer depuis la capitale à l'œil nu. Par temps clair, on aperçoit ses forêts depuis le front de mer de Libreville, de l'autre côté de l'estuaire.",
  },
  {
    id: 'moukalaba',
    name: 'Moukalaba-Doudou',
    fullName: 'Parc National de Moukalaba-Doudou',
    province: 'Ngounié',
    created: '2002',
    area: '5 020',
    status: 'Réserve de gorilles',
    accent: '#1e4535',
    icon: 'paw',
    featured: false,
    shortDesc: "Grand parc peu fréquenté du sud-ouest gabonais, Moukalaba-Doudou abrite l'une des populations de gorilles les mieux étudiées du monde grâce au projet de recherche de Beauval Nature.",
    histoire: "La région de Moukalaba était historiquement un territoire de chasse des peuples Vili et Punu. Classé en 2002, ce parc est resté longtemps méconnu car difficile d'accès. Depuis 2006, le projet de recherche de Beauval Nature y conduit un programme d'habituation des gorilles, permettant aujourd'hui des observations à très courte distance.",
    faune: ['Gorille de plaine (population habituée aux chercheurs)', 'Hippopotame (rivière Moukalaba)', 'Léopard', 'Chimpanzé', 'Buffle nain', 'Sitatunga', 'Éléphant de forêt', 'Crocodile du Nil'],
    acces: "Depuis Tchibanga ou Mouila en 4x4. Piste forestière parfois impraticable en saison des pluies. Hébergement au camp de Doussala géré par Beauval Nature. Réservation indispensable.",
    activites: ['Trekking pour observer les gorilles habituatés', 'Safari hippopotames sur la rivière', 'Visite du camp de recherche Beauval', 'Ornithologie (400+ espèces d\'oiseaux)'],
    anecdote: "Le programme de Beauval Nature à Moukalaba est l'un des rares projets au monde où des gorilles sauvages sont suffisamment habitués à la présence humaine pour être observés à moins de 5 mètres.",
  },
  {
    id: 'bateke',
    name: 'Plateaux Batéké',
    fullName: 'Parc National des Plateaux Batéké',
    province: 'Haut-Ogooué',
    created: '2002',
    area: '2 050',
    status: 'Savanes & Réintroduction',
    accent: '#2d6a4f',
    icon: 'wheat',
    featured: false,
    shortDesc: "Parc unique au Gabon pour ses vastes savanes herbeuses, les Plateaux Batéké sont le site du programme de réintroduction du lion et du lycaon en Afrique centrale mené par l'ONG Projet Congo.",
    histoire: "Les plateaux Batéké sont habités depuis des millénaires par le peuple Téké, fameux pour sa sculpture en bois. Ces savanes d'altitude (700–800 m) sont une anomalie climatique au cœur de la forêt équatoriale gabonaise. Classé en 2002, ce parc accueille depuis 2015 le programme de réintroduction du lion du Congo mené par Sébastien Duffillot (Projet Congo).",
    faune: ['Lion (programme de réintroduction)', 'Lycaon (introduction prévue)', 'Éléphant de savane', 'Buffle de savane', 'Hippotrague', 'Phacochère', 'Céphalophe de Grimm', 'Aigle martial'],
    acces: "Depuis Franceville en 4x4 (60 km). Route partiellement goudronnée. Le camp de Lésio-Louna est accessible. Visa et permis ANPN obligatoires.",
    activites: ['Safari en savane (seul parc gabonais de savane accessible)', 'Observation des lions réintroduits', 'Randonnée sur les plateaux (vue panoramique)', 'Rencontres avec les communautés Téké', 'Pêche dans les rivières de plateau'],
    anecdote: "Le Gabon est l'un des rares pays d'Afrique à avoir lancé un programme de réintroduction du lion. Les premiers lionceaux nés en captivité ont été relâchés dans les Plateaux Batéké en 2015.",
  },
  {
    id: 'waka',
    name: 'Waka',
    fullName: 'Parc National de Waka',
    province: 'Ngounié / Moyen-Ogooué',
    created: '2002',
    area: '1 070',
    status: 'Forêt de montagne',
    accent: '#1e5c42',
    icon: 'mountain',
    featured: false,
    shortDesc: "Parc montagneux peu connu, Waka protège des forêts d'altitude exceptionnelles sur les reliefs du Massif du Chaillu. Sa végétation unique et son isolement en font un espace d'exploration pour les aventuriers.",
    histoire: "Le Massif du Chaillu, qui s'étend sur le parc de Waka, porte le nom de l'explorateur franco-américain Paul du Chaillu, premier Occidental à avoir décrit le gorille de plaine en 1856 lors de ses expéditions dans cette région. Le parc fut classé en 2002 et reste l'un des moins explorés du pays.",
    faune: ['Gorille de montagne (sous-espèce débattue)', 'Éléphant de forêt', 'Chimpanzé', 'Buffle nain', 'Touraco de Ruspoli', 'Aigle couronné d\'Afrique', 'Genette géante'],
    acces: "Accès difficile depuis Fougamou ou Mouila. Aucune infrastructure touristique. Réservé aux scientifiques et aux expéditions organisées. Saison sèche indispensable.",
    activites: ['Expéditions scientifiques en forêt de montagne', 'Ornithologie (espèces endémiques d\'altitude)', 'Exploration des grottes et falaises'],
    anecdote: "C'est dans la région du Massif du Chaillu que Paul du Chaillu rapporta en Europe la première description scientifique du gorille en 1861. Ses récits furent d'abord refusés par la communauté scientifique qui les jugeait invraisemblables.",
  },
  {
    id: 'birougou',
    name: 'Birougou',
    fullName: 'Parc National de Birougou',
    province: 'Ngounié / Ogooué-Lolo',
    created: '2002',
    area: '690',
    status: 'Biodiversité endémique',
    accent: '#1e4535',
    icon: 'bird',
    featured: false,
    shortDesc: "Le plus petit parc du Gabon par superficie, Birougou protège un massif montagneux isolé abritant des espèces végétales et animales endémiques introuvables ailleurs sur Terre.",
    histoire: "Le mont Birougou (1 100 m) a longtemps été considéré comme un site sacré par les populations locales Tsogo et Punu. Classé en 2002, ce minuscule parc est l'objet de recherches botaniques intensives qui révèlent régulièrement de nouvelles espèces végétales. Sa faible superficie masque une densité de biodiversité exceptionnelle.",
    faune: ['Gorille de plaine', 'Chimpanzé', 'Perroquet gris du Gabon', 'Calao à joues brunes', 'Touraco géant', 'Genette de Johnston', 'Chevrotain aquatique'],
    acces: "Très difficile. Depuis Koulamoutou ou Ndendé. Aucune piste praticable en 4x4. Accès à pied uniquement avec guide local.",
    activites: ['Botanique et recherche scientifique', 'Ornithologie (espèces endémiques)', 'Trekking d\'altitude'],
    anecdote: "Des botanistes ont découvert dans le parc de Birougou plusieurs espèces de plantes à fleurs totalement inconnues de la science, dont certaines n'ont jamais été décrites. Le parc est considéré comme un 'hotspot' botanique mondial.",
  },
  {
    id: 'lopori',
    name: 'Mwagna',
    fullName: 'Parc National de Mwagna',
    province: 'Woleu-Ntem',
    created: '2002',
    area: '1 160',
    status: 'Nord-Est frontalier',
    accent: '#255c42',
    icon: 'pine',
    featured: false,
    shortDesc: "Parc frontalier avec le Cameroun dans l'extrême nord-est du Gabon, Mwagna protège un corridor forestier crucial pour la faune transfrontalière entre les deux pays.",
    histoire: "Mwagna fut créé en 2002 pour consolider le dispositif de protection des forêts du nord gabonais, en continuité avec les parcs camerounais voisins. Il forme avec Minkébé un vaste corridor de forêt primaire d'importance continentale pour la conservation des grands singes.",
    faune: ['Chimpanzé', 'Gorille de plaine', 'Éléphant de forêt', 'Buffle nain', 'Grand calao d\'Abyssinie', 'Pangolin à longue queue'],
    acces: "Très difficile. Depuis Oyem ou Minvoul via pistes forestières. Aucune infrastructure. Accès par pirogue depuis la rivière Komo.",
    activites: ['Expéditions transfrontalières', 'Observation des grands singes', 'Recherche sur la faune migratoire'],
    anecdote: "Les éléphants de forêt suivent des corridors migratoires millénaires entre le Gabon et le Cameroun qui traversent le parc de Mwagna. Ces routes d'éléphants, larges de plusieurs mètres, constituent de véritables autoroutes forestières.",
  },
  {
    id: 'akanda',
    name: 'Akanda',
    fullName: 'Parc National d\'Akanda',
    province: 'Estuaire',
    created: '2002',
    area: '540',
    status: 'Site Ramsar · Mangroves',
    accent: '#1B4332',
    icon: 'bird',
    featured: false,
    shortDesc: "En banlieue de Libreville, Akanda protège l'estuaire du Gabon avec ses vastes mangroves, ses herbiers marins et ses plages. Un poumon vert à deux pas de la capitale, refuge pour des milliers d'oiseaux migrateurs.",
    histoire: "L'estuaire du Gabon est habité depuis des millénaires par les peuples Mpongwé, maitres des eaux et navigateurs experts. Les mangroves d'Akanda furent menacées par l'urbanisation galopante de Libreville dans les années 1990. Classé en 2002 et site Ramsar en 2009, Akanda est aujourd'hui une vitrine de l'écotourisme périurbain.",
    faune: ['Lamantin d\'Afrique (espèce menacée)', 'Dauphin à bosse', 'Flamant rose (migrant)', 'Pélican gris', 'Limicoles migrateurs (milliers)', 'Aigle pêcheur', 'Tortue verte', 'Huîtrier pie africain'],
    acces: "Depuis Libreville en taxi ou voiture (30 min). Le plus accessible des parcs gabonais avec Pongara. Pirogue depuis le village d'Alibandeng. Aucun permis requis pour les visiteurs.",
    activites: ['Visite en pirogue des mangroves', 'Observation des oiseaux migrateurs', 'Baignade à Libreville Beach', 'Rencontre avec les communautés de pêcheurs Mpongwé'],
    anecdote: "Les herbiers marins d'Akanda sont la source d'alimentation principale des lamantins de l'estuaire. Ce mammifère marin, cousin de l'éléphant, peut mesurer 4 mètres et peser 600 kg. Sa discrétion le rend difficile à observer malgré sa présence régulière.",
  },
  {
    id: 'monts',
    name: 'Monts Birougou',
    fullName: 'Parc National des Monts de Cristal',
    province: 'Estuaire / Woleu-Ntem',
    created: '2002',
    area: '1 200',
    status: 'Biodiversité endémique NW',
    accent: '#1B4332',
    icon: 'gem',
    featured: false,
    shortDesc: "Les Monts de Cristal dominent la région de Libreville et protègent les sources de la plupart des rivières alimentant la capitale. Forêts d'altitude, chutes d'eau spectaculaires et endémisme remarquable.",
    histoire: "Les Monts de Cristal (800–900 m) doivent leur nom aux roches quartzites qui étincellent au soleil. Habités par les peuples Fang et Kota, ils ont longtemps été des lieux de cultes ancestraux. Classés en 2002, ils protègent des forêts d'altitude irremplaçables et les bassins versants qui alimentent Libreville en eau potable.",
    faune: ['Mandrill', 'Gorille de plaine', 'Chimpanzé', 'Perroquet gris du Gabon', 'Calao à casque jaune', 'Vipère du Gabon', 'Grenouille goliath (la plus grande du monde)', 'Céphalophe bai'],
    acces: "Depuis Libreville en 1h30 via la route de Kango. Plusieurs lodges écotouristiques disponibles. Idéal pour une escapade de week-end depuis la capitale. Guides certifiés disponibles.",
    activites: ['Randonnées guidées vers les chutes d\'eau', 'Observation des mandrilles', 'Visite des villages Fang traditionnels', 'Baignade dans les rivières de montagne', 'VTT sur les pistes forestières'],
    anecdote: "La grenouille Goliath, la plus grande grenouille du monde (32 cm, 3 kg), vit exclusivement dans les rivières des Monts de Cristal et de quelques zones de forêt gabonaise. Elle est menacée par la chasse pour sa consommation comme viande de brousse.",
  },
];

const FILTER_OPTIONS = [
  { id: 'all', label: 'Tous les parcs' },
  { id: 'faune', label: 'Grande faune' },
  { id: 'marine', label: 'Marin & côtier' },
  { id: 'foret', label: 'Forêt primaire' },
  { id: 'proche', label: 'Proche de Libreville' },
];

const FILTER_MAP = {
  faune:  ['lope','loango','ivindo','minkebe','moukalaba','bateke'],
  marine: ['loango','mayumba','pongara','akanda'],
  foret:  ['ivindo','minkebe','waka','birougou','lopori','mwagna'],
  proche: ['pongara','akanda','monts'],
};

/* ── Carte miniature province dans le parc ── */
function ParkCard({ park, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="park-small-card"
      style={{ '--accent-color': park.accent, display:'flex', flexDirection:'column' }}
    >
      <div className="park-small-province">{park.province}</div>
      <div className="park-small-name">{park.name}</div>
      <div className="park-small-year">Créé en {park.created} · {park.status}</div>
      <div className="park-small-desc">{park.shortDesc}</div>

      <div className="park-small-faune">
        <span style={{
          fontFamily:'var(--font-ui)', fontWeight:300, fontSize:'.58rem',
          letterSpacing:'.32em', textTransform:'uppercase',
          color:'var(--lagoon)', display:'block', marginBottom:6
        }}>Faune clé</span>
        {park.faune.slice(0, 4).join(' · ')}
        {park.faune.length > 4 && (
          <span style={{ color:'rgba(250,250,250,.28)' }}>
            {' '}+{park.faune.length - 4} espèces
          </span>
        )}
      </div>

      <div className="park-small-area">
        {park.area} km²
        <span>superficie</span>
      </div>

      {/* Détails dépliables */}
      {open && (
        <div style={{ marginTop:24 }}>
          <div style={{
            display:'flex', flexDirection:'column', gap:28,
            padding:'28px 0 0',
            borderTop:'1px solid rgba(64,145,108,.12)'
          }}>
            <div className="park-detail-block">
              <h4>Histoire</h4>
              <p className="park-history-text">{park.histoire}</p>
            </div>
            <div className="park-detail-block">
              <h4>Toute la faune</h4>
              <ul>{park.faune.map((f,i) => <li key={i}>{f}</li>)}</ul>
            </div>
            <div className="park-detail-block">
              <h4>Accès</h4>
              <p>{park.acces}</p>
            </div>
            <div className="park-detail-block">
              <h4>Activités</h4>
              <ul>{park.activites.map((a,i) => <li key={i}>{a}</li>)}</ul>
            </div>
            <div className="park-detail-block">
              <h4>Le savais-tu ?</h4>
              <p className="park-history-text" style={{ color:'rgba(212,175,55,.7)' }}>
                {park.anecdote}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bouton toujours en bas */}
      <button
        className={`park-toggle-btn${open ? ' open' : ''}`}
        style={{ marginTop:24 }}
        onClick={() => setOpen(!open)}
      >
        <span className="park-toggle-icon">{open ? '×' : '+'}</span>
        {open ? 'Réduire' : 'En savoir plus'}
      </button>
    </div>
  );
}

/* ── Parc featured (grand format) ── */
function ParkFeatured({ park, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginBottom: 3 }}>
      <div className="park-featured">
        {/* Image / placeholder */}
        <div className="park-img-wrap">
          <div className="park-img-placeholder"
               style={{ background:`linear-gradient(135deg, ${park.accent}22 0%, #060e09 100%)` }}>
            <Icon name={park.icon} size={88} strokeWidth={0.8} style={{ color: park.accent, opacity: .8 }}/>
          </div>
          <div className="park-img-overlay"/>
          <div className="park-img-badge">{park.status}</div>
        </div>

        {/* Infos */}
        <div className="park-info">
          <div className="park-number">0{index + 1}</div>

          <div>
            <div className="park-province-tag">{park.province}</div>
            <h2 className="park-name">{park.fullName}</h2>
            <div className="park-created">Créé en {park.created}</div>
            <div className="park-divider"/>
            <p className="park-desc-short">{park.shortDesc}</p>
          </div>

          <div>
            <div className="park-stats-row">
              <div className="park-stat">
                <div className="park-stat-val">{park.area}</div>
                <div className="park-stat-lbl">km² superficie</div>
              </div>
              <div className="park-stat">
                <div className="park-stat-val">{park.faune.length}</div>
                <div className="park-stat-lbl">espèces clés</div>
              </div>
              <div className="park-stat">
                <div className="park-stat-val">{park.activites.length}</div>
                <div className="park-stat-lbl">activités</div>
              </div>
            </div>

            <button
              className={`park-toggle-btn${open ? ' open' : ''}`}
              onClick={() => setOpen(!open)}
            >
              <span className="park-toggle-icon">{open ? '×' : '+'}</span>
              {open ? 'Réduire les détails' : 'Explorer ce parc en détail'}
            </button>
          </div>
        </div>
      </div>

      {/* Détails dépliables — rendu conditionnel, plus de max-height */}
      {open && (
        <div style={{
          background: '#091410',
          borderTop: '1px solid rgba(64,145,108,.08)',
          animation: 'fadeDown .35s ease-out forwards',
        }}>
          <div className="park-details-inner">
            <div className="park-detail-block">
              <h4>Histoire & contexte</h4>
              <p className="park-history-text">{park.histoire}</p>
              <br/>
              <h4 style={{ marginTop:16 }}>Le savais-tu ?</h4>
              <p className="park-history-text" style={{ color:'rgba(212,175,55,.7)' }}>
                {park.anecdote}
              </p>
            </div>
            <div className="park-detail-block">
              <h4>Faune observable</h4>
              <ul>{park.faune.map((f,i) => <li key={i}>{f}</li>)}</ul>
            </div>
            <div className="park-detail-block">
              <h4>Comment y accéder</h4>
              <p>{park.acces}</p>
              <br/>
              <h4 style={{ marginTop:16 }}>Activités sur place</h4>
              <ul>{park.activites.map((a,i) => <li key={i}>{a}</li>)}</ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE PRINCIPALE
═══════════════════════════════════════════════════════ */
export default function Parks() {
  const [filter, setFilter]   = useState('all');
  const navigate              = useNavigate();

  const featuredParks = PARKS.filter(p => p.featured);
  const smallParks    = PARKS.filter(p => !p.featured);

  const filteredSmall = filter === 'all'
    ? smallParks
    : smallParks.filter(p => FILTER_MAP[filter]?.includes(p.id));

  const filteredFeatured = filter === 'all'
    ? featuredParks
    : featuredParks.filter(p => FILTER_MAP[filter]?.includes(p.id));

  return (
    <>
      <Navbar/>
      <main className="parks-page">

        {/* ── Hero ── */}
        <section className="parks-hero">
          <div className="parks-hero-bg"/>
          <div className="container">
            <p className="s-label">Richesses naturelles</p>
            <h1 className="s-title">
              13 Parcs Nationaux<br/>
              <em style={{
                fontFamily:'var(--font-body)', fontStyle:'italic',
                fontSize:'.7em', color:'var(--fog)'
              }}>créés en 2002 pour protéger 11% du territoire</em>
            </h1>
            <p className="s-sub" style={{ maxWidth: 600 }}>
              En août 2002, le président Omar Bongo Ondimba signe un décret historique
              créant 13 parcs nationaux d'un seul coup, plaçant le Gabon parmi les
              nations les plus protectrices de leur environnement au monde.
            </p>
            <div className="parks-hero-stats">
              {[
                { val: '13',      lbl: 'Parcs nationaux' },
                { val: '29 000',  lbl: 'km² protégés' },
                { val: '11%',     lbl: 'du territoire' },
                { val: '800+',    lbl: 'espèces d\'oiseaux' },
                { val: '60 000',  lbl: 'éléphants de forêt' },
              ].map(s => (
                <div key={s.lbl} className="parks-hero-stat reveal">
                  <div className="parks-hero-stat-val">{s.val}</div>
                  <div className="parks-hero-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Filtres ── */}
        <div className="parks-filters">
          <div className="container">
            <div className="parks-filters-inner">
              {FILTER_OPTIONS.map(f => (
                <button
                  key={f.id}
                  className={`filter-btn${filter === f.id ? ' active' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Parcs featured ── */}
        {filteredFeatured.length > 0 && (
          <section className="parks-grid-section" style={{ paddingBottom: 0 }}>
            <div className="container">
              <p className="s-label reveal" style={{ marginBottom: 32 }}>
                Parcs incontournables
              </p>
            </div>
            {filteredFeatured.map((park, i) => (
              <div key={park.id} className="container" style={{ padding: 0, maxWidth: '100%' }}>
                <ParkFeatured park={park} index={i}/>
              </div>
            ))}
          </section>
        )}

        {/* ── Autres parcs ── */}
        {filteredSmall.length > 0 && (
          <section className="parks-grid-section" style={{ paddingTop: 48 }}>
            <div className="container">
              <p className="s-label reveal" style={{ marginBottom: 32 }}>
                Tous les parcs
              </p>
              <div className="parks-small-grid">
                {filteredSmall.map((park, i) => (
                  <ParkCard key={park.id} park={park} index={i}/>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Message si filtre vide */}
        {filteredFeatured.length === 0 && filteredSmall.length === 0 && (
          <div style={{ textAlign:'center', padding:'80px 24px',
            color:'rgba(250,250,250,.35)', fontFamily:'var(--font-body)',
            fontStyle:'italic', fontSize:'1.1rem' }}>
            Aucun parc dans cette catégorie.
          </div>
        )}

        {/* ── CTA ── */}
        <section style={{
          padding:'clamp(80px,10vh,140px) 0',
          background:'#080f12',
          textAlign:'center'
        }}>
          <div className="container">
            <p className="s-label gold reveal">Préparer votre visite</p>
            <h2 className="s-title reveal" style={{ maxWidth:580, margin:'0 auto' }}>
              Prêt à explorer les parcs du Gabon ?
            </h2>
            <div className="divider gold reveal" style={{ margin:'28px auto' }}/>
            <p className="s-sub reveal" style={{ margin:'0 auto 40px', textAlign:'center' }}>
              Tous les parcs sont gérés par l'Agence Nationale des Parcs Nationaux (ANPN).
              Un permis d'entrée est obligatoire pour chaque visite.
            </p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}
                 className="reveal">
              <button className="btn-gold" onClick={() => navigate('/travel')}>
                Préparer mon voyage
              </button>
              <button className="btn-ghost" onClick={() => navigate('/wildlife')}>
                Découvrir la faune
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}