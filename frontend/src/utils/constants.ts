// Réseaux sociaux
export const RESEAUX_SOCIAUX = [
  { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/croixrougecm' },
  { name: 'Twitter', icon: 'Twitter', url: 'https://twitter.com/croixrougecm' },
  { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/croixrougecm' },
  { name: 'LinkedIn', icon: 'Linkedin', url: 'https://linkedin.com/company/croixrougecm' },
  { name: 'YouTube', icon: 'Youtube', url: 'https://youtube.com/croixrougecm' }
];

// Contact
export const CONTACT = {
  telephone: '+237 222 22 00 00',
  urgence: '1515',
  email: 'contact@croixrouge-cameroun.org',
  whatsapp: '+237 6 77 77 77 77',
  adresse: 'Avenue Winston Churchill, Bastos, Yaoundé - Cameroun'
};

// Navigation publique
export const NAVIGATION_PUBLIQUE = [
  { name: 'Accueil', href: '/' },
  { name: 'À propos', href: '/a-propos' },
  { name: 'Nos Services', href: '/services' },
  { name: 'Formations', href: '/formations' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '#contact' }
];

// Méthodes de paiement
export const METHODES_PAIEMENT = [
  { 
    value: 'mobile_money', 
    label: 'Mobile Money',
    description: 'Orange Money, MTN Mobile Money, Express Union'
  },
  { 
    value: 'carte', 
    label: 'Carte bancaire',
    description: 'Visa, Mastercard'
  },
  { 
    value: 'virement', 
    label: 'Virement bancaire',
    description: 'Virement depuis votre banque'
  },
  { 
    value: 'especes', 
    label: 'Espèces',
    description: 'Directement à nos bureaux'
  }
];

// Types de formations
export const TYPES_FORMATION = [
  'Premiers secours',
  'Santé communautaire',
  'Gestion des catastrophes',
  'Protection de l\'enfance',
  'Lutte contre les épidémies',
  'Secourisme en entreprise'
];

// Statuts des articles
export const STATUTS_ARTICLE = [
  { value: 'brouillon', label: 'Brouillon', color: 'default' },
  { value: 'publie', label: 'Publié', color: 'success' },
  { value: 'archive', label: 'Archivé', color: 'info' }
];

// Catégories d'articles
export const CATEGORIES_ARTICLE = [
  'Actualités',
  'Événements',
  'Urgences',
  'Témoignages',
  'Formations',
  'Santé'
];

// Rôles utilisateurs
export const ROLES = [
  { value: 'admin', label: 'Administrateur' },
  { value: 'editeur', label: 'Éditeur' },
  { value: 'support', label: 'Support' }
];

// Statuts des demandes support
export const STATUTS_SUPPORT = [
  { value: 'ouverte', label: 'Ouverte', color: 'info' },
  { value: 'en_cours', label: 'En cours', color: 'warning' },
  { value: 'resolue', label: 'Résolue', color: 'success' },
  { value: 'fermee', label: 'Fermée', color: 'default' }
];

// Priorités des demandes support
export const PRIORITES_SUPPORT = [
  { value: 'basse', label: 'Basse', color: 'info' },
  { value: 'moyenne', label: 'Moyenne', color: 'warning' },
  { value: 'haute', label: 'Haute', color: 'warning' },
  { value: 'urgente', label: 'Urgente', color: 'danger' }
];
