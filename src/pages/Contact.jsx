import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { SITE, EMAILJS, isContactFormEnabled } from '../config/site';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Icon from '../components/Icon/Icon';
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
    q: "Explore Gabon est-il une agence de voyage ?",
    a: "Non. Explore Gabon est un guide de découverte indépendant : il rassemble des informations sur les provinces, les parcs, la faune et la culture du pays. Pour organiser un séjour, adressez-vous à une agence agréée ou aux services officiels du tourisme gabonais."
  },
  {
    q: "Comment organiser un voyage au Gabon ?",
    a: "Comptez quatre étapes : demander l'e-visa en ligne, faire le vaccin contre la fièvre jaune, réserver vols et hébergements, puis obtenir les permis d'entrée des parcs nationaux auprès de l'ANPN. La page Voyage détaille chaque étape."
  },
  {
    q: "Quelle est la meilleure période pour visiter ?",
    a: "La saison sèche (juin–septembre) est idéale pour les safaris et les randonnées en forêt. La saison des baleines à Loango coïncide avec cette période. Pour les tortues luth à Mayumba, préférez novembre–mars."
  },
  {
    q: "Faut-il un visa pour entrer au Gabon ?",
    a: "Oui, la plupart des nationalités ont besoin d'un visa. Il se demande en ligne (e-visa) sur le portail officiel gabonais, avant le départ. Les conditions évoluent : vérifiez-les toujours auprès des autorités avant de réserver."
  },
  {
    q: "Les parcs nationaux sont-ils accessibles toute l'année ?",
    a: "La plupart des parcs sont accessibles toute l'année, mais les pistes peuvent être impraticables en grande saison des pluies (novembre–janvier). Certains parcs comme Loango sont préférables en saison sèche pour les observations de faune."
  },
  {
    q: "Y a-t-il des vaccinations obligatoires ?",
    a: "La fièvre jaune est obligatoire. La prophylaxie antipaludéenne est fortement recommandée. Consultez votre médecin ou un centre de vaccinations internationales au moins 4 semaines avant le départ."
  },
  {
    q: "Quels types d'hébergements sont disponibles ?",
    a: "Du lodge écotouristique en pleine forêt aux hôtels de standing à Libreville, en passant par les camps de brousse dans les parcs. Privilégiez les structures écoresponsables qui emploient et soutiennent les communautés locales."
  },
];

const SUBJECTS = [
  { value: 'question',   label: 'Question sur un voyage au Gabon' },
  { value: 'correction', label: 'Signaler une erreur ou une info obsolète' },
  { value: 'suggestion', label: 'Suggérer un lieu ou un contenu' },
  { value: 'photo',      label: 'Proposer des photos' },
  { value: 'partenariat',label: 'Partenariat, presse ou collaboration' },
  { value: 'autre',      label: 'Autre demande' },
];

/* ═══════════════════════════════════════════════════
   PAGE PRINCIPALE
═══════════════════════════════════════════════════ */
export default function Contact() {
  const navigate = useNavigate();

  const EMPTY_FORM = {
    prenom: '', nom: '', email: '', sujet: '', pays: '', message: '', cgv: false,
  };
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});
  const [sendError, setSendError] = useState('');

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

  /*
   * Variables disponibles dans le modèle EmailJS :
   * {{from_name}}, {{reply_to}}, {{subject}}, {{country}}, {{message}}
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSendError('');
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (!isContactFormEnabled) {
      setSendError("L'envoi de messages n'est pas encore activé sur ce site. Merci de réessayer plus tard.");
      return;
    }
    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: `${form.prenom.trim()} ${form.nom.trim()}`,
          reply_to:  form.email.trim(),
          subject:   SUBJECTS.find(s => s.value === form.sujet)?.label ?? form.sujet,
          country:   form.pays.trim() || 'Non précisé',
          message:   form.message.trim(),
        },
        { publicKey: EMAILJS.publicKey }
      );
      setSent(true);
    } catch {
      setSendError("Le message n'a pas pu être envoyé. Vérifiez votre connexion et réessayez.");
    } finally {
      setLoading(false);
    }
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
            <p className="s-label">Contact</p>
            <h1 className="s-title" style={{maxWidth:600}}>
              Une question,<br/>
              <em style={{
                fontFamily:'var(--font-body)',fontStyle:'italic',
                fontSize:'.75em',color:'var(--fog)'
              }}>une suggestion ?</em>
            </h1>
            <div className="divider" style={{marginTop:24}}/>
            <p className="s-sub" style={{maxWidth:520}}>
              Une information à corriger, un lieu à ajouter, des photos à
              partager ou simplement une question sur le Gabon : écrivez-nous,
              chaque message est lu.
            </p>
          </div>
        </section>

        {/* ── LAYOUT ── */}
        <div className="contact-layout">

          {/* ── Infos gauche ── */}
          <div className="contact-info">

            <div>
              <div className="contact-info-label">Le projet</div>
              <div className="contact-info-title">Un guide pour découvrir le Gabon</div>
              <p className="contact-info-text">
                {SITE.name} est un guide de découverte indépendant, créé depuis
                Libreville pour faire connaître les provinces, les parcs
                nationaux, la faune et les cultures du pays. Ce n'est pas une
                agence de voyage : nous ne vendons ni séjours ni réservations.
              </p>
            </div>

            {(SITE.contactEmail || SITE.phone) && (
              <div>
                <div className="contact-info-label">Nous joindre</div>
                <div className="contact-info-title">{SITE.city}</div>
                {SITE.contactEmail && (
                  <a href={`mailto:${SITE.contactEmail}`} className="contact-info-link">
                    {SITE.contactEmail} →
                  </a>
                )}
                {SITE.phone && (
                  <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="contact-info-link">
                    {SITE.phone} →
                  </a>
                )}
              </div>
            )}

            <div>
              <div className="contact-info-label">Tourisme officiel</div>
              <p className="contact-info-text" style={{marginBottom:12}}>
                Pour les informations officielles, suivez les comptes du
                tourisme gabonais :
              </p>
              <div className="contact-socials">
                {SITE.officialLinks.map(s=>(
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
                { icon:'plane', text:'Vols directs depuis Paris (Air France), Istanbul (Turkish Airlines), Casablanca (Royal Air Maroc)' },
                { icon:'clock', text:'Décalage horaire : GMT+1 (même heure que Paris en hiver, -1h en été)' },
                { icon:'syringe', text:'Vaccin fièvre jaune obligatoire · Antipaludéen recommandé' },
                { icon:'banknote', text:'Monnaie : Franc CFA (XAF) · 1€ ≈ 655 XAF' },
                { icon:'thermometer', text:'Température moyenne : 25–30°C toute l\'année · Humidité élevée' },
                { icon:'clipboard', text:'Permis ANPN obligatoire pour l\'entrée dans les parcs nationaux' },
              ].map((item,i)=>(
                <div key={i} className="contact-practical-item">
                  <span className="contact-practical-icon"><Icon name={item.icon}/></span>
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
                  Merci pour votre message, il a bien été reçu.
                  Une réponse vous sera envoyée à l'adresse indiquée.
                </p>
                <button
                  className="btn-ghost"
                  style={{marginTop:8}}
                  onClick={()=>{setSent(false);setForm(EMPTY_FORM);}}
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
                  Écrivez-nous
                </h2>
                <p className="contact-form-sub">
                  Les champs marqués d'un astérisque sont obligatoires.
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

                  {/* Email / Pays */}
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
                      <label className="form-label">Pays de résidence</label>
                      <input
                        className="form-input"
                        name="pays"
                        value={form.pays}
                        onChange={handle}
                        placeholder="France"
                      />
                    </div>
                  </div>

                  {/* Sujet */}
                  <div className="form-group">
                    <label className="form-label">Sujet *</label>
                    <select
                      className="form-select"
                      name="sujet"
                      value={form.sujet}
                      onChange={handle}
                      style={errors.sujet ? {borderColor:'rgba(200,60,50,.6)'} : {}}
                    >
                      <option value="">Choisissez un sujet...</option>
                      {SUBJECTS.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    {errors.sujet && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.sujet}</span>}
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label className="form-label">Votre message *</label>
                    <textarea
                      className="form-textarea"
                      name="message"
                      value={form.message}
                      onChange={handle}
                      placeholder="Votre question, la page concernée, l'information à corriger..."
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
                        J'accepte que mes données soient utilisées uniquement pour
                        répondre à mon message, comme décrit dans les{' '}
                        <Link
                          to="/mentions-legales"
                          style={{ color:'var(--lagoon)', textDecoration:'underline' }}
                        >
                          mentions légales
                        </Link>.
                      </span>
                    </label>
                    {errors.cgv && <span style={{fontSize:'.7rem',color:'rgba(200,80,70,.8)'}}>{errors.cgv}</span>}
                  </div>

                  {sendError && (
                    <p role="alert" style={{fontSize:'.8rem',color:'rgba(220,100,90,.95)',margin:0}}>
                      {sendError}
                    </p>
                  )}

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
                        <span>Envoyer le message</span>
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