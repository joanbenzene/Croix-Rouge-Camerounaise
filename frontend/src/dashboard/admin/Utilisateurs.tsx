import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Eye, Save, User, Mail, Phone, Shield, Lock, Eye as EyeIcon, EyeOff, UserCheck, UserX } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import { mockArticles, mockUsers } from '../../utils/mockData';
import { formatDate } from '../../utils/helpers';
import { useLogging } from '../../utils/loggingService';

const Utilisateurs = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('Tous');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showStatusConfirmModal, setShowStatusConfirmModal] = useState(false);
  const [showEditorArticlesModal, setShowEditorArticlesModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    role: 'editeur' as 'admin' | 'editeur' | 'support',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [users, setUsers] = useState(mockUsers);

  const { logAction } = useLogging();

  const roles = ['Tous', 'admin', 'editeur', 'support'];
  const userRoles = ['admin', 'editeur', 'support'];

  const filteredUsers = users.filter((user: any) => {
    const matchesSearch = user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'Tous' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Créer le nouvel utilisateur
      const newUser = {
        id: (users.length + 1).toString(),
        ...formData,
        statut: 'actif' as const,
        avatar: '/images/avatars/default.jpg',
        dateCreation: new Date().toISOString().split('T')[0],
        derniereConnexion: new Date().toISOString().split('T')[0]
      };

      // Ajouter l'utilisateur à l'état local
      setUsers(prevUsers => [...prevUsers, newUser]);

      // Logger la création d'utilisateur
      logAction(
        'Création d\'utilisateur',
        `Nouvel utilisateur "${newUser.nom} ${newUser.prenom}" créé avec le rôle "${newUser.role}"`,
        'create',
        'utilisateur',
        newUser.id,
        undefined,
        newUser,
        { role: newUser.role, email: newUser.email }
      );

      // Ici on ajouterait l'utilisateur à la base de données
      console.log('Nouvel utilisateur créé:', newUser);

      // Réinitialiser le formulaire
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        role: 'editeur',
        password: '',
        confirmPassword: ''
      });

      setShowAddModal(false);

      // Afficher un message de succès (à implémenter avec un toast)
      alert('Utilisateur créé avec succès !');

    } catch (error) {
      console.error('Erreur lors de la création:', error);
      alert('Erreur lors de la création de l\'utilisateur');
    } finally {
      setIsSubmitting(false);
    }
  };

  const validateForm = () => {
    const isBasicInfoValid = formData.nom.trim() &&
           formData.prenom.trim() &&
           formData.email.trim() &&
           formData.telephone.trim();

    const passwordValidation = validatePassword(formData.password);
    const isPasswordValid = passwordValidation.isValid &&
           formData.password === formData.confirmPassword;

    return isBasicInfoValid && isPasswordValid;
  };

  const validatePassword = (password: string) => {
    const minLength = password.length >= 8;
    const hasLowerCase = /[a-z]/.test(password);
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);

    return {
      minLength,
      hasLowerCase,
      hasUpperCase,
      hasNumber,
      isValid: minLength && hasLowerCase && hasUpperCase && hasNumber
    };
  };

  // Gestionnaires pour les modals
  const handleViewUser = (user: any) => {
    // Logger la consultation d'un utilisateur
    logAction(
      'Consultation utilisateur',
      `Consultation des détails de l'utilisateur "${user.nom} ${user.prenom}" (${user.email})`,
      'view',
      'utilisateur',
      user.id,
      user,
      undefined,
      undefined,
      'low'
    );

    setSelectedUser(user);
    setShowViewModal(true);
  };

  const handleEditUser = (user: any) => {
    // Logger l'ouverture du modal d'édition
    logAction(
      'Ouverture modal édition utilisateur',
      `Ouverture du modal d'édition pour l'utilisateur "${user.nom} ${user.prenom}" (${user.email})`,
      'view',
      'utilisateur',
      user.id,
      user,
      undefined,
      undefined,
      'medium'
    );

    setSelectedUser(user);
    setFormData({
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      telephone: user.telephone,
      role: user.role,
      password: '',
      confirmPassword: ''
    });
    setShowEditModal(true);
  };

  const handleDeleteUser = (user: any) => {
    // Logger l'ouverture du modal de suppression
    logAction(
      'Ouverture modal suppression utilisateur',
      `Tentative de suppression de l'utilisateur "${user.nom} ${user.prenom}" (${user.email})`,
      'delete',
      'utilisateur',
      user.id,
      user,
      undefined,
      undefined,
      'high'
    );

    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const handleToggleUserStatus = (user: any) => {
    // Logger l'ouverture du modal de changement de statut
    logAction(
      'Ouverture modal changement statut utilisateur',
      `Tentative de changement de statut pour l'utilisateur "${user.nom} ${user.prenom}" (${user.statut} → ${user.statut === 'actif' ? 'suspendu' : 'actif'})`,
      'update',
      'utilisateur',
      user.id,
      user,
      undefined,
      { statutActuel: user.statut, statutFutur: user.statut === 'actif' ? 'suspendu' : 'actif' },
      'high'
    );

    setSelectedUser(user);
    setShowStatusConfirmModal(true);
  };

  const handleConfirmStatusChange = async () => {
    const user = selectedUser;
    const newStatus = user.statut === 'actif' ? 'suspendu' : 'actif';

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 500));

      // Mettre à jour le statut de l'utilisateur dans l'état local
      setUsers(prevUsers =>
        prevUsers.map(u =>
          u.id === user.id
            ? { ...u, statut: newStatus }
            : u
        )
      );

      // Logger le changement de statut
      logAction(
        'Changement de statut utilisateur',
        `Statut de l'utilisateur "${user.nom} ${user.prenom}" changé de "${user.statut}" à "${newStatus}"`,
        'update',
        'utilisateur',
        user.id,
        user,
        { ...user, statut: newStatus },
        { statutAvant: user.statut, statutApres: newStatus, role: user.role },
        'high'
      );

      setShowStatusConfirmModal(false);
      setSelectedUser(null);

      // L'action a été exécutée avec succès

    } catch (error) {
      console.error('Erreur lors du changement de statut:', error);
      // Gérer l'erreur silencieusement ou afficher un toast d'erreur si nécessaire
    }
  };

  const getEditorArticlesCount = (editorId: string) => {
    // Compter les vrais articles de l'éditeur
    return mockArticles.filter(article => article.auteur.id === editorId).length;
  };

  const handleViewEditorArticles = (editor: any) => {
    // Logger la consultation des articles d'un éditeur
    logAction(
      'Consultation articles éditeur',
      `Consultation des articles de l'éditeur "${editor.nom} ${editor.prenom}" (${getEditorArticlesCount(editor.id)} articles)`,
      'view',
      'utilisateur',
      editor.id,
      editor,
      undefined,
      { nombreArticles: getEditorArticlesCount(editor.id) },
      'low'
    );

    setSelectedUser(editor);
    setShowEditorArticlesModal(true);
  };

  const getEditorArticles = (editorId: string) => {
    // Simulation : retourner les articles de l'éditeur depuis mockArticles
    // Dans un vrai projet, ceci viendrait de l'API
    return mockArticles.filter(article => article.auteur.id === editorId);
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Ici vous feriez l'appel API réel pour mettre à jour l'utilisateur
      console.log('Mise à jour utilisateur:', { id: selectedUser.id, ...formData });

      // Logger la modification d'utilisateur
      logAction(
        'Modification d\'utilisateur',
        `Utilisateur "${selectedUser.nom} ${selectedUser.prenom}" modifié`,
        'update',
        'utilisateur',
        selectedUser.id,
        selectedUser,
        { ...selectedUser, ...formData },
        { changes: 'Nom, prénom, email, téléphone, rôle' }
      );

      setShowEditModal(false);
      setSelectedUser(null);

      // Afficher un message de succès
      alert('Utilisateur mis à jour avec succès !');

    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      alert('Erreur lors de la mise à jour de l\'utilisateur');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Ici vous feriez l'appel API réel pour supprimer l'utilisateur
      console.log('Suppression utilisateur:', selectedUser.id);

      // Logger la suppression d'utilisateur
      logAction(
        'Suppression d\'utilisateur',
        `Utilisateur "${selectedUser.nom} ${selectedUser.prenom}" (${selectedUser.email}) supprimé`,
        'delete',
        'utilisateur',
        selectedUser.id,
        selectedUser,
        undefined,
        { role: selectedUser.role, statut: selectedUser.statut },
        'critical'
      );

      setShowDeleteModal(false);
      setSelectedUser(null);

      // Afficher un message de succès
      alert('Utilisateur supprimé avec succès !');

    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Erreur lors de la suppression de l\'utilisateur');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div>
        {/* Header - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10"
        >
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Utilisateurs</h1>
            <p className="text-gray-600 text-lg">Gérez les utilisateurs de la plateforme</p>
          </div>
          <div className="flex gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="primary"
                className="shadow-lg"
                onClick={() => setShowAddModal(true)}
              >
                <Plus className="w-5 h-5 mr-2" />
                Nouvel utilisateur
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Filters - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8 border-0 shadow-xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Rechercher un utilisateur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-5 h-5" />}
                />
              </div>
              <div className="flex gap-2">
                {roles.map((role) => (
                  <motion.button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-2.5 rounded-xl capitalize font-semibold transition-all ${
                      selectedRole === role
                        ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {role}
                  </motion.button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Users Table - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card padding={false} className="border-0 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Utilisateur</th>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Role</th>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Statut</th>
                    {selectedRole === 'editeur' && (
                      <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Articles</th>
                    )}
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Date d'inscription</th>
                    <th className="px-6 py-5 text-right text-sm font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredUsers.map((user: any, index: number) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gradient-to-r hover:from-red-50 hover:to-transparent transition-all"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                            {user.prenom.charAt(0)}{user.nom.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{user.prenom} {user.nom}</p>
                            <p className="text-sm text-gray-600">{user.email}</p>
                          </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="info" className="capitalize">{user.role}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={user.statut === 'actif' ? 'success' : user.statut === 'suspendu' ? 'danger' : 'default'}
                        className="capitalize"
                      >
                        {user.statut}
                      </Badge>
                    </td>
                    {selectedRole === 'editeur' && (
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleViewEditorArticles(user)}
                          className="text-blue-600 hover:text-blue-800 font-semibold hover:underline"
                        >
                          {getEditorArticlesCount(user.id)} articles
                        </button>
                      </td>
                    )}
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(user.dateCreation)}
                    </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <motion.button
                            onClick={() => handleViewUser(user)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2.5 text-blue-600 hover:bg-blue-100 rounded-xl transition-colors shadow-sm hover:shadow"
                            aria-label="Voir l'utilisateur"
                          >
                            <Eye className="w-5 h-5" />
                          </motion.button>
                          <motion.button
                            onClick={() => handleEditUser(user)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2.5 text-green-600 hover:bg-green-100 rounded-xl transition-colors shadow-sm hover:shadow"
                            aria-label="Modifier l'utilisateur"
                          >
                            <Edit className="w-5 h-5" />
                          </motion.button>
                          <motion.button
                            onClick={() => handleToggleUserStatus(user)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`p-2.5 rounded-xl transition-colors shadow-sm hover:shadow ${
                              user.statut === 'actif'
                                ? 'text-orange-600 hover:bg-orange-100'
                                : 'text-blue-600 hover:bg-blue-100'
                            }`}
                            aria-label={user.statut === 'actif' ? 'Suspendre l\'utilisateur' : 'Activer l\'utilisateur'}
                          >
                            {user.statut === 'actif' ? <UserX className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                          </motion.button>
                          <motion.button
                            onClick={() => handleDeleteUser(user)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2.5 text-red-600 hover:bg-red-100 rounded-xl transition-colors shadow-sm hover:shadow"
                            aria-label="Supprimer l'utilisateur"
                          >
                            <Trash2 className="w-5 h-5" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Modal Ajouter Utilisateur */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Ajouter un nouvel utilisateur"
          size="xl"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Informations personnelles */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Informations personnelles</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <Input
                    type="text"
                    placeholder="Entrez le prénom"
                    value={formData.prenom}
                    onChange={(e) => handleInputChange('prenom', e.target.value)}
                    required
                    icon={<User className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <Input
                    type="text"
                    placeholder="Entrez le nom"
                    value={formData.nom}
                    onChange={(e) => handleInputChange('nom', e.target.value)}
                    required
                    icon={<User className="w-4 h-4" />}
                  />
                </div>
              </div>
            </div>

            {/* Informations de contact */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Informations de contact</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="exemple@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    icon={<Mail className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <Input
                    type="tel"
                    placeholder="+237 699 123 456"
                    value={formData.telephone}
                    onChange={(e) => handleInputChange('telephone', e.target.value)}
                    required
                    icon={<Phone className="w-4 h-4" />}
                  />
                </div>
              </div>
            </div>

            {/* Rôle et permissions */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Rôle et permissions</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Rôle de l'utilisateur *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {userRoles.map((role) => (
                    <motion.button
                      key={role}
                      type="button"
                      onClick={() => handleInputChange('role', role)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.role === role
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-center">
                        <Shield className={`w-6 h-6 mx-auto mb-2 ${
                          formData.role === role ? 'text-red-600' : 'text-gray-400'
                        }`} />
                        <div className="font-medium capitalize">{role}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {role === 'admin' && 'Contrôle total'}
                          {role === 'editeur' && 'Gestion contenu'}
                          {role === 'support' && 'Support utilisateurs'}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sécurité */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Lock className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Sécurité</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mot de passe *
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      required
                      icon={<Lock className="w-4 h-4" />}
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirmer le mot de passe *
                  </label>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      required
                      icon={<Lock className="w-4 h-4" />}
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Indicateurs de force du mot de passe */}
              {formData.password && (
                <div className="space-y-3">
                  <div className="text-sm font-medium text-gray-700">Règles du mot de passe :</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className={`flex items-center gap-2 text-sm ${formData.password.length >= 8 ? 'text-green-600' : 'text-red-600'}`}>
                      <div className={`w-4 h-4 rounded-full ${formData.password.length >= 8 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      Au moins 8 caractères
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-red-600'}`}>
                      <div className={`w-4 h-4 rounded-full ${/[a-z]/.test(formData.password) ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      Une lettre minuscule
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-red-600'}`}>
                      <div className={`w-4 h-4 rounded-full ${/[A-Z]/.test(formData.password) ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      Une lettre majuscule
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${/\d/.test(formData.password) ? 'text-green-600' : 'text-red-600'}`}>
                      <div className={`w-4 h-4 rounded-full ${/\d/.test(formData.password) ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      Un chiffre
                    </div>
                  </div>

                  {/* Vérification de correspondance */}
                  {formData.confirmPassword && (
                    <div className={`flex items-center gap-2 text-sm ${formData.password === formData.confirmPassword ? 'text-green-600' : 'text-red-600'}`}>
                      <div className={`w-4 h-4 rounded-full ${formData.password === formData.confirmPassword ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      Les mots de passe correspondent
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowAddModal(false)}
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={!validateForm() || isSubmitting}
                className="min-w-[120px]"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Création...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Créer l'utilisateur
                  </div>
                )}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal Voir Utilisateur */}
        <Modal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          title="Détails de l'utilisateur"
          size="lg"
        >
          {selectedUser && (
            <div className="space-y-6">
              {/* Header avec avatar */}
              <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {selectedUser.prenom.charAt(0)}{selectedUser.nom.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedUser.prenom} {selectedUser.nom}</h3>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="info" className="capitalize">{selectedUser.role}</Badge>
                    <Badge
                      variant={selectedUser.statut === 'actif' ? 'success' : selectedUser.statut === 'suspendu' ? 'danger' : 'default'}
                      className="capitalize"
                    >
                      {selectedUser.statut}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Informations détaillées */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Informations personnelles */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-red-600" />
                    Informations personnelles
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Prénom</label>
                      <p className="text-gray-900 font-medium">{selectedUser.prenom}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Nom</label>
                      <p className="text-gray-900 font-medium">{selectedUser.nom}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Date de création</label>
                      <p className="text-gray-900 font-medium">{formatDate(selectedUser.dateCreation)}</p>
                    </div>
                  </div>
                </div>

                {/* Informations de contact */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    Informations de contact
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-900 font-medium">{selectedUser.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Téléphone</label>
                      <p className="text-gray-900 font-medium">{selectedUser.telephone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rôle et permissions */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  Rôle et permissions
                </h4>
                <div className="flex items-center gap-3">
                  <Badge variant="info" className="capitalize text-base px-4 py-2">
                    {selectedUser.role}
                  </Badge>
                  <span className="text-gray-600">
                    {selectedUser.role === 'admin' && 'Contrôle total du système'}
                    {selectedUser.role === 'editeur' && 'Gestion du contenu et des publications'}
                    {selectedUser.role === 'support' && 'Support et assistance utilisateurs'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowViewModal(false)}
                >
                  Fermer
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    setShowViewModal(false);
                    handleEditUser(selectedUser);
                  }}
                >
                  <Edit className="w-4 h-4" />
                  Modifier
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal Modifier Utilisateur */}
        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Modifier l'utilisateur"
          size="xl"
        >
          <form onSubmit={handleUpdateUser} className="space-y-8">
            {/* Informations personnelles */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Informations personnelles</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <Input
                    type="text"
                    placeholder="Entrez le prénom"
                    value={formData.prenom}
                    onChange={(e) => handleInputChange('prenom', e.target.value)}
                    required
                    icon={<User className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <Input
                    type="text"
                    placeholder="Entrez le nom"
                    value={formData.nom}
                    onChange={(e) => handleInputChange('nom', e.target.value)}
                    required
                    icon={<User className="w-4 h-4" />}
                  />
                </div>
              </div>
            </div>

            {/* Informations de contact */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Informations de contact</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="exemple@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    icon={<Mail className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <Input
                    type="tel"
                    placeholder="+237 699 123 456"
                    value={formData.telephone}
                    onChange={(e) => handleInputChange('telephone', e.target.value)}
                    required
                    icon={<Phone className="w-4 h-4" />}
                  />
                </div>
              </div>
            </div>

            {/* Rôle et permissions */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Rôle et permissions</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Rôle de l'utilisateur *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {userRoles.map((role) => (
                    <motion.button
                      key={role}
                      type="button"
                      onClick={() => handleInputChange('role', role)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.role === role
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-center">
                        <Shield className={`w-6 h-6 mx-auto mb-2 ${
                          formData.role === role ? 'text-red-600' : 'text-gray-400'
                        }`} />
                        <div className="font-medium capitalize">{role}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {role === 'admin' && 'Contrôle total'}
                          {role === 'editeur' && 'Gestion contenu'}
                          {role === 'support' && 'Support utilisateurs'}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowEditModal(false)}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Mise à jour...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Mettre à jour
                  </div>
                )}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal Supprimer Utilisateur */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          title="Confirmer la suppression"
          size="md"
        >
          {selectedUser && (
            <div className="space-y-6">
              {/* Warning Icon */}
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <Trash2 className="w-8 h-8 text-red-600" />
                </div>
              </div>

              {/* Message de confirmation */}
              <div className="text-center space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">
                  Êtes-vous sûr de vouloir supprimer cet utilisateur ?
                </h3>
                <p className="text-gray-600">
                  Cette action est irréversible. Toutes les données de l'utilisateur seront définitivement supprimées.
                </p>
              </div>

              {/* Informations de l'utilisateur à supprimer */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold">
                    {selectedUser.prenom.charAt(0)}{selectedUser.nom.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedUser.prenom} {selectedUser.nom}</p>
                    <p className="text-sm text-gray-600">{selectedUser.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="info" className="capitalize text-xs">{selectedUser.role}</Badge>
                      <Badge
                        variant={selectedUser.statut === 'actif' ? 'success' : selectedUser.statut === 'suspendu' ? 'danger' : 'default'}
                        className="capitalize text-xs"
                      >
                        {selectedUser.statut}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  onClick={handleConfirmDelete}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Suppression...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Trash2 className="w-4 h-4" />
                      Supprimer
                    </div>
                  )}
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal Confirmation Changement de Statut */}
        {showStatusConfirmModal && selectedUser && (
          <Modal
            isOpen={showStatusConfirmModal}
            onClose={() => {
              setShowStatusConfirmModal(false);
              setSelectedUser(null);
            }}
            title="Confirmation du changement de statut"
            size="md"
          >
            <div className="text-center py-6">
              {/* Icône */}
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mb-4">
                {selectedUser.statut === 'actif' ? (
                  <UserX className="w-8 h-8 text-red-600" />
                ) : (
                  <UserCheck className="w-8 h-8 text-green-600" />
                )}
              </div>

              {/* Message */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {selectedUser.statut === 'actif' ? 'Suspendre' : 'Activer'} l'utilisateur
              </h3>
              <p className="text-gray-600 mb-6">
                Êtes-vous sûr de vouloir {selectedUser.statut === 'actif' ? 'suspendre' : 'activer'} l'utilisateur{' '}
                <span className="font-semibold text-gray-900">{selectedUser.prenom} {selectedUser.nom}</span> ?
              </p>

              {/* Informations de l'utilisateur */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold">
                    {selectedUser.prenom.charAt(0)}{selectedUser.nom.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">{selectedUser.prenom} {selectedUser.nom}</p>
                    <p className="text-sm text-gray-600">{selectedUser.email}</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Badge variant="info" className="capitalize text-xs">{selectedUser.role}</Badge>
                  <Badge
                    variant={selectedUser.statut === 'actif' ? 'success' : 'danger'}
                    className="capitalize text-xs"
                  >
                    {selectedUser.statut}
                  </Badge>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-center gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowStatusConfirmModal(false);
                    setSelectedUser(null);
                  }}
                  className="px-6"
                >
                  Annuler
                </Button>
                <Button
                  type="button"
                  variant={selectedUser.statut === 'actif' ? 'danger' : 'success'}
                  onClick={handleConfirmStatusChange}
                  className="px-6"
                >
                  {selectedUser.statut === 'actif' ? 'Suspendre' : 'Activer'}
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal Articles de l'Éditeur */}
        <Modal
          isOpen={showEditorArticlesModal}
          onClose={() => {
            setShowEditorArticlesModal(false);
            setSelectedUser(null);
          }}
          title={`Articles de ${selectedUser?.prenom} ${selectedUser?.nom}`}
          size="xl"
        >
          <div className="space-y-6">
            {selectedUser && (
              <>
                {/* Header avec info de l'éditeur */}
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                    {selectedUser.prenom.charAt(0)}{selectedUser.nom.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{selectedUser.prenom} {selectedUser.nom}</h3>
                    <p className="text-sm text-gray-600">{selectedUser.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="info" className="text-xs">{selectedUser.role}</Badge>
                      <span className="text-xs text-gray-500">
                        {getEditorArticles(selectedUser.id).length} articles publiés
                      </span>
                    </div>
                  </div>
                </div>

                {/* Liste des articles */}
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {getEditorArticles(selectedUser.id).map((article: any) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                            {article.titre}
                          </h4>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {article.resume}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>📅 {formatDate(article.datePublication)}</span>
                            <span>👁️ {article.vues} vues</span>
                            <span>❤️ {article.likes || 0} likes</span>
                            <Badge
                              variant={article.statut === 'publie' ? 'success' : 'warning'}
                              className="text-xs"
                            >
                              {article.statut}
                            </Badge>
                          </div>
                        </div>
                        <div className="ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              navigate(`/article/${article.id}`);
                            }}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex justify-end pt-4 border-t">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setShowEditorArticlesModal(false);
                      setSelectedUser(null);
                    }}
                  >
                    Fermer
                  </Button>
                </div>
              </>
            )}
          </div>
        </Modal>

      </div>
    </DashboardLayout>
  );
};

export default Utilisateurs;
