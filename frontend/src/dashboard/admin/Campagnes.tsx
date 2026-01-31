import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Calendar, Users, FileText, X, Upload, Pencil, Trash, Target, TrendingUp, DollarSign } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Textarea from '../../components/Textarea';
import { useLogging } from '../../utils/loggingService';
import { formatDateCourt, formatMontant } from '../../utils/helpers';

// Types pour les dons
interface Don {
  id: string;
  campagneId: string;
  nomDonateur: string;
  emailDonateur?: string;
  telephoneDonateur?: string;
  montant: number;
  modePaiement: 'OM' | 'MOMO' | 'Visa' | 'Mastercard';
  numeroCompte?: string; // Pour OM/MOMO
  numeroCarte?: string; // Pour Visa/Mastercard (masqué)
  dateDon: string;
  statut: 'confirmé' | 'en attente' | 'échoué';
  referenceTransaction?: string;
}

// Données mockées pour les dons
const mockDons: Don[] = [
  {
    id: '1',
    campagneId: '1',
    nomDonateur: 'Jean Dupont',
    emailDonateur: 'jean.dupont@email.com',
    telephoneDonateur: '+237 677 123 456',
    montant: 50000,
    modePaiement: 'OM',
    numeroCompte: '677123456',
    dateDon: '2024-01-20',
    statut: 'confirmé',
    referenceTransaction: 'OM240120001'
  },
  {
    id: '2',
    campagneId: '1',
    nomDonateur: 'Marie Claire',
    emailDonateur: 'marie.claire@email.com',
    telephoneDonateur: '+237 695 987 654',
    montant: 25000,
    modePaiement: 'MOMO',
    numeroCompte: '695987654',
    dateDon: '2024-01-22',
    statut: 'confirmé',
    referenceTransaction: 'MOMO240122001'
  },
  {
    id: '3',
    campagneId: '2',
    nomDonateur: 'Pierre Martin',
    emailDonateur: 'pierre.martin@email.com',
    montant: 100000,
    modePaiement: 'Visa',
    numeroCarte: '**** **** **** 1234',
    dateDon: '2024-02-05',
    statut: 'confirmé',
    referenceTransaction: 'VISA240205001'
  },
  {
    id: '4',
    campagneId: '2',
    nomDonateur: 'Sophie Dubois',
    telephoneDonateur: '+237 699 456 789',
    montant: 75000,
    modePaiement: 'Mastercard',
    numeroCarte: '**** **** **** 5678',
    dateDon: '2024-02-10',
    statut: 'en attente',
    referenceTransaction: 'MC240210001'
  },
  {
    id: '5',
    campagneId: '1',
    nomDonateur: 'Paul Leroy',
    emailDonateur: 'paul.leroy@email.com',
    telephoneDonateur: '+237 677 789 012',
    montant: 30000,
    modePaiement: 'OM',
    numeroCompte: '677789012',
    dateDon: '2024-01-25',
    statut: 'confirmé',
    referenceTransaction: 'OM240125001'
  }
];

// Données mockées pour les campagnes
const mockCampagnes = [
  {
    id: '1',
    titre: 'Campagne de sensibilisation COVID-19',
    description: 'Campagne de sensibilisation sur les mesures préventives contre la COVID-19 dans les communautés rurales.',
    objectif: 'Sensibiliser 5000 personnes',
    budget: 1500000,
    donsRecus: 850000,
    dateDebut: '2024-01-15',
    dateFin: '2024-03-15',
    statut: 'en cours',
    categorie: 'Santé',
    image: '/images/campagne-sante.jpg',
    participants: 3240,
    regions: ['Centre', 'Littoral', 'Ouest']
  },
  {
    id: '2',
    titre: 'Programme d\'éducation pour enfants',
    description: 'Fournir des fournitures scolaires et du matériel éducatif aux enfants défavorisés.',
    objectif: 'Équiper 200 écoles primaires',
    budget: 2500000,
    donsRecus: 2100000,
    dateDebut: '2024-02-01',
    dateFin: '2024-06-30',
    statut: 'en cours',
    categorie: 'Éducation',
    image: '/images/campagne-education.jpg',
    participants: 12500,
    regions: ['Nord', 'Adamaoua', 'Est']
  },
  {
    id: '3',
    titre: 'Aide alimentaire d\'urgence',
    description: 'Distribution de nourriture et d\'eau potable aux populations affectées par la sécheresse.',
    objectif: 'Aider 3000 familles',
    budget: 1800000,
    donsRecus: 1800000,
    dateDebut: '2023-11-01',
    dateFin: '2024-01-31',
    statut: 'terminée',
    categorie: 'Urgence',
    image: '/images/campagne-urgence.jpg',
    participants: 3000,
    regions: ['Nord', 'Extrême-Nord']
  },
  {
    id: '4',
    titre: 'Construction de puits d\'eau',
    description: 'Construction de 50 puits dans les villages reculés pour améliorer l\'accès à l\'eau potable.',
    objectif: '50 puits construits',
    budget: 3500000,
    donsRecus: 1200000,
    dateDebut: '2024-03-01',
    dateFin: '2024-12-31',
    statut: 'à venir',
    categorie: 'Environnement',
    image: '/images/campagne-eau.jpg',
    participants: 0,
    regions: ['Nord', 'Adamaoua']
  }
];

const Campagnes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [campagnes, setCampagnes] = useState(mockCampagnes);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusFilter, setStatusFilter] = useState('Tous');
  const [categorieFilter, setCategorieFilter] = useState('Toutes');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCampagne, setEditingCampagne] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteCampagneId, setDeleteCampagneId] = useState<string | null>(null);
  const [dons] = useState(mockDons);
  const [selectedCampagne, setSelectedCampagne] = useState<string | null>(null);
  const { logAction } = useLogging();

  const [campagneFormData, setCampagneFormData] = useState({
    titre: '',
    description: '',
    objectif: '',
    budget: '',
    dateDebut: '',
    dateFin: '',
    categorie: 'Santé',
    regions: [''],
    imageUrl: ''
  });

  const filteredCampagnes = campagnes.filter((campagne: any) => {
    // Recherche intelligente : titre, description, objectif, categorie
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm ||
      campagne.titre.toLowerCase().includes(searchLower) ||
      campagne.description.toLowerCase().includes(searchLower) ||
      campagne.objectif.toLowerCase().includes(searchLower) ||
      campagne.categorie.toLowerCase().includes(searchLower) ||
      campagne.regions.some((region: string) => region.toLowerCase().includes(searchLower));

    const matchesStatus = statusFilter === 'Tous' || campagne.statut === statusFilter;
    const matchesCategorie = categorieFilter === 'Toutes' || campagne.categorie === categorieFilter;

    return matchesSearch && matchesStatus && matchesCategorie;
  });

  const handleStatusChange = (campagneId: string, newStatus: 'à venir' | 'en cours' | 'terminée') => {
    const campagneToUpdate = campagnes.find(c => c.id === campagneId);
    if (campagneToUpdate) {
      // Logger le changement de statut
      logAction(
        'Changement de statut campagne',
        `Statut de la campagne "${campagneToUpdate.titre}" changé de "${campagneToUpdate.statut}" à "${newStatus}"`,
        'update',
        'campagne',
        campagneId,
        campagneToUpdate,
        { ...campagneToUpdate, statut: newStatus },
        { statutAvant: campagneToUpdate.statut, statutApres: newStatus },
        'medium'
      );
    }

    setCampagnes(prev =>
      prev.map(campagne =>
        campagne.id === campagneId
          ? { ...campagne, statut: newStatus }
          : campagne
      )
    );
  };

  const handleEditCampagne = (campagne: any) => {
    // Logger l'ouverture du modal d'édition
    logAction(
      'Ouverture modal édition campagne',
      `Consultation du modal d'édition pour la campagne "${campagne.titre}"`,
      'view',
      'campagne',
      campagne.id,
      undefined,
      undefined,
      { modal: 'edit', campagne: campagne.titre }
    );

    setEditingCampagne(campagne);
    setCampagneFormData({
      titre: campagne.titre,
      description: campagne.description,
      objectif: campagne.objectif,
      budget: campagne.budget.toString(),
      dateDebut: campagne.dateDebut,
      dateFin: campagne.dateFin,
      categorie: campagne.categorie,
      regions: campagne.regions,
      imageUrl: campagne.image
    });
    setShowEditModal(true);
  };

  const handleDeleteCampagne = (campagneId: string) => {
    // Logger l'ouverture du modal de suppression
    const campagneToDelete = campagnes.find(c => c.id === campagneId);
    if (campagneToDelete) {
      logAction(
        'Ouverture modal suppression campagne',
        `Tentative de suppression de la campagne "${campagneToDelete.titre}"`,
        'delete',
        'campagne',
        campagneId,
        campagneToDelete,
        undefined,
        undefined,
        'medium'
      );
    }

    setDeleteCampagneId(campagneId);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (deleteCampagneId) {
      // Récupérer les informations de la campagne avant suppression pour le logging
      const campagneToDelete = campagnes.find(c => c.id === deleteCampagneId);

      setCampagnes(prev => prev.filter(campagne => campagne.id !== deleteCampagneId));

      // Logger la suppression de campagne
      if (campagneToDelete) {
        logAction(
          'Suppression de campagne',
          `Campagne "${campagneToDelete.titre}" supprimée (Budget: ${campagneToDelete.budget} XAF)`,
          'delete',
          'campagne',
          deleteCampagneId,
          campagneToDelete,
          undefined,
          { budget: campagneToDelete.budget, donsRecus: campagneToDelete.donsRecus },
          'high'
        );
      }

      setShowDeleteModal(false);
      setDeleteCampagneId(null);
      alert('Campagne supprimée avec succès !');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Créer la nouvelle campagne
      const newCampagne = {
        id: (campagnes.length + 1).toString(),
        titre: campagneFormData.titre,
        description: campagneFormData.description,
        objectif: campagneFormData.objectif,
        budget: parseInt(campagneFormData.budget),
        donsRecus: 0,
        dateDebut: campagneFormData.dateDebut,
        dateFin: campagneFormData.dateFin,
        statut: 'à venir' as const,
        categorie: campagneFormData.categorie,
        image: campagneFormData.imageUrl || '/images/campagne-default.jpg',
        participants: 0,
        regions: campagneFormData.regions.filter(region => region.trim() !== '')
      };

      // Ajouter la campagne à l'état local
      setCampagnes(prev => [...prev, newCampagne]);

      // Réinitialiser le formulaire
      setCampagneFormData({
        titre: '',
        description: '',
        objectif: '',
        budget: '',
        dateDebut: '',
        dateFin: '',
        categorie: 'Santé',
        regions: [''],
        imageUrl: ''
      });

      setShowAddModal(false);

      // Logger la création de campagne
      logAction(
        'Création de campagne',
        `Nouvelle campagne "${newCampagne.titre}" créée avec un budget de ${newCampagne.budget} XAF`,
        'create',
        'campagne',
        newCampagne.id,
        undefined,
        newCampagne,
        { budget: newCampagne.budget, categorie: newCampagne.categorie }
      );

      alert('Campagne créée avec succès !');

    } catch (error) {
      console.error('Erreur lors de la création de la campagne:', error);
      alert('Erreur lors de la création de la campagne');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCampagne) return;

    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mettre à jour la campagne
      setCampagnes(prev =>
        prev.map(campagne =>
          campagne.id === editingCampagne.id
            ? {
                ...campagne,
                titre: campagneFormData.titre,
                description: campagneFormData.description,
                objectif: campagneFormData.objectif,
                budget: parseInt(campagneFormData.budget),
                dateDebut: campagneFormData.dateDebut,
                dateFin: campagneFormData.dateFin,
                categorie: campagneFormData.categorie,
                regions: campagneFormData.regions.filter(region => region.trim() !== ''),
                image: campagneFormData.imageUrl || campagne.image
              }
            : campagne
        )
      );

      setShowEditModal(false);
      setEditingCampagne(null);

      // Réinitialiser le formulaire
      setCampagneFormData({
        titre: '',
        description: '',
        objectif: '',
        budget: '',
        dateDebut: '',
        dateFin: '',
        categorie: 'Santé',
        regions: [''],
        imageUrl: ''
      });

      alert('Campagne modifiée avec succès !');

      // Logger la modification de campagne
      logAction(
        'Modification de campagne',
        `Campagne "${campagneFormData.titre}" modifiée`,
        'update',
        'campagne',
        editingCampagne.id,
        editingCampagne,
        campagneFormData,
        { changes: 'Titre, description, objectif, budget, dates, catégorie, régions' }
      );

    } catch (error) {
      console.error('Erreur lors de la modification de la campagne:', error);
      alert('Erreur lors de la modification de la campagne');
    } finally {
      setIsSubmitting(false);
    }
  };

  const addRegion = () => {
    setCampagneFormData(prev => ({
      ...prev,
      regions: [...prev.regions, '']
    }));
  };

  const removeRegion = (index: number) => {
    setCampagneFormData(prev => ({
      ...prev,
      regions: prev.regions.filter((_, i) => i !== index)
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setCampagneFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegionChange = (index: number, value: string) => {
    setCampagneFormData(prev => ({
      ...prev,
      regions: prev.regions.map((region, i) => i === index ? value : region)
    }));
  };

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div>
        {/* En-tête */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Campagnes
              </h1>
            </div>
            <p className="text-gray-600 ml-13">Gérez les campagnes de collecte de fonds et suivez leur progression</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowAddModal(true)}
            className="shadow-lg hover:shadow-xl transition-all duration-200 px-6 py-3"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nouvelle campagne
          </Button>
        </div>

        {/* Section Recherche et Filtres */}
        <div className="bg-gradient-to-r from-green-50 via-white to-blue-50 rounded-2xl p-6 mb-8 border border-green-100/50 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Barre de recherche */}
            <div className="flex-1">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Rechercher par titre, description, objectif..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-base border-2 border-gray-200 focus:border-green-400 rounded-xl shadow-sm"
                  icon={<Search className="w-5 h-5 text-gray-400" />}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Effacer la recherche"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Filtres */}
            <div className="flex gap-3">
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-3 pr-8 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent font-medium bg-white shadow-sm appearance-none cursor-pointer"
                  aria-label="Filtrer par statut"
                >
                  <option value="Tous">Tous les statuts</option>
                  <option value="à venir">À venir</option>
                  <option value="en cours">En cours</option>
                  <option value="terminée">Terminée</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-transparent border-t-4 border-gray-400"></div>
                </div>
              </div>

              <div className="relative">
                <select
                  value={categorieFilter}
                  onChange={(e) => setCategorieFilter(e.target.value)}
                  className="px-4 py-3 pr-8 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent font-medium bg-white shadow-sm appearance-none cursor-pointer"
                  aria-label="Filtrer par catégorie"
                >
                  <option value="Toutes">Toutes les catégories</option>
                  <option value="Santé">Santé</option>
                  <option value="Éducation">Éducation</option>
                  <option value="Urgence">Urgence</option>
                  <option value="Environnement">Environnement</option>
                  <option value="Social">Social</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-transparent border-t-4 border-gray-400"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Résultats et statistiques */}
          <div className="mt-6 pt-4 border-t border-green-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">
                    {filteredCampagnes.length} campagne{filteredCampagnes.length !== 1 ? 's' : ''} trouvée{filteredCampagnes.length !== 1 ? 's' : ''}
                  </span>
                </div>
                {(searchTerm || statusFilter !== 'Tous' || categorieFilter !== 'Toutes') && (
                  <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    {searchTerm && `recherche: "${searchTerm}"`}
                    {statusFilter !== 'Tous' && `${searchTerm ? ', ' : ''}statut: ${statusFilter}`}
                    {categorieFilter !== 'Toutes' && `${(searchTerm || statusFilter !== 'Tous') ? ', ' : ''}catégorie: ${categorieFilter}`}
                  </span>
                )}
              </div>

              {/* Bouton réinitialiser si filtres actifs */}
              {(searchTerm || statusFilter !== 'Tous' || categorieFilter !== 'Toutes') && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('Tous');
                    setCategorieFilter('Toutes');
                  }}
                  className="text-gray-600 hover:text-gray-800 border-gray-300"
                >
                  <X className="w-4 h-4 mr-1" />
                  Réinitialiser
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Grille des campagnes */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCampagnes.length === 0 ? (
            <div className="col-span-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Target className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Aucune campagne trouvée</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto leading-relaxed">
                  Essayez de modifier vos critères de recherche ou de filtrage pour découvrir d'autres campagnes.
                </p>
                <div className="flex justify-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('Tous');
                      setCategorieFilter('Toutes');
                    }}
                    className="px-6"
                  >
                    Réinitialiser les filtres
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => setShowAddModal(true)}
                    className="px-6"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Créer une campagne
                  </Button>
                </div>
              </motion.div>
            </div>
          ) : (
            filteredCampagnes.map((campagne) => (
              <motion.div
                key={campagne.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  {/* Header avec gradient et image */}
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-green-500 via-blue-500 to-purple-500 relative overflow-hidden">
                      {/* Pattern décoratif */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full -mb-16 -mr-16"></div>
                        <div className="absolute top-4 left-4 w-16 h-16 bg-white/10 rounded-full"></div>
                      </div>

                      {/* Icône principale */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl">
                          <Target className="w-10 h-10 text-white" />
                        </div>
                      </div>

                      {/* Badge statut en haut à droite */}
                      <div className="absolute top-4 right-4">
                        <select
                          value={campagne.statut}
                          onChange={(e) => handleStatusChange(campagne.id, e.target.value as 'à venir' | 'en cours' | 'terminée')}
                          className={`px-3 py-1 text-xs rounded-full font-semibold border-0 shadow-lg transition-all duration-200 ${
                            campagne.statut === 'à venir'
                              ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                              : campagne.statut === 'en cours'
                              ? 'bg-blue-500 text-white hover:bg-blue-600'
                              : 'bg-gray-500 text-white hover:bg-gray-600'
                          }`}
                          aria-label={`Changer le statut de ${campagne.titre}`}
                        >
                          <option value="à venir">À venir</option>
                          <option value="en cours">En cours</option>
                          <option value="terminée">Terminée</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Contenu principal */}
                  <div className="p-6">
                    {/* Badge catégorie */}
                    <div className="mb-4">
                      <Badge
                        variant={
                          campagne.categorie === 'Santé' ? 'success' :
                          campagne.categorie === 'Éducation' ? 'info' :
                          campagne.categorie === 'Urgence' ? 'danger' :
                          campagne.categorie === 'Environnement' ? 'warning' : 'default'
                        }
                        className="text-xs font-semibold px-3 py-1"
                      >
                        {campagne.categorie}
                      </Badge>
                    </div>

                    {/* Titre et description */}
                    <h3 className="font-bold text-xl mb-3 text-gray-900 group-hover:text-green-600 transition-colors duration-200">
                      {campagne.titre}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {campagne.description}
                    </p>

                    {/* Objectif */}
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 font-medium mb-1">Objectif</p>
                      <p className="text-sm font-semibold text-gray-900">{campagne.objectif}</p>
                    </div>

                    {/* Informations clés */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <DollarSign className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Budget</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {formatMontant(campagne.budget, 'XAF')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Récolté</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {formatMontant(campagne.donsRecus, 'XAF')}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Barre de progression des dons */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Progression</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {Math.round((campagne.donsRecus / campagne.budget) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-blue-600 transition-all duration-300 ease-out rounded-full"
                          style={{ width: `${Math.min((campagne.donsRecus / campagne.budget) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Dates et participants */}
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="text-gray-600">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {formatDateCourt(campagne.dateDebut)} - {formatDateCourt(campagne.dateFin)}
                      </span>
                      <span className="text-gray-600">
                        <Users className="w-4 h-4 inline mr-1" />
                        {campagne.participants} participants
                      </span>
                    </div>

                    {/* Régions */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 font-medium mb-2">Régions concernées</p>
                      <div className="flex flex-wrap gap-1">
                        {campagne.regions.slice(0, 3).map((region: string, index: number) => (
                          <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                            {region}
                          </span>
                        ))}
                        {campagne.regions.length > 3 && (
                          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                            +{campagne.regions.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Boutons d'action */}
                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditCampagne(campagne)}
                        className="flex-1 border-gray-300 hover:border-green-400 hover:bg-green-50 transition-all duration-200"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Éditer
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteCampagne(campagne.id)}
                        className="flex-1 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 transition-all duration-200"
                      >
                        <Trash className="w-4 h-4 mr-2" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>

        {/* Section Dons */}
        <div className="mt-12">
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Gestion des Dons
                </h2>
              </div>
              <p className="text-gray-600 ml-13">Suivez et gérez tous les dons reçus pour vos campagnes</p>
            </div>
          </div>

          {/* Filtres pour les dons */}
          <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 rounded-2xl p-6 mb-8 border border-blue-100/50 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <select
                  value={selectedCampagne || ''}
                  onChange={(e) => setSelectedCampagne(e.target.value || null)}
                  className="w-full h-12 px-4 border-2 border-gray-200 focus:border-blue-400 rounded-xl shadow-sm text-base"
                  aria-label="Filtrer par campagne"
                >
                  <option value="">Toutes les campagnes</option>
                  {campagnes.map(campagne => (
                    <option key={campagne.id} value={campagne.id}>
                      {campagne.titre}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Tableau des dons */}
          <Card className="overflow-hidden shadow-xl border-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Donateur</th>
                    <th className="px-6 py-4 text-left font-semibold">Campagne</th>
                    <th className="px-6 py-4 text-left font-semibold">Montant</th>
                    <th className="px-6 py-4 text-left font-semibold">Mode de Paiement</th>
                    <th className="px-6 py-4 text-left font-semibold">Informations</th>
                    <th className="px-6 py-4 text-left font-semibold">Date</th>
                    <th className="px-6 py-4 text-left font-semibold">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dons
                    .filter(don => !selectedCampagne || don.campagneId === selectedCampagne)
                    .map((don) => {
                      const campagne = campagnes.find(c => c.id === don.campagneId);
                      return (
                        <tr key={don.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-semibold text-gray-900">{don.nomDonateur}</div>
                              {don.emailDonateur && (
                                <div className="text-sm text-gray-500">{don.emailDonateur}</div>
                              )}
                              {don.telephoneDonateur && (
                                <div className="text-sm text-gray-500">{don.telephoneDonateur}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">
                              {campagne?.titre || 'Campagne inconnue'}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-semibold text-green-600">
                              {formatMontant(don.montant, 'XAF')}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Badge
                              variant={
                                don.modePaiement === 'OM' ? 'success' :
                                don.modePaiement === 'MOMO' ? 'info' :
                                don.modePaiement === 'Visa' ? 'warning' : 'default'
                              }
                              className="font-semibold"
                            >
                              {don.modePaiement}
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">
                              {don.numeroCompte && (
                                <div>Compte: {don.numeroCompte}</div>
                              )}
                              {don.numeroCarte && (
                                <div>Carte: {don.numeroCarte}</div>
                              )}
                              {don.referenceTransaction && (
                                <div>Réf: {don.referenceTransaction}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">
                              {formatDateCourt(don.dateDon)}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Badge
                              variant={
                                don.statut === 'confirmé' ? 'success' :
                                don.statut === 'en attente' ? 'warning' : 'danger'
                              }
                            >
                              {don.statut === 'confirmé' ? 'Confirmé' :
                               don.statut === 'en attente' ? 'En attente' : 'Échoué'}
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

            {dons.filter(don => !selectedCampagne || don.campagneId === selectedCampagne).length === 0 && (
              <div className="text-center py-12">
                <DollarSign className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun don trouvé</h3>
                <p className="text-gray-500">
                  {selectedCampagne ? 'Aucun don pour cette campagne.' : 'Aucun don enregistré.'}
                </p>
              </div>
            )}
          </Card>

          {/* Statistiques des dons */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total dons</p>
                  <p className="text-2xl font-bold">
                    {formatMontant(dons.reduce((sum, don) => sum + don.montant, 0), 'XAF')}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-green-200" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Nombre de donateurs</p>
                  <p className="text-2xl font-bold">{dons.length}</p>
                </div>
                <Users className="w-8 h-8 text-blue-200" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Moyenne par don</p>
                  <p className="text-2xl font-bold">
                    {formatMontant(dons.length > 0 ? dons.reduce((sum, don) => sum + don.montant, 0) / dons.length : 0, 'XAF')}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-200" />
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Dons confirmés</p>
                  <p className="text-2xl font-bold">
                    {dons.filter(don => don.statut === 'confirmé').length}
                  </p>
                </div>
                <Target className="w-8 h-8 text-orange-200" />
              </div>
            </Card>
          </div>
        </div>

        {/* Modal Ajouter Campagne */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Nouvelle campagne"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Colonne gauche - Informations générales */}
              <div className="space-y-6">
                <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    Informations générales
                  </h2>
                  <div className="space-y-4">
                    <Input
                      label="Titre de la campagne"
                      value={campagneFormData.titre}
                      onChange={(e) => handleInputChange('titre', e.target.value)}
                      required
                    />
                    <Textarea
                      label="Description"
                      value={campagneFormData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={3}
                      required
                    />
                    <Textarea
                      label="Objectif"
                      value={campagneFormData.objectif}
                      onChange={(e) => handleInputChange('objectif', e.target.value)}
                      rows={2}
                      placeholder="Décrivez l'objectif principal de la campagne"
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Budget (XAF)"
                        type="number"
                        value={campagneFormData.budget}
                        onChange={(e) => handleInputChange('budget', e.target.value)}
                        placeholder="0"
                        required
                      />
                      <select
                        value={campagneFormData.categorie}
                        onChange={(e) => handleInputChange('categorie', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        aria-label="Sélectionner la catégorie"
                      >
                        <option value="Santé">Santé</option>
                        <option value="Éducation">Éducation</option>
                        <option value="Urgence">Urgence</option>
                        <option value="Environnement">Environnement</option>
                        <option value="Social">Social</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Date de début"
                        type="date"
                        value={campagneFormData.dateDebut}
                        onChange={(e) => handleInputChange('dateDebut', e.target.value)}
                        required
                      />
                      <Input
                        label="Date de fin"
                        type="date"
                        value={campagneFormData.dateFin}
                        onChange={(e) => handleInputChange('dateFin', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </Card>

                <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Régions concernées
                  </h2>
                  <div className="space-y-3">
                    {campagneFormData.regions.map((region, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={region}
                          onChange={(e) => handleRegionChange(index, e.target.value)}
                          placeholder={`Région ${index + 1}`}
                        />
                        {campagneFormData.regions.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeRegion(index)}
                            className="px-3 text-red-600 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addRegion}
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter une région
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Colonne droite - Image et aperçu */}
              <div className="space-y-6">
                <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-purple-600" />
                    Image de la campagne
                  </h2>
                  <div className="space-y-4">
                    {campagneFormData.imageUrl ? (
                      <div>
                        <img
                          src={campagneFormData.imageUrl}
                          alt="Aperçu"
                          className="w-full h-48 object-cover rounded-2xl mb-3 shadow-lg"
                        />
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCampagneFormData({ ...campagneFormData, imageUrl: '' })}
                            className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Supprimer
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => document.getElementById('campagne-image-upload')?.click()}
                            className="flex-1"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Changer
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="border-2 border-dashed border-gray-300 hover:border-green-400 rounded-2xl p-8 text-center transition-all cursor-pointer bg-gradient-to-br from-gray-50 to-white"
                        onClick={() => document.getElementById('campagne-image-upload')?.click()}
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <Upload className="w-8 h-8 text-white" />
                        </div>
                        <p className="text-sm font-semibold text-gray-900 mb-2">
                          Cliquez pour ajouter une image
                        </p>
                        <p className="text-xs text-gray-500 mb-3">PNG, JPG jusqu'à 5MB</p>
                        <Button variant="outline" size="sm" className="shadow-sm">
                          Choisir une image
                        </Button>
                      </motion.div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setCampagneFormData({ ...campagneFormData, imageUrl: event.target?.result as string });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                      id="campagne-image-upload"
                    />
                  </div>
                </Card>

                <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Aperçu
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Titre:</span>
                      <span className="font-medium">{campagneFormData.titre || 'Non défini'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-medium">{campagneFormData.budget ? formatMontant(parseInt(campagneFormData.budget), 'XAF') : 'Non défini'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Catégorie:</span>
                      <span className="font-medium">{campagneFormData.categorie || 'Non défini'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Régions:</span>
                      <span className="font-medium">{campagneFormData.regions.filter(r => r.trim()).length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Image:</span>
                      <span className="font-medium">{campagneFormData.imageUrl ? 'Ajoutée' : 'Par défaut'}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 mt-8 pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAddModal(false)}
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting || !campagneFormData.titre || !campagneFormData.description || !campagneFormData.objectif}
              >
                {isSubmitting ? 'Création...' : 'Créer la campagne'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal Éditer Campagne */}
        <Modal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setEditingCampagne(null);
            setCampagneFormData({
              titre: '',
              description: '',
              objectif: '',
              budget: '',
              dateDebut: '',
              dateFin: '',
              categorie: 'Santé',
              regions: [''],
              imageUrl: ''
            });
          }}
          title="Modifier la campagne"
        >
          <form onSubmit={handleEditSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Colonne gauche - Informations générales */}
              <div className="space-y-6">
                <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    Informations générales
                  </h2>
                  <div className="space-y-4">
                    <Input
                      label="Titre de la campagne"
                      value={campagneFormData.titre}
                      onChange={(e) => handleInputChange('titre', e.target.value)}
                      required
                    />
                    <Textarea
                      label="Description"
                      value={campagneFormData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={3}
                      required
                    />
                    <Textarea
                      label="Objectif"
                      value={campagneFormData.objectif}
                      onChange={(e) => handleInputChange('objectif', e.target.value)}
                      rows={2}
                      placeholder="Décrivez l'objectif principal de la campagne"
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Budget (XAF)"
                        type="number"
                        value={campagneFormData.budget}
                        onChange={(e) => handleInputChange('budget', e.target.value)}
                        placeholder="0"
                        required
                      />
                      <select
                        value={campagneFormData.categorie}
                        onChange={(e) => handleInputChange('categorie', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        aria-label="Sélectionner la catégorie"
                      >
                        <option value="Santé">Santé</option>
                        <option value="Éducation">Éducation</option>
                        <option value="Urgence">Urgence</option>
                        <option value="Environnement">Environnement</option>
                        <option value="Social">Social</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Date de début"
                        type="date"
                        value={campagneFormData.dateDebut}
                        onChange={(e) => handleInputChange('dateDebut', e.target.value)}
                        required
                      />
                      <Input
                        label="Date de fin"
                        type="date"
                        value={campagneFormData.dateFin}
                        onChange={(e) => handleInputChange('dateFin', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </Card>

                <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Régions concernées
                  </h2>
                  <div className="space-y-3">
                    {campagneFormData.regions.map((region, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={region}
                          onChange={(e) => handleRegionChange(index, e.target.value)}
                          placeholder={`Région ${index + 1}`}
                        />
                        {campagneFormData.regions.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeRegion(index)}
                            className="px-3 text-red-600 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addRegion}
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter une région
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Colonne droite - Image et aperçu */}
              <div className="space-y-6">
                <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-purple-600" />
                    Image de la campagne
                  </h2>
                  <div className="space-y-4">
                    {campagneFormData.imageUrl ? (
                      <div>
                        <img
                          src={campagneFormData.imageUrl}
                          alt="Aperçu"
                          className="w-full h-48 object-cover rounded-2xl mb-3 shadow-lg"
                        />
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCampagneFormData({ ...campagneFormData, imageUrl: '' })}
                            className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Supprimer
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => document.getElementById('edit-campagne-image-upload')?.click()}
                            className="flex-1"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Changer
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="border-2 border-dashed border-gray-300 hover:border-green-400 rounded-2xl p-8 text-center transition-all cursor-pointer bg-gradient-to-br from-gray-50 to-white"
                        onClick={() => document.getElementById('edit-campagne-image-upload')?.click()}
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <Upload className="w-8 h-8 text-white" />
                        </div>
                        <p className="text-sm font-semibold text-gray-900 mb-2">
                          Cliquez pour ajouter une image
                        </p>
                        <p className="text-xs text-gray-500 mb-3">PNG, JPG jusqu'à 5MB</p>
                        <Button variant="outline" size="sm" className="shadow-sm">
                          Choisir une image
                        </Button>
                      </motion.div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setCampagneFormData({ ...campagneFormData, imageUrl: event.target?.result as string });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                      id="edit-campagne-image-upload"
                    />
                  </div>
                </Card>

                <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-white">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Aperçu
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Titre:</span>
                      <span className="font-medium">{campagneFormData.titre || 'Non défini'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-medium">{campagneFormData.budget ? formatMontant(parseInt(campagneFormData.budget), 'XAF') : 'Non défini'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Catégorie:</span>
                      <span className="font-medium">{campagneFormData.categorie || 'Non défini'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Régions:</span>
                      <span className="font-medium">{campagneFormData.regions.filter(r => r.trim()).length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Image:</span>
                      <span className="font-medium">{campagneFormData.imageUrl ? 'Ajoutée' : 'Par défaut'}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 mt-8 pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingCampagne(null);
                  setCampagneFormData({
                    titre: '',
                    description: '',
                    objectif: '',
                    budget: '',
                    dateDebut: '',
                    dateFin: '',
                    categorie: 'Santé',
                    regions: [''],
                    imageUrl: ''
                  });
                }}
                disabled={isSubmitting}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting || !campagneFormData.titre || !campagneFormData.description || !campagneFormData.objectif}
              >
                {isSubmitting ? 'Modification...' : 'Modifier la campagne'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal de confirmation de suppression */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeleteCampagneId(null);
          }}
          title="Confirmer la suppression"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Supprimer cette campagne ?
            </h3>
            <p className="text-gray-600 mb-6">
              Cette action est irréversible. Toutes les données de cette campagne seront supprimées définitivement.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteCampagneId(null);
                }}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                onClick={handleConfirmDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Supprimer
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Campagnes;