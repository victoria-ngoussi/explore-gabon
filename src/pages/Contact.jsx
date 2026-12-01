import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import arbresImg from '../assets/images/contact/arbres.webp';
import '../styles/global.css';
import './Contact.css';

/* ── Particules ── */
function Particles() {
  const pts = useRef(Array.from({length:14},(_,i)=>({
    id:i, l:`${5+Math.random()*90}%`,
    w:`${2+Math.random()*3.5}px`,
    delay:`${Math.random()*8}s`,
    dur:`${9+Math.random()*12}s`,
    dx:`${-40+Math.random()*80}px`,
  }))).current;
  return (
    <div className="contact-hero-particles">
      {pts.map(p=>(
        <span key={p.id} className="contact-particle" style={{
          left:p.l, bottom:0, width:p.w, height:p.w,
          animationDelay:p.delay, animationDuration:p.dur, '--dx':p.dx,
        }}/>
      ))}
    </div>
  );
}

/* ── FAQ item ── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open?' open':''}`} onClick={()=>setOpen(!open)}>
      <div className="faq-question">
        {q}
        <span className="faq-icon">+</span>
      </div>
      <div className="faq-answer">{a}</div>
    </div>
  );
}

const FAQS = [
  {
    q: "Comment organiser un voyage au Gabon ?",
    a: "Nous vous accompagnons de A à Z : visa, billets d'avion, hébergements, guides locaux certifiés et permis d'entrée dans les parcs nationaux. Remplissez le formulaire et nous vous répondrons sous 48h avec un devis personnalisé."
  },
  {
    q: "Quelle est la meilleure période pour visiter ?",
    a: "La saison sèche (juin–septembre) est idéale pour les safaris et les randonnées en forêt. La saison des baleines à Loango coïncide avec cette période. Pour les tortues luth à Mayumba, préférez novembre–mars."
  },
  {
    q: "Faut-il un visa pour entrer au Gabon ?",
    a: "Oui, la plupart des nationalités nécessitent un visa. Il peut être obtenu à l'arrivée à l'aéroport de Libreville (e-visa disponible sur le portail officiel gabonais). Nous vous guidons dans les démarches administratives."
  },
  {
    q: "Les parcs nationaux sont-ils accessibles toute l'année ?",
    a: "La plupart des parcs sont accessibles toute l'année, mais les pistes peuvent être impraticables en grande saison des pluies (novembre–janvier). Certains parcs comme Loango sont préférables en saison sèche pour les observations de faune."
  },
  {
    q: "Y a-t-il des vaccinations obligatoires ?",
    a: "La fièvre jaune est obligatoire. La prophylaxie antipaludéenne est fortement recommandée. Consultez votre médecin au moins 4 semaines avant le départ. Nous vous fournirons une liste complète des recommandations sanitaires."
  },
  {
    q: "Quels types d'hébergements sont disponibles ?",
    a: "Du lodge écotouristique en pleine forêt aux hôtels de standing à Libreville, en passant par les camps de brousse dans les parcs. Nous sélectionnons uniquement des hébergements respectueux de l'environnement et qui soutiennent les communautés locales."
  },
];

/* ═══════════════════════════════════════════════════
   PAGE PRINCIPALE
═══════════════════════════════════════════════════ */
export default function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    prenom: '', nom: '', email: '', telephone: '',
    sujet: '', pays: '', budget: '', message: '', cgv: false,
  });
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});

  const handle = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type==='checkbox' ? checked : value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.prenom.trim())  e.prenom  = 'Requis';
    if (!form.nom.trim())     e.nom     = 'Requis';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email invalide';
    if (!form.sujet)          e.sujet   = 'Choisissez un sujet';
    if (!form.message.trim()) e.message = 'Requis';
    if (!form.cgv)            e.cgv     = 'Vous devez accepter';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1800);
  };

  return (
    <>
      <Navbar/>
      <main className="contact-page">

        {/* ── HERO ── */}
        <section className="contact-hero">
        {/* Image de fond arbres */}
        <div style={{
          position:'absolute', inset:0,
          backgroundImage:`url(${arbresImg})`,
          backgroundSize:'cover',
          backgroundPosition:'center',
          transform:'scale(1.04)',
          animation:'heroBgZoom 18s ease-in-out infinite alternate',
        }}/>
        {/* Overlay dégradé */}
        <div className="contact-hero-bg"/>
        <style>{`@keyframes heroBgZoom{from{transform:scale(1)}to{transform:scale(1.06)}}`}</style>
          <Particles/>
          <div className="container">
            <p className="s-label">Nous contacter</p>
            <h1 className="s-title" style={{maxWidth:600}}>
              Planifiez votre<br/>
              <em style={{
                fontFamily:'var(--font-body)',fontStyle:'italic',
                fontSize:'.75em',color:'var(--fog)'
              }}>expédition au Gabon</em>
            </h1>
            <div className="divider" style={{marginTop:24}}/>
            <p className="s-sub" style={{maxWidth:520}}>
              Notre équipe de guides certifiés et de spécialistes du tourisme
              gabonais est à votre disposition pour organiser votre voyage
              sur mesure — de Libreville aux parcs les plus reculés.
            </p>
          </div>
        </section>

        {/* ── LAYOUT ── */}
        <div className="contact-layout">

          {/* ── Infos gauche ── */}
          <div className="contact-info">

            <div>
              <div className="contact-info-label">Notre mission</div>
              <div className="contact-info-title">Un voyage, une expérience unique</div>
              <p className="contact-info-text">
                Explore Gabon connecte les voyageurs du monde entier aux merveilles
                naturelles et culturelles du Gabon. Chaque voyage est conçu
                sur mesure, en collaboration avec les communautés locales et
                les éco-gardes des parcs nationaux.
              </p>
            </div>

            <div>
              <div className="contact-info-label">Nous joindre</div>
              <div className="contact-info-title">Libreville, Gabon</div>
              <p className="contact-info-text">
                Réponse garantie sous 48 heures ouvrées.
                Disponibles du lundi au vendredi, 8h–18h (heure de Libreville, GMT+1).
              </p>
              <a href="mailto:contact@exploregabon.ga" className="contact-info-link">
                contact@exploregabon.ga →
              </a>
              <a href="tel:+24101000000" className="contact-info-link">
                +241 01 00 00 00 →
              </a>
            </div>

            <div>
              <div className="contact-info-label">Suivez-nous</div>
              <div className="contact-socials">
                {[
                  { label:'Instagram', href:'https://www.instagram.com/ministeredutourismegabon/' },
                  { label:'Facebook',  href:'https://www.facebook.com/TourismeGOUVGA/' },
                  { label:'X',         href:'https://x.com/gabontourisme' },
                  { label:'YouTube',   href:'https://www.youtube.com/@gabontourisme' },
                ].map(s=>(
                  <a key={s.label} href={s.href}
                     target="_blank" rel="noopener noreferrer"
                     className="contact-social-btn">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-practical">
              <div className="contact-practical-title">Infos pratiques</div>
              {[
                { icon:'✈️', text:'Vols directs depuis Paris (Air France), Istanbul (Turkish Airlines), Casablanca (Royal Air Maroc)' },
                { icon:'🕐', text:'Décalage horaire : GMT+1 (même heure que Paris en hiver, -1h en été)' },
                { icon:'💉', text:'Vaccin fièvre jaune obligatoire · Antipaludéen recommandé' },
                { icon:'💵', text:'Monnaie : Franc CFA (XAF) · 1€ ≈ 655 XAF' },
                { icon:'🌡️', text:'Température moyenne : 25–30°C toute l\'année · Humidité élevée' },
                { icon:'📋', text:'Permis ANPN obligatoire pour l\'entrée dans les parcs nationaux' },
              ].map((item,i)=>(
                <div key={i} className="contact-practical-item">
                  <span className="contact-practical-icon">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

          </div>

          {/* ── Formulaire droite ── */}
          <div className="contact-form-wrap">
            {sent ? (
              <div className="contact-success">
                <div className="contact-success-icon">✓</div>
                <div className="contact-success-title">Message envoyé !</div>
                <p className="contact-success-text">
                  Merci pour votre message. Notre équipe vous répondra
                  sous 48 heures ouvrées avec une proposition personnalisée.
                </p>
                <button
                  className="btn-ghost"
                  style={{marginTop:8}}
                  onClick={()=>{setSent(false);setForm({prenom:'',nom:'',email:'',telephone:'',sujet:'',pays:'',budget:'',message:'',cgv:false});}}
                >
                  Envoyer un autre message
                </button>
                <button
                  className="btn-gold"
                  style={{marginTop:8}}
                  onClick={()=>navigate('/parks')}
                >
                  Découvrir les parcs
                </button>
              </div>
            ) : (
              <>
                <h2 className="contact-form-title">
                  Parlez-nous<br/>de votre projet
                </h2>
                <p className="contact-form-sub">
                  Remplissez ce formulaire et nous vous préparerons
                  une proposition sur mesure sous 48h.
                </p>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>

                  {/* Prénom / Nom */}
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Prénom *</label>
                      <input
                        className="form-input"
                        name="prenom"
                        value={form.prenom}
                        onChange={handle}
                        placeholder="Jean"
                        style={errors.prenom ? {borderColor:'rgba(200,60,50,.6)'} : {}}
                      />
                      {errors.prenom && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.prenom}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Nom *</label>
                      <input
                        className="form-input"
                        name="nom"
                        value={form.nom}
                        onChange={handle}
                        placeholder="Dupont"
                        style={errors.nom ? {borderColor:'rgba(200,60,50,.6)'} : {}}
                      />
                      {errors.nom && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.nom}</span>}
                    </div>
                  </div>

                  {/* Email / Téléphone */}
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        className="form-input"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handle}
                        placeholder="jean@email.com"
                        style={errors.email ? {borderColor:'rgba(200,60,50,.6)'} : {}}
                      />
                      {errors.email && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Téléphone</label>
                      <input
                        className="form-input"
                        name="telephone"
                        type="tel"
                        value={form.telephone}
                        onChange={handle}
                        placeholder="+33 6 00 00 00 00"
                      />
                    </div>
                  </div>

                  {/* Sujet */}
                  <div className="form-group">
                    <label className="form-label">Sujet de la demande *</label>
                    <select
                      className="form-select"
                      name="sujet"
                      value={form.sujet}
                      onChange={handle}
                      style={errors.sujet ? {borderColor:'rgba(200,60,50,.6)'} : {}}
                    >
                      <option value="">Choisissez un sujet...</option>
                      <option value="safari">Safari & observation de la faune</option>
                      <option value="parcs">Visite des parcs nationaux</option>
                      <option value="aventure">Expédition aventure en forêt</option>
                      <option value="baleine">Whale watching & faune marine</option>
                      <option value="culture">Tourisme culturel & ethnique</option>
                      <option value="groupe">Voyage en groupe (10+ personnes)</option>
                      <option value="presse">Presse & partenariat médias</option>
                      <option value="autre">Autre demande</option>
                    </select>
                    {errors.sujet && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.sujet}</span>}
                  </div>

                  {/* Pays / Budget */}
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Pays de résidence</label>
                      <input
                        className="form-input"
                        name="pays"
                        value={form.pays}
                        onChange={handle}
                        placeholder="France"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Budget estimé (€)</label>
                      <select
                        className="form-select"
                        name="budget"
                        value={form.budget}
                        onChange={handle}
                      >
                        <option value="">Sélectionner...</option>
                        <option value="500-1500">500 – 1 500 €</option>
                        <option value="1500-3000">1 500 – 3 000 €</option>
                        <option value="3000-6000">3 000 – 6 000 €</option>
                        <option value="6000+">6 000 € et plus</option>
                        <option value="nd">Non défini</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label className="form-label">Votre message *</label>
                    <textarea
                      className="form-textarea"
                      name="message"
                      value={form.message}
                      onChange={handle}
                      placeholder="Décrivez votre projet de voyage : dates souhaitées, nombre de personnes, intérêts particuliers, questions spécifiques..."
                      style={errors.message ? {borderColor:'rgba(200,60,50,.6)'} : {}}
                    />
                    {errors.message && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.message}</span>}
                  </div>

                  {/* CGV */}
                  <div className="form-group">
                    <label className="form-check">
                      <input
                        type="checkbox"
                        name="cgv"
                        checked={form.cgv}
                        onChange={handle}
                      />
                      <span className="form-check-label">
                        J'accepte que mes données soient utilisées pour traiter
                        ma demande conformément à la{' '}
                        <button
                          type="button"
                          onClick={()=>alert('Politique de confidentialité à venir.')}
                          style={{
                            background:'none',border:'none',padding:0,
                            color:'var(--lagoon)',cursor:'pointer',
                            fontFamily:'inherit',fontSize:'inherit',
                            letterSpacing:'inherit',textDecoration:'underline',
                          }}
                        >
                          politique de confidentialité
                        </button>.
                      </span>
                    </label>
                    {errors.cgv && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.cgv}</span>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span>Envoi en cours</span>
                        <span style={{
                          width:14,height:14,border:'1.5px solid rgba(13,27,30,.4)',
                          borderTop:'1.5px solid var(--ink)',borderRadius:'50%',
                          animation:'spin .7s linear infinite',display:'inline-block'
                        }}/>
                      </>
                    ) : (
                      <>
                        <span>Envoyer ma demande</span>
                        <span className="contact-submit-icon">→</span>
                      </>
                    )}
                  </button>
                  <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

                </form>
              </>
            )}
          </div>
        </div>

        {/* ── FAQ ── */}
        <section className="contact-faq">
          <div className="container">
            <p className="s-label reveal">Questions fréquentes</p>
            <h2 className="s-title reveal reveal-d1">
              Tout ce que vous devez savoir
            </h2>
            <div className="contact-faq-grid">
              {FAQS.map((f,i)=>(
                <FaqItem key={i} q={f.q} a={f.a}/>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer/>
    </>
  );
}