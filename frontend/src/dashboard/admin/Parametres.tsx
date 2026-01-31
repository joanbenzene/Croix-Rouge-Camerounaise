import { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Globe, Camera } from 'lucide-react';
import ReactCrop, { type Crop, type PixelCrop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import { useLogging } from '../../utils/loggingService';
import { useUserData } from '../../hooks/useUserData';

const Parametres = () => {
  const [activeTab, setActiveTab] = useState('profil');
  const [language, setLanguage] = useState('fr');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false
  });

  // États pour l'avatar
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [imageRef, setImageRef] = useState<HTMLImageElement | null>(null);

  // Utilisation du hook pour les données utilisateur
  const { userData, updateUserData, updateAvatar, fullName } = useUserData('admin');

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const { logAction } = useLogging();

  const handleUserDataChange = (field: string, value: string) => {
    updateUserData({ [field]: value });
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (type: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [type]: value }));
  };

  const handleSaveProfile = () => {
    // Les données sont déjà sauvegardées via updateUserData

    // Logger la modification du profil
    logAction(
      'Modification du profil utilisateur',
      `Profil modifié : ${fullName}`,
      'update',
      'utilisateur',
      'current-user', // ID de l'utilisateur actuel
      undefined,
      userData,
      { section: 'profil' },
      'medium'
    );

    // Simulation de sauvegarde
    alert('Profil mis à jour avec succès !');
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }

    // Logger le changement de mot de passe
    logAction(
      'Changement de mot de passe',
      `Mot de passe changé pour l'utilisateur ${userData.prenom} ${userData.nom}`,
      'update',
      'utilisateur',
      'current-user', // ID de l'utilisateur actuel
      undefined,
      undefined,
      { section: 'securite', action: 'password_change' },
      'high'
    );

    // Simulation de changement de mot de passe
    alert('Mot de passe changé avec succès !');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  // Fonctions pour gérer l'avatar
  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
        setShowAvatarModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    setImageRef(e.currentTarget);

    // Créer un crop carré centré par défaut
    const crop = centerCrop(
      makeAspectCrop(
        {
          unit: '%',
          width: 90,
        },
        1, // aspect ratio 1:1 pour un avatar carré
        width,
        height
      ),
      width,
      height
    );

    setCrop(crop);
  };

  const getCroppedImg = (
    image: HTMLImageElement,
    crop: PixelCrop
  ): Promise<string> => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('No 2d context');
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    canvas.width = crop.width;
    canvas.height = crop.height;

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width,
      crop.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          throw new Error('Canvas is empty');
        }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      }, 'image/jpeg', 0.95);
    });
  };

  const handleSaveAvatar = async () => {
    if (completedCrop && imageRef) {
      try {
        const croppedImageUrl = await getCroppedImg(
          imageRef,
          completedCrop
        );

        // Mettre à jour l'avatar
        updateAvatar(croppedImageUrl);

        // Logger le changement d'avatar
        logAction(
          'Changement d\'avatar',
          `Avatar changé pour l'utilisateur ${fullName}`,
          'update',
          'utilisateur',
          'current-user',
          { avatar: userData.avatar },
          { avatar: croppedImageUrl },
          { section: 'profil', action: 'avatar_change' },
          'medium'
        );

        // Fermer le modal et réinitialiser
        setShowAvatarModal(false);
        setSelectedImage(null);
        setCrop(undefined);
        setCompletedCrop(undefined);
        setImageRef(null);

        alert('Avatar mis à jour avec succès !');
      } catch (error) {
        console.error('Erreur lors du recadrage:', error);
        alert('Erreur lors du traitement de l\'image');
      }
    }
  };

  const tabs = [
    { id: 'profil', label: 'Profil', icon: User },
    { id: 'preferences', label: 'Préférences', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'securite', label: 'Sécurité', icon: Shield }
  ];

  return (
    <DashboardLayout role="admin" userName={fullName} userAvatar={userData.avatar}>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Paramètres</h1>
          <p className="text-gray-600">Gérez vos paramètres personnels et préférences</p>
        </div>

        {/* Navigation par onglets */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex flex-wrap gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-full min-w-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contenu des onglets */}
        <div className="space-y-6">
          {/* Onglet Profil */}
          {activeTab === 'profil' && (
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <User className="w-6 h-6 text-red-600" />
                <h2 className="text-xl font-bold">Informations du profil</h2>
              </div>

              {/* Avatar */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6">
                <div className="relative flex-shrink-0">
                  <img
                    src={userData.avatar}
                    alt="Avatar"
                    className="w-20 h-20 rounded-full object-cover border-4 border-gray-200 dark:border-gray-700"
                  />
                  <label className="absolute bottom-0 right-0 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors cursor-pointer" aria-label="Changer l'avatar">
                    <Camera className="w-4 h-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold dark:text-white">{userData.prenom} {userData.nom}</h3>
                  <p className="text-gray-600 dark:text-gray-400 break-all">{userData.email}</p>
                  <Badge variant="default" className="mt-1">Administrateur</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Prénom"
                  value={userData.prenom}
                  onChange={(e) => handleUserDataChange('prenom', e.target.value)}
                />
                <Input
                  label="Nom"
                  value={userData.nom}
                  onChange={(e) => handleUserDataChange('nom', e.target.value)}
                />
                <Input
                  label="Email"
                  type="email"
                  value={userData.email}
                  onChange={(e) => handleUserDataChange('email', e.target.value)}
                />
                <Input
                  label="Téléphone"
                  value={userData.telephone}
                  onChange={(e) => handleUserDataChange('telephone', e.target.value)}
                />
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 mt-6">
                <Button variant="outline" className="w-full sm:w-auto">Annuler</Button>
                <Button variant="primary" onClick={handleSaveProfile} className="w-full sm:w-auto">
                  Enregistrer les modifications
                </Button>
              </div>
            </Card>
          )}

          {/* Onglet Préférences */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-6 h-6 text-red-600" />
                  <h2 className="text-xl font-bold">Langue et région</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Langue de l'interface
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                      aria-label="Langue de l'interface"
                    >
                      <option value="fr">Français</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Onglet Notifications */}
          {activeTab === 'notifications' && (
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-6 h-6 text-red-600 dark:text-red-400" />
                <h2 className="text-xl font-bold dark:text-white">Préférences de notifications</h2>
              </div>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg gap-3 sm:gap-0">
                  <div>
                    <h3 className="font-medium dark:text-white">Notifications par email</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Recevoir les mises à jour importantes par email</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={(e) => handleNotificationChange('email', e.target.checked)}
                      className="sr-only peer"
                      aria-label="Notifications par email"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg gap-3 sm:gap-0">
                  <div>
                    <h3 className="font-medium dark:text-white">Notifications push</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Recevoir les notifications dans le navigateur</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.push}
                      onChange={(e) => handleNotificationChange('push', e.target.checked)}
                      className="sr-only peer"
                      aria-label="Notifications push"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg gap-3 sm:gap-0">
                  <div>
                    <h3 className="font-medium dark:text-white">Notifications SMS</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Recevoir les alertes urgentes par SMS</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.sms}
                      onChange={(e) => handleNotificationChange('sms', e.target.checked)}
                      className="sr-only peer"
                      aria-label="Notifications SMS"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>
              </div>
            </Card>
          )}

          {/* Onglet Sécurité */}
          {activeTab === 'securite' && (
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-red-600" />
                <h2 className="text-xl font-bold">Sécurité du compte</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Changer le mot de passe</h3>
                  <div className="space-y-4">
                    <Input
                      label="Mot de passe actuel"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                    />
                    <Input
                      label="Nouveau mot de passe"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                    />
                    <Input
                      label="Confirmer le nouveau mot de passe"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                    />
                  </div>
                  <div className="flex justify-end mt-4">
                    <Button variant="primary" onClick={handleChangePassword} className="w-full sm:w-auto">
                      Changer le mot de passe
                    </Button>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-4">Sessions actives</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">Navigateur actuel</p>
                        <p className="text-sm text-gray-600">Chrome sur Windows • Yaoundé, Cameroun</p>
                      </div>
                      <Badge variant="success">Actif</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Modal de recadrage d'avatar */}
      <Modal
        isOpen={showAvatarModal}
        onClose={() => {
          setShowAvatarModal(false);
          setSelectedImage(null);
          setCrop(undefined);
          setCompletedCrop(undefined);
          setImageRef(null);
        }}
        title="Recadrer l'avatar"
      >
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Ajustez le cadre pour recadrer votre avatar. L'image sera automatiquement redimensionnée en carré.
            </p>
          </div>

          {selectedImage && (
            <div className="flex justify-center">
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={1}
                minWidth={100}
                minHeight={100}
                circularCrop
              >
                <img
                  src={selectedImage}
                  alt="Image à recadrer"
                  onLoad={onImageLoad}
                  className="max-w-full max-h-96 object-contain"
                />
              </ReactCrop>
            </div>
          )}

          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={() => {
                setShowAvatarModal(false);
                setSelectedImage(null);
                setCrop(undefined);
                setCompletedCrop(undefined);
                setImageRef(null);
              }}
            >
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveAvatar}
              disabled={!completedCrop}
            >
              Enregistrer l'avatar
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default Parametres;
