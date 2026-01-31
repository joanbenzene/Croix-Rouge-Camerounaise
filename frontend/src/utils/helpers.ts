// Fonction utilitaires pour l'application

export const formatDate = (date: Date | string): string => {
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) {
      console.warn('Date invalide reçue:', date);
      return 'Date invalide';
    }
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(d);
  } catch (error) {
    console.error('Erreur lors du formatage de la date:', date, error);
    return 'Date invalide';
  }
};

export const formatDateCourt = (date: Date | string): string => {
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) {
      console.warn('Date invalide reçue:', date);
      return 'Date invalide';
    }
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(d);
  } catch (error) {
    console.error('Erreur lors du formatage de la date:', date, error);
    return 'Date invalide';
  }
};

export const formatMontant = (montant: number, devise: string = 'XAF'): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: devise,
    minimumFractionDigits: 0,
  }).format(montant);
};

export const formatNombre = (nombre: number): string => {
  return new Intl.NumberFormat('fr-FR').format(nombre);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const getInitials = (nom: string, prenom?: string): string => {
  if (prenom) {
    return `${nom.charAt(0)}${prenom.charAt(0)}`.toUpperCase();
  }
  const parts = nom.split(' ');
  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
  }
  return nom.substring(0, 2).toUpperCase();
};

export const classNames = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    actif: 'bg-green-100 text-green-800',
    inactif: 'bg-gray-100 text-gray-800',
    suspendu: 'bg-red-100 text-red-800',
    publie: 'bg-blue-100 text-blue-800',
    brouillon: 'bg-yellow-100 text-yellow-800',
    archive: 'bg-gray-100 text-gray-800',
    en_attente: 'bg-orange-100 text-orange-800',
    approuve: 'bg-green-100 text-green-800',
    rejete: 'bg-red-100 text-red-800',
    ouverte: 'bg-blue-100 text-blue-800',
    en_cours: 'bg-yellow-100 text-yellow-800',
    resolue: 'bg-green-100 text-green-800',
    fermee: 'bg-gray-100 text-gray-800',
    reussi: 'bg-green-100 text-green-800',
    echoue: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getPrioriteColor = (priorite: string): string => {
  const colors: Record<string, string> = {
    basse: 'bg-blue-100 text-blue-800',
    moyenne: 'bg-yellow-100 text-yellow-800',
    haute: 'bg-orange-100 text-orange-800',
    urgente: 'bg-red-100 text-red-800',
  };
  return colors[priorite] || 'bg-gray-100 text-gray-800';
};

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateTelephone = (telephone: string): boolean => {
  const re = /^(\+237)?[26]\d{8}$/;
  return re.test(telephone);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    return false;
  }
};

export const downloadFile = (url: string, filename: string): void => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Fonctions de stockage localStorage pour les données utilisateur
export const saveUserData = (userData: any): void => {
  try {
    localStorage.setItem('crc_user_data', JSON.stringify(userData));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des données utilisateur:', error);
  }
};

export const getUserData = (): any => {
  try {
    const data = localStorage.getItem('crc_user_data');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Erreur lors de la récupération des données utilisateur:', error);
    return null;
  }
};

export const saveUserAvatar = (avatarUrl: string): void => {
  try {
    localStorage.setItem('crc_user_avatar', avatarUrl);
  } catch (error) {
    console.error('Erreur lors de la sauvegarde de l\'avatar:', error);
  }
};

export const getUserAvatar = (): string | null => {
  try {
    return localStorage.getItem('crc_user_avatar');
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'avatar:', error);
    return null;
  }
};
