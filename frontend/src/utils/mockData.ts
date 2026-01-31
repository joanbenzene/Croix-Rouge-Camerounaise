export interface Article {
  id: string;
  titre: string;
  slug: string;
  contenu: string;
  resume: string;
  image: string;
  categorie: string;
  tags: string[];
  auteur: {
    id?: string;
    nom: string;
    prenom?: string;
    avatar: string;
    role?: string;
  };
  datePublication: string;
  statut: 'brouillon' | 'publie' | 'archive';
  approuve: boolean;
  vues: number;
  likes?: number;
}

interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: 'admin' | 'editeur' | 'support';
  statut: 'actif' | 'inactif' | 'suspendu';
  avatar: string;
  dateCreation: string;
  derniereConnexion: string;
}

interface Formation {
  id: string;
  titre: string;
  slug: string;
  description: string;
  duree: string;
  niveau: string;
  prix: number;
  image: string;
  prochaineCession: string;
  dateDebut?: string;
  nbParticipants: number;
  inscrits?: number;
  capacite?: number;
  programme: string[];
  statut: 'à venir' | 'en cours' | 'terminée';
}

interface DemandeSupport {
  id: string;
  titre?: string;
  sujet: string;
  message: string;
  description?: string;
  categorie: string;
  priorite: 'basse' | 'moyenne' | 'haute' | 'urgente';
  statut: 'en_attente' | 'en_cours' | 'resolue' | 'fermee';
  demandeur: {
    nom: string;
    email: string;
    avatar: string;
  };
  dateCreation: string;
  dateModification: string;
  reponses?: {
    id: string;
    message: string;
    auteur: {
      nom: string;
      role: string;
    };
    dateCreation: string;
  }[];
}

interface Statistiques {
  utilisateursTotal: number;
  utilisateursActifs: number;
  articlesPublies: number;
  articlesEnAttente: number;
  donsTotal: number;
  donsMoisActuel: number;
  benevoles: number;
  // Propriétés supplémentaires pour compatibilité
  totalUtilisateurs?: number;
  montantTotalDons?: number;
  totalFormations?: number;
  totalEditeurs?: number;
  totalSupport?: number;
  visitesJour?: number;
  demandesOuvertes?: number;
  demandesResolues?: number;
  totalArticles?: number;
  visitesMois?: number;
  articlesBrouillon?: number;
  formationsActives: number;
  vuesTotal: number;
  vuesMoisActuel: number;
}

// Mock Articles
export const mockArticles: Article[] = [
  {
    id: '1',
    titre: 'Grande campagne de don de sang à Yaoundé',
    slug: 'campagne-don-sang-yaounde-2026',
    contenu: `La Croix Rouge Camerounaise lance une grande campagne de don de sang qui se tiendra du 15 au 20 février 2026 à Yaoundé. Cette initiative vise à reconstituer les stocks de sang qui ont atteint un niveau critique.

**Pourquoi donner son sang ?**
Le don de sang est un geste solidaire et généreux qui permet de sauver des vies. Chaque don peut sauver jusqu'à 3 vies. Au Cameroun, nous avons besoin d'environ 100 000 poches de sang par an pour répondre aux besoins des hôpitaux.

**Où et quand donner ?**
- Centre de transfusion sanguine de Bastos
- Du lundi au vendredi : 8h - 16h
- Samedi : 8h - 12h

**Conditions pour donner son sang :**
- Être âgé de 18 à 65 ans
- Peser au moins 50 kg
- Être en bonne santé
- Ne pas avoir donné son sang dans les 3 derniers mois

Venez nombreux participer à ce geste de solidarité !`,
    resume: 'Du 15 au 20 février 2026, participez à notre grande campagne de don de sang à Yaoundé et sauvez des vies.',
    image: '/images/don-sang.jpg',
    categorie: 'Événements',
    tags: ['don de sang', 'santé', 'solidarité', 'yaoundé'],
    auteur: {
      id: '1',
      nom: 'Ngono',
      prenom: 'Marie',
      avatar: '/images/avatars/marie.jpg',
      role: 'editeur'
    },
    datePublication: '2026-01-15',
    statut: 'publie',
    approuve: true,
    vues: 2847,
    likes: 234
  },
  {
    id: '2',
    titre: 'Formation PSC1 : Devenez secouriste',
    slug: 'formation-psc1-secourisme',
    contenu: `Apprenez les gestes qui sauvent avec notre formation PSC1 (Prévention et Secours Civiques de niveau 1). Cette formation est ouverte à tous et ne nécessite aucun prérequis.

**Programme de la formation :**
- Protection, alerte, secourir
- La victime s'étouffe
- La victime saigne abondamment
- La victime est inconsciente
- La victime ne respire pas
- La victime se plaint d'un malaise
- La victime se plaint après un traumatisme

**Informations pratiques :**
- Durée : 7 heures
- Tarif : 15 000 FCFA
- Prochaine session : 5-6 mars 2026
- Lieu : Centre de formation CRC Bastos

À l'issue de la formation, vous recevrez un certificat de compétences reconnu par l'État.`,
    resume: 'Inscrivez-vous à notre formation PSC1 et apprenez les gestes qui sauvent en 7 heures de formation pratique.',
    image: '/images/formation-psc1.jpg',
    categorie: 'Formations',
    tags: ['formation', 'premiers secours', 'PSC1', 'secourisme'],
    auteur: {
      id: '2',
      nom: 'Kamga',
      prenom: 'Jean-Paul',
      avatar: '/images/avatars/jeanpaul.jpg',
      role: 'editeur'
    },
    datePublication: '2026-01-20',
    statut: 'publie',
    approuve: true,
    vues: 1823,
    likes: 156
  },
  {
    id: '3',
    titre: 'Intervention d\'urgence suite aux inondations à Douala',
    slug: 'inondations-douala-intervention-urgence',
    contenu: `Nos équipes de secours sont mobilisées depuis le 10 janvier pour porter assistance aux sinistrés des inondations qui ont touché plusieurs quartiers de Douala.

**Bilan de l'intervention :**
- 350 familles assistées
- 80 tonnes de vivres distribuées
- 1200 kits d'hygiène remis
- 5 points d'eau potable installés

**Besoins urgents :**
Nous lançons un appel à la solidarité pour :
- Couvertures et moustiquaires
- Produits d'hygiène
- Eau potable
- Kits alimentaires

Vos dons sont essentiels pour nous permettre de continuer à aider les populations affectées.`,
    resume: 'Nos équipes interviennent auprès des sinistrés des inondations à Douala. Aidez-nous à les soutenir.',
    image: '/images/inondations-douala.jpg',
    categorie: 'Urgences',
    tags: ['urgence', 'inondations', 'douala', 'aide humanitaire'],
    auteur: {
      id: '3',
      nom: 'Mballa',
      prenom: 'Sophie',
      avatar: '/images/avatars/sophie.jpg',
      role: 'editeur'
    },
    datePublication: '2026-01-12',
    statut: 'publie',
    approuve: true,
    vues: 5234,
    likes: 487
  },
  {
    id: '4',
    titre: 'Nouveau centre de formation à Bafoussam',
    slug: 'nouveau-centre-formation-bafoussam',
    contenu: `Nous sommes heureux d'annoncer l'ouverture de notre nouveau centre de formation à Bafoussam. Ce centre permettra d'étendre notre offre de formation aux régions de l'Ouest Cameroun.

**Équipements du centre :**
- Salles de cours modernes
- Matériel de simulation médicale
- Bibliothèque spécialisée
- Espaces de détente

**Formations proposées :**
- PSC1 (Prévention et Secours Civiques)
- Formation des formateurs
- Secourisme en milieu professionnel
- Premiers secours en entreprise

L'inauguration officielle aura lieu le 15 mars 2026.`,
    resume: 'Ouverture d\'un nouveau centre de formation à Bafoussam pour étendre nos services dans l\'Ouest Cameroun.',
    image: '/images/centre-bafoussam.jpg',
    categorie: 'Actualités',
    tags: ['formation', 'bafoussam', 'extension', 'infrastructure'],
    auteur: {
      id: '1',
      nom: 'Ngono',
      prenom: 'Marie',
      avatar: '/images/avatars/marie.jpg',
      role: 'editeur'
    },
    datePublication: '2026-01-25',
    statut: 'publie',
    approuve: false,
    vues: 0,
    likes: 0
  },
  {
    id: '5',
    titre: 'Campagne de vaccination contre la polio',
    slug: 'campagne-vaccination-polio-2026',
    contenu: `La Croix Rouge Camerounaise participe activement à la campagne nationale de vaccination contre la polio organisée par le Ministère de la Santé Publique.

**Objectifs de la campagne :**
- Vacciner 95% des enfants de 0 à 5 ans
- Éliminer la transmission du poliovirus
- Renforcer la surveillance épidémiologique

**Période de vaccination :**
Du 1er au 15 mars 2026 dans toutes les régions du Cameroun.

**Rôle de la Croix Rouge :**
- Mobilisation communautaire
- Sensibilisation des populations
- Distribution des vaccins
- Suivi post-vaccinal

Ensemble, protégeons nos enfants contre la polio !`,
    resume: 'Participez à la campagne nationale de vaccination contre la polio du 1er au 15 mars 2026.',
    image: '/images/vaccination-polio.jpg',
    categorie: 'Santé',
    tags: ['vaccination', 'polio', 'santé publique', 'enfants'],
    auteur: {
      id: '2',
      nom: 'Kamga',
      prenom: 'Jean-Paul',
      avatar: '/images/avatars/jeanpaul.jpg',
      role: 'editeur'
    },
    datePublication: '2026-01-28',
    statut: 'publie',
    approuve: false,
    vues: 0,
    likes: 0
  }
];

// Mock Formations
export const mockFormations: Formation[] = [
  {
    id: '1',
    titre: 'Formation PSC1 - Prévention et Secours Civiques',
    slug: 'formation-psc1',
    description: 'Apprenez les gestes de premiers secours qui sauvent. Formation certifiante reconnue par l\'État.',
    duree: '7 heures',
    niveau: 'Débutant',
    prix: 15000,
    image: '/images/formation-psc1.jpg',
    prochaineCession: '2026-03-05',
    dateDebut: '2026-03-05',
    nbParticipants: 15,
    inscrits: 12,
    capacite: 20,
    programme: [
      'Protection, alerte, secourir',
      'La victime s\'étouffe',
      'La victime saigne abondamment',
      'La victime est inconsciente',
      'La victime ne respire pas',
      'La victime se plaint d\'un malaise',
      'La victime se plaint après un traumatisme'
    ],
    statut: 'à venir'
  },
  {
    id: '2',
    titre: 'Secourisme en Entreprise',
    slug: 'secourisme-entreprise',
    description: 'Formation adaptée aux besoins des entreprises pour former leurs Sauveteurs Secouristes du Travail (SST).',
    duree: '14 heures',
    niveau: 'Débutant',
    prix: 25000,
    image: '/images/formation-sst.jpg',
    prochaineCession: '2026-03-12',
    dateDebut: '2026-03-12',
    nbParticipants: 10,
    inscrits: 8,
    capacite: 15,
    programme: [
      'Prévention des risques professionnels',
      'Protection et prévention',
      'Examen de la victime',
      'Alerte aux services de secours',
      'Gestes de secours d\'urgence'
    ],
    statut: 'à venir'
  }
];

// Mock Demandes Support
export const mockDemandesSupport: DemandeSupport[] = [
  {
    id: '1',
    titre: 'Problème de connexion au portail donateur',
    sujet: 'Problème de connexion au portail donateur',
    message: 'Impossible de me connecter au portail donateur depuis ce matin. Le message d\'erreur indique "identifiants incorrects" alors que j\'utilise les bons identifiants.',
    description: 'Impossible de me connecter au portail donateur depuis ce matin. Le message d\'erreur indique "identifiants incorrects" alors que j\'utilise les bons identifiants.',
    categorie: 'Technique',
    priorite: 'moyenne',
    statut: 'en_cours',
    demandeur: {
      nom: 'Alice Fotso',
      email: 'alice.fotso@email.com',
      avatar: '/images/avatars/alice.jpg'
    },
    dateCreation: '2026-01-27T09:30:00',
    dateModification: '2026-01-27T14:20:00',
    reponses: [
      {
        id: '1',
        message: 'Bonjour Alice, nous avons identifié le problème. Il s\'agit d\'un bug temporaire sur le portail. Nous travaillons à sa résolution. En attendant, vous pouvez utiliser l\'application mobile.',
        auteur: {
          nom: 'Marie Essono',
          role: 'Support'
        },
        dateCreation: '2026-01-27T10:15:00'
      },
      {
        id: '2',
        message: 'Le problème a été résolu. Vous pouvez maintenant vous connecter normalement. N\'hésitez pas à nous contacter si vous rencontrez d\'autres difficultés.',
        auteur: {
          nom: 'Admin Principal',
          role: 'Administrateur'
        },
        dateCreation: '2026-01-27T14:20:00'
      }
    ]
  },
  {
    id: '2',
    titre: 'Question sur les formations disponibles',
    sujet: 'Question sur les formations disponibles',
    message: 'Bonjour, je souhaiterais savoir quelles sont les formations disponibles ce trimestre et comment puis-je m\'inscrire ?',
    description: 'Bonjour, je souhaiterais savoir quelles sont les formations disponibles ce trimestre et comment puis-je m\'inscrire ?',
    categorie: 'Information',
    priorite: 'basse',
    statut: 'en_attente',
    demandeur: {
      nom: 'Bernard Tchounkeu',
      email: 'bernard.t@email.com',
      avatar: '/images/avatars/bernard.jpg'
    },
    dateCreation: '2026-01-28T08:15:00',
    dateModification: '2026-01-28T08:15:00',
    reponses: [
      {
        id: '3',
        message: 'Bonjour Bernard, nous proposons actuellement deux formations ce trimestre : "Premiers Secours" et "Secourisme en Entreprise". Vous pouvez vous inscrire directement sur notre site web dans la section Formations.',
        auteur: {
          nom: 'Marie Essono',
          role: 'Support'
        },
        dateCreation: '2026-01-28T09:30:00'
      }
    ]
  },
  {
    id: '3',
    titre: 'Reçu fiscal non reçu',
    sujet: 'Reçu fiscal non reçu',
    message: 'J\'ai effectué un don il y a 2 mois mais je n\'ai toujours pas reçu mon reçu fiscal. Pouvez-vous vérifier ?',
    description: 'J\'ai effectué un don il y a 2 mois mais je n\'ai toujours pas reçu mon reçu fiscal. Pouvez-vous vérifier ?',
    categorie: 'Dons',
    priorite: 'haute',
    statut: 'resolue',
    demandeur: {
      nom: 'Catherine Manga',
      email: 'catherine.manga@email.com',
      avatar: '/images/avatars/catherine.jpg'
    },
    dateCreation: '2026-01-25T16:45:00',
    dateModification: '2026-01-26T11:30:00',
    reponses: [
      {
        id: '4',
        message: 'Bonjour Catherine, nous avons vérifié votre don du mois dernier. Le reçu fiscal a été envoyé à votre adresse email. Si vous ne l\'avez pas reçu, vérifiez votre dossier spam.',
        auteur: {
          nom: 'Marie Essono',
          role: 'Support'
        },
        dateCreation: '2026-01-26T09:15:00'
      },
      {
        id: '5',
        message: 'Nous avons renvoyé le reçu fiscal à votre adresse email. Vous devriez le recevoir dans les prochaines minutes.',
        auteur: {
          nom: 'Admin Principal',
          role: 'Administrateur'
        },
        dateCreation: '2026-01-26T11:30:00'
      }
    ]
  }
];

// Mock Statistiques
export const mockStatistiques: Statistiques = {
  utilisateursTotal: 1247,
  utilisateursActifs: 892,
  articlesPublies: 156,
  articlesEnAttente: 23,
  donsTotal: 45680000,
  donsMoisActuel: 3240000,
  benevoles: 456,
  formationsActives: 2, // Corrigé pour correspondre au nombre réel de formations
  vuesTotal: 234567,
  vuesMoisActuel: 18943,
  // Propriétés supplémentaires
  totalUtilisateurs: 1247,
  montantTotalDons: 45680000,
  totalFormations: 2, // Corrigé pour correspondre au nombre réel de formations
  totalEditeurs: 2, // Corrigé pour correspondre au nombre réel d'éditeurs
  totalSupport: 1, // Corrigé pour correspondre au nombre réel de support
  visitesJour: 1250,
  demandesOuvertes: 2, // Corrigé pour correspondre aux données réelles
  demandesResolues: 1, // Corrigé pour correspondre aux données réelles
  totalArticles: 3, // Corrigé pour correspondre au nombre réel d'articles
  visitesMois: 37500,
  articlesBrouillon: 0 // Corrigé car tous les articles sont publiés
};

// Mock Publications
interface Publication {
  id: string;
  titre: string;
  contenu: string;
  auteur: string;
  datePublication: string;
  statut: string;
}

export const mockPublications: Publication[] = [
  {
    id: '1',
    titre: 'Campagne de sensibilisation',
    contenu: 'Lancement de notre nouvelle campagne de sensibilisation...',
    auteur: 'Marie Dupont',
    datePublication: '2026-01-25',
    statut: 'publie'
  }
];

// Mock Dons
interface Don {
  id: string;
  donateur: string;
  montant: number;
  date: string;
  methode: string;
  statut: string;
}

export const mockDons: Don[] = [
  {
    id: '1',
    donateur: 'Alice Fotso',
    montant: 50000,
    date: '2026-01-27',
    methode: 'Mobile Money',
    statut: 'confirmé'
  },
  {
    id: '2',
    donateur: 'Bernard Tchounkeu',
    montant: 25000,
    date: '2026-01-26',
    methode: 'Carte bancaire',
    statut: 'confirmé'
  },
  {
    id: '3',
    donateur: 'Catherine Manga',
    montant: 100000,
    date: '2026-01-25',
    methode: 'Virement',
    statut: 'en attente'
  }
];

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    nom: 'Nkoulou',
    prenom: 'Pierre',
    email: 'pierre.nkoulou@crc.cm',
    telephone: '+237 699 123 456',
    role: 'admin',
    statut: 'actif',
    avatar: '/images/avatars/pierre.jpg',
    dateCreation: '2025-01-15',
    derniereConnexion: '2026-01-29'
  },
  {
    id: '2',
    nom: 'Kamga',
    prenom: 'Jean-Paul',
    email: 'jeanpaul.kamga@crc.cm',
    telephone: '+237 677 234 567',
    role: 'editeur',
    statut: 'actif',
    avatar: '/images/avatars/jeanpaul.jpg',
    dateCreation: '2025-03-20',
    derniereConnexion: '2026-01-28'
  },
  {
    id: '3',
    nom: 'Mballa',
    prenom: 'Marie',
    email: 'marie.mballa@crc.cm',
    telephone: '+237 655 345 678',
    role: 'editeur',
    statut: 'actif',
    avatar: '/images/avatars/marie.jpg',
    dateCreation: '2025-05-10',
    derniereConnexion: '2026-01-27'
  },
  {
    id: '4',
    nom: 'Tchounkeu',
    prenom: 'Bernard',
    email: 'bernard.tchounkeu@crc.cm',
    telephone: '+237 699 456 789',
    role: 'support',
    statut: 'actif',
    avatar: '/images/avatars/bernard.jpg',
    dateCreation: '2025-07-05',
    derniereConnexion: '2026-01-29'
  },
  {
    id: '5',
    nom: 'Fotso',
    prenom: 'Alice',
    email: 'alice.fotso@crc.cm',
    telephone: '+237 677 567 890',
    role: 'support',
    statut: 'actif',
    avatar: '/images/avatars/alice.jpg',
    dateCreation: '2025-09-12',
    derniereConnexion: '2026-01-26'
  },
  {
    id: '6',
    nom: 'Manga',
    prenom: 'Catherine',
    email: 'catherine.manga@crc.cm',
    telephone: '+237 655 678 901',
    role: 'editeur',
    statut: 'suspendu',
    avatar: '/images/avatars/catherine.jpg',
    dateCreation: '2025-11-08',
    derniereConnexion: '2026-01-20'
  },
  {
    id: '7',
    nom: 'Douala',
    prenom: 'Michel',
    email: 'michel.douala@crc.cm',
    telephone: '+237 699 789 012',
    role: 'admin',
    statut: 'actif',
    avatar: '/images/avatars/michel.jpg',
    dateCreation: '2025-02-28',
    derniereConnexion: '2026-01-29'
  },
  {
    id: '8',
    nom: 'Yaounde',
    prenom: 'Sophie',
    email: 'sophie.yaounde@crc.cm',
    telephone: '+237 677 890 123',
    role: 'support',
    statut: 'inactif',
    avatar: '/images/avatars/sophie.jpg',
    dateCreation: '2025-08-15',
    derniereConnexion: '2026-01-15'
  }
];

// Mock Témoignages
interface Temoignage {
  id: string;
  auteur: string;
  email: string;
  contenu: string;
  note: number;
  statut: 'en_attente' | 'approuve' | 'rejete';
  dateCreation: string;
}

export const mockTemoignages: Temoignage[] = [
  {
    id: '1',
    auteur: 'Alice Fotso',
    email: 'alice.fotso@email.com',
    contenu: 'Excellente expérience avec la Croix Rouge. L\'équipe est très professionnelle et dévouée.',
    note: 5,
    statut: 'approuve',
    dateCreation: '2026-01-25'
  },
  {
    id: '2',
    auteur: 'Bernard Tchounkeu',
    email: 'bernard.t@email.com',
    contenu: 'Formation de qualité, formateurs compétents. Je recommande vivement.',
    note: 5,
    statut: 'approuve',
    dateCreation: '2026-01-24'
  },
  {
    id: '3',
    auteur: 'Catherine Manga',
    email: 'catherine.manga@email.com',
    contenu: 'Merci pour votre aide lors des inondations. Vous avez été d\'un grand soutien.',
    note: 4,
    statut: 'en_attente',
    dateCreation: '2026-01-23'
  }
];
