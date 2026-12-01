/*
 * Configuration centrale du site.
 * Toutes les informations « de marque » sont ici : pour adapter le site
 * à un autre propriétaire (agence, office du tourisme…), il suffit de
 * modifier ce fichier — et les variables du fichier .env pour l'envoi
 * des messages.
 */

export const SITE = {
  name: 'Explore Gabon',
  tagline: 'Un voyage au cœur de la nature équatoriale africaine.',
  owner: 'NGOUSSI KOUMBA Victoria Venus',
  city: 'Libreville, Gabon',

  // Laisser à null pour ne rien afficher sur le site.
  contactEmail: null,
  phone: null,

  // Réseaux sociaux du site lui-même (vide tant qu'ils n'existent pas).
  socials: [
    // { label: 'Instagram', short: 'IG', href: 'https://instagram.com/...' },
  ],

  // Ressources officielles : présentées comme telles, jamais comme nos comptes.
  officialLinks: [
    { label: 'Ministère du Tourisme', short: 'IG', href: 'https://www.instagram.com/ministeredutourismegabon/' },
    { label: 'Tourisme Gabon (Facebook)', short: 'FB', href: 'https://www.facebook.com/TourismeGOUVGA/' },
    { label: 'Gabon Tourisme (X)', short: 'X', href: 'https://x.com/gabontourisme' },
    { label: 'Gabon Tourisme (YouTube)', short: 'YT', href: 'https://www.youtube.com/@gabontourisme' },
  ],
};

/*
 * Envoi du formulaire de contact via EmailJS (https://www.emailjs.com).
 * Les clés sont lues dans le fichier .env (voir .env.example) et ne sont
 * jamais écrites dans le code. L'adresse qui reçoit les messages est
 * réglée dans le tableau de bord EmailJS, pas ici.
 */
export const EMAILJS = {
  serviceId:  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey:  import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const isContactFormEnabled = Boolean(
  EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey
);
