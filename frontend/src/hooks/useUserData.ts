import { useState } from 'react';
import { getUserData, getUserAvatar, saveUserData, saveUserAvatar } from '../utils/helpers';

interface UserData {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  avatar: string;
}

const defaultUserData: Record<string, UserData> = {
  admin: {
    nom: 'Admin',
    prenom: 'Principal',
    email: 'admin@croixrouge.cm',
    telephone: '+237 222 223 344',
    avatar: '/images/avatars/admin.jpg'
  },
  editeur: {
    nom: 'Mbarga',
    prenom: 'Jean',
    email: 'jean.mbarga@croixrouge.cm',
    telephone: '+237 677 123 456',
    avatar: '/images/avatars/editeur.jpg'
  },
  support: {
    nom: 'Essono',
    prenom: 'Marie',
    email: 'marie.essono@croixrouge.cm',
    telephone: '+237 699 987 654',
    avatar: '/images/avatars/support.jpg'
  }
};

export const useUserData = (role: 'admin' | 'editeur' | 'support' = 'admin') => {
  const [userData, setUserData] = useState<UserData>(() => {
    const savedData = getUserData();
    const savedAvatar = getUserAvatar();
    
    // Check if saved avatar is a blob URL (which would be invalid)
    let validAvatar = savedAvatar;
    if (savedAvatar && savedAvatar.startsWith('blob:')) {
      // Clear invalid blob URL
      localStorage.removeItem('crc_user_avatar');
      validAvatar = null;
    }
    
    return savedData ? { ...savedData, avatar: validAvatar || savedData.avatar } : defaultUserData[role];
  });

  const updateUserData = (newData: Partial<UserData>) => {
    const updatedData = { ...userData, ...newData };
    setUserData(updatedData);
    saveUserData(updatedData);
    if (newData.avatar) {
      saveUserAvatar(newData.avatar);
    }
  };

  const updateAvatar = (avatarUrl: string) => {
    // Don't store blob URLs as they become invalid
    if (avatarUrl && avatarUrl.startsWith('blob:')) {
      console.warn('Attempted to store blob URL as avatar, ignoring');
      return;
    }
    
    const updatedData = { ...userData, avatar: avatarUrl };
    setUserData(updatedData);
    saveUserData(updatedData);
    saveUserAvatar(avatarUrl);
  };

  return {
    userData,
    updateUserData,
    updateAvatar,
    fullName: `${userData.prenom} ${userData.nom}`,
    avatar: userData.avatar
  };
};