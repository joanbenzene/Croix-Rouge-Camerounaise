import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Users, Clock, FileText, X, Upload, Pencil, Trash } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Textarea from '../../components/Textarea';
import { mockFormations } from '../../utils/mockData';
import { formatDateCourt, formatMontant } from '../../utils/helpers';
import { useLogging } from '../../utils/loggingService';

const Formations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formations, setFormations] = useState(mockFormations);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusFilter, setStatusFilter] = useState('Tous');
  const [dateFilter, setDateFilter] = useState('Toutes');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingFormation, setEditingFormation] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteFormationId, setDeleteFormationId] = useState<string | null>(null);
  const [formationFormData, setFormationFormData] = useState({
    titre: '',
    description: '',
    duree: '',
    niveau: 'Débutant',
    prix: '',
    capacite: '',
    prochaineCession: '',
    programme: [''],
    imageUrl: ''
  });

  const { logAction } = useLogging();

  const filteredFormations = formations.filter((formation: any) => {
    // Recherche intelligente : titre, description, niveau, programme
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm ||
      formation.titre.toLowerCase().includes(searchLower) ||
      formation.description.toLowerCase().includes(searchLower) ||
      formation.niveau.toLowerCase().includes(searchLower) ||
      formation.programme.some((point: string) => point.toLowerCase().includes(searchLower));

    const matchesStatus = statusFilter === 'Tous' || formation.statut === statusFilter;

    let matchesDate = true;
    if (dateFilter !== 'Toutes') {
      const today = new Date();
      const formationDate = new Date(formation.prochaineCession);

      switch (dateFilter) {
        case 'Cette semaine':
          const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
          matchesDate = formationDate >= today && formationDate <= weekFromNow;
          break;
        case 'Ce mois':
          const monthFromNow = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
          matchesDate = formationDate >= today && formationDate <= monthFromNow;
          break;
        case 'Ce trimestre':
          const quarterFromNow = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate());
          matchesDate = formationDate >= today && formationDate <= quarterFromNow;
          break;
        case 'Passées':
          matchesDate = formationDate < today;
          break;
      }
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleInputChange = (field: string, value: string) => {
    setFormationFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleProgrammeChange = (index: number, value: string) => {
    const newProgramme = [...formationFormData.programme];
    newProgramme[index] = value;
    setFormationFormData(prev => ({
      ...prev,
      programme: newProgramme
    }));
  };

  const addProgrammeItem = () => {
    setFormationFormData(prev => ({
      ...prev,
      programme: [...prev.programme, '']
    }));
  };

  const removeProgrammeItem = (index: number) => {
    const newProgramme = formationFormData.programme.filter((_, i) => i !== index);
    setFormationFormData(prev => ({
      ...prev,
      programme: newProgramme
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Créer la nouvelle formation
      const newFormation = {
        id: (formations.length + 1).toString(),
        titre: formationFormData.titre,
        slug: formationFormData.titre.toLowerCase().replace(/\s+/g, '-'),
        description: formationFormData.description,
        duree: formationFormData.duree,
        niveau: formationFormData.niveau,
        prix: parseInt(formationFormData.prix),
        image: formationFormData.imageUrl || '/images/formation-default.jpg',
        prochaineCession: formationFormData.prochaineCession,
        dateDebut: formationFormData.prochaineCession,
        nbParticipants: 0,
        inscrits: 0,
        capacite: parseInt(formationFormData.capacite),
        programme: formationFormData.programme.filter(item => item.trim() !== ''),
        statut: 'à venir' as const
      };

      // Ajouter la formation à l'état local
      setFormations(prev => [...prev, newFormation]);

      // Logger la création de formation
      logAction(
        'Création de formation',
        `Nouvelle formation "${newFormation.titre}" créée avec un prix de ${newFormation.prix} XAF`,
        'create',
        'formation',
        newFormation.id,
        undefined,
        newFormation,
        { prix: newFormation.prix, niveau: newFormation.niveau, capacite: newFormation.capacite }
      );

      // Réinitialiser le formulaire
      setFormationFormData({
        titre: '',
        description: '',
        duree: '',
        niveau: 'Débutant',
        prix: '',
        capacite: '',
        prochaineCession: '',
        programme: [''],
        imageUrl: ''
      });

      setShowAddModal(false);

      // Afficher un message de succès (simulation)
      alert('Formation créée avec succès !');

    } catch (error) {
      console.error('Erreur lors de la création de la formation:', error);
      alert('Erreur lors de la création de la formation');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = (formationId: string, newStatus: 'à venir' | 'en cours' | 'terminée') => {
    const formationToUpdate = formations.find(f => f.id === formationId);
    if (formationToUpdate) {
      // Logger le changement de statut
      logAction(
        'Changement de statut formation',
        `Statut de la formation "${formationToUpdate.titre}" changé de "${formationToUpdate.statut}" à "${newStatus}"`,
        'update',
        'formation',
        formationId,
        formationToUpdate,
        { ...formationToUpdate, statut: newStatus },
        { statutAvant: formationToUpdate.statut, statutApres: newStatus },
        'medium'
      );
    }

    setFormations(prev =>
      prev.map(formation =>
        formation.id === formationId
          ? { ...formation, statut: newStatus }
          : formation
      )
    );
  };

  const handleEditFormation = (formation: any) => {
    // Logger l'ouverture du modal d'édition
    logAction(
      'Ouverture modal édition formation',
      `Consultation du modal d'édition pour la formation "${formation.titre}"`,
      'view',
      'formation',
      formation.id,
      formation,
      undefined,
      undefined,
      'low'
    );

    setEditingFormation(formation);
    setFormationFormData({
      titre: formation.titre,
      description: formation.description,
      duree: formation.duree,
      niveau: formation.niveau,
      prix: formation.prix.toString(),
      capacite: formation.capacite.toString(),
      prochaineCession: formation.prochaineCession,
      programme: formation.programme,
      imageUrl: formation.image
    });
    setShowEditModal(true);
  };

  const handleDeleteFormation = (formationId: string) => {
    // Logger l'ouverture du modal de suppression
    const formationToDelete = formations.find(f => f.id === formationId);
    if (formationToDelete) {
      logAction(
        'Ouverture modal suppression formation',
        `Tentative de suppression de la formation "${formationToDelete.titre}"`,
        'delete',
        'formation',
        formationId,
        formationToDelete,
        undefined,
        undefined,
        'medium'
      );
    }

    setDeleteFormationId(formationId);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (deleteFormationId) {
      // Récupérer les informations de la formation avant suppression pour le logging
      const formationToDelete = formations.find(f => f.id === deleteFormationId);

      setFormations(prev => prev.filter(formation => formation.id !== deleteFormationId));

      // Logger la suppression de formation
      if (formationToDelete) {
        logAction(
          'Suppression de formation',
          `Formation "${formationToDelete.titre}" supprimée (Prix: ${formationToDelete.prix} XAF)`,
          'delete',
          'formation',
          deleteFormationId,
          formationToDelete,
          undefined,
          { prix: formationToDelete.prix, niveau: formationToDelete.niveau, inscrits: formationToDelete.inscrits },
          'high'
        );
      }

      setShowDeleteModal(false);
      setDeleteFormationId(null);
      alert('Formation supprimée avec succès !');
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFormation) return;

    setIsSubmitting(true);

    try {
      // Simulation d'une requête API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mettre à jour la formation
      setFormations(prev =>
        prev.map(formation =>
          formation.id === editingFormation.id
            ? {
                ...formation,
                titre: formationFormData.titre,
                description: formationFormData.description,
                duree: formationFormData.duree,
                niveau: formationFormData.niveau,
                prix: parseInt(formationFormData.prix),
                capacite: parseInt(formationFormData.capacite),
                prochaineCession: formationFormData.prochaineCession,
                programme: formationFormData.programme.filter(item => item.trim() !== ''),
                image: formationFormData.imageUrl || formation.image
              }
            : formation
        )
      );

      // Logger la modification de formation
      logAction(
        'Modification de formation',
        `Formation "${formationFormData.titre}" modifiée`,
        'update',
        'formation',
        editingFormation.id,
        editingFormation,
        formationFormData,
        { changes: 'Titre, description, durée, niveau, prix, capacité, dates, programme' }
      );

      setShowEditModal(false);
      setEditingFormation(null);

      // Réinitialiser le formulaire
      setFormationFormData({
        titre: '',
        description: '',
        duree: '',
        niveau: 'Débutant',
        prix: '',
        capacite: '',
        prochaineCession: '',
        programme: [''],
        imageUrl: ''
      });

      alert('Formation modifiée avec succès !');

    } catch (error) {
      console.error('Erreur lors de la modification de la formation:', error);
      alert('Erreur lors de la modification de la formation');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div>
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Formations
              </h1>
            </div>
            <p className="text-gray-600 ml-13">Gérez les formations disponibles</p>
          </div>
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Nouvelle formation
          </Button>
        </div>

        <Card className="mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Rechercher une formation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-5 h-5" />}
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
                aria-label="Filtrer par statut"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="à venir">À venir</option>
                <option value="en cours">En cours</option>
                <option value="terminée">Terminée</option>
              </select>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
                aria-label="Filtrer par date"
              >
                <option value="Toutes">Toutes les dates</option>
                <option value="Cette semaine">Cette semaine</option>
                <option value="Ce mois">Ce mois</option>
                <option value="Ce trimestre">Ce trimestre</option>
                <option value="Passées">Passées</option>
              </select>
            </div>
          </div>

          {/* Affichage des filtres actifs */}
          {(searchTerm || statusFilter !== 'Tous' || dateFilter !== 'Toutes') && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Filtres actifs:</span>
                <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {searchTerm && `recherche: "${searchTerm}"`}
                  {statusFilter !== 'Tous' && `${searchTerm ? ', ' : ''}statut: ${statusFilter}`}
                  {dateFilter !== 'Toutes' && `${(searchTerm || statusFilter !== 'Tous') ? ', ' : ''}période: ${dateFilter}`}
                </span>
              </div>

              {/* Bouton réinitialiser si filtres actifs */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('Tous');
                  setDateFilter('Toutes');
                }}
                className="text-gray-600 hover:text-gray-800 border-gray-300"
              >
                <X className="w-4 h-4 mr-1" />
                Réinitialiser
              </Button>
            </div>
          )}
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredFormations.length === 0 ? (
            <div className="col-span-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Search className="w-12 h-12 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Aucune formation trouvée</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto leading-relaxed">
                  Essayez de modifier vos critères de recherche ou de filtrage pour découvrir d'autres formations.
                </p>
                <div className="flex justify-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('Tous');
                      setDateFilter('Toutes');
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
                    Créer une formation
                  </Button>
                </div>
              </motion.div>
            </div>
          ) : (
            filteredFormations.map((formation) => (
              <motion.div
                key={formation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  {/* Header avec gradient et image */}
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 relative overflow-hidden">
                      {/* Pattern décoratif */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full -mb-16 -mr-16"></div>
                        <div className="absolute top-4 left-4 w-16 h-16 bg-white/10 rounded-full"></div>
                      </div>

                      {/* Icône principale */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl">
                          <FileText className="w-10 h-10 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Badge de statut */}
                    <div className="absolute top-4 right-4">
                      <select
                        value={formation.statut}
                        onChange={(e) => handleStatusChange(formation.id, e.target.value as 'à venir' | 'en cours' | 'terminée')}
                        className={`px-3 py-1 text-xs rounded-full font-medium border-0 ${
                          formation.statut === 'à venir'
                            ? 'bg-blue-100 text-blue-800'
                            : formation.statut === 'en cours'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                        aria-label="Changer le statut de la formation"
                      >
                        <option value="à venir">À venir</option>
                        <option value="en cours">En cours</option>
                        <option value="terminée">Terminée</option>
                      </select>
                    </div>
                  </div>

                  {/* Contenu */}
                  <div className="p-6">
                    <div className="flex gap-2 mb-3">
                      <Badge variant="info" className="capitalize">{formation.niveau}</Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{formation.titre}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{formation.description}</p>
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="text-gray-600">{formatDateCourt(formation.dateDebut || formation.prochaineCession)}</span>
                      <span className="font-bold text-blue-600">{formatMontant(formation.prix || 0, 'XAF')}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-4">
                      <span className="text-gray-600">Inscrits</span>
                      <span className="font-semibold">{formation.inscrits || 0}/{formation.capacite || formation.nbParticipants}</span>
                    </div>

                    {/* Boutons d'action */}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditFormation(formation)}
                        className="flex-1"
                      >
                        <Pencil className="w-4 h-4 mr-1" />
                        Éditer
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteFormation(formation.id)}
                        className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash className="w-4 h-4 mr-1" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>

        {/* Modal Ajouter Formation */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Nouvelle formation"
          size="full"
        >
          <form onSubmit={handleSubmit}>
            <div className="max-h-[75vh] overflow-y-auto px-1">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Colonne gauche */}
                <div className="space-y-6">
                  <Card className="border-0 shadow-xl">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      Informations générales
                    </h2>
                    <div className="space-y-4">
                      <Input
                        label="Titre de la formation"
                        value={formationFormData.titre}
                        onChange={(e) => handleInputChange('titre', e.target.value)}
                        required
                      />
                      <Textarea
                        label="Description"
                        value={formationFormData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        rows={3}
                        required
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Durée"
                          value={formationFormData.duree}
                          onChange={(e) => handleInputChange('duree', e.target.value)}
                          placeholder="Ex: 7 heures"
                          required
                        />
                        <select
                          value={formationFormData.niveau}
                          onChange={(e) => handleInputChange('niveau', e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
                          aria-label="Sélectionner le niveau de difficulté"
                        >
                          <option value="Débutant">Débutant</option>
                          <option value="Intermédiaire">Intermédiaire</option>
                          <option value="Avancé">Avancé</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Prix (XAF)"
                          type="number"
                          value={formationFormData.prix}
                          onChange={(e) => handleInputChange('prix', e.target.value)}
                          placeholder="0"
                          required
                        />
                        <Input
                          label="Capacité"
                          type="number"
                          value={formationFormData.capacite}
                          onChange={(e) => handleInputChange('capacite', e.target.value)}
                          placeholder="20"
                          required
                        />
                      </div>
                      <Input
                        label="Prochaine session"
                        type="date"
                        value={formationFormData.prochaineCession}
                        onChange={(e) => handleInputChange('prochaineCession', e.target.value)}
                        required
                      />
                    </div>
                  </Card>

                  <Card className="border-0 shadow-xl">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      Programme
                    </h2>
                    <div className="space-y-3">
                      {formationFormData.programme.map((point, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={point}
                            onChange={(e) => handleProgrammeChange(index, e.target.value)}
                            placeholder={`Point ${index + 1}`}
                          />
                          {formationFormData.programme.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeProgrammeItem(index)}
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
                        onClick={addProgrammeItem}
                        className="w-full"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter un point
                      </Button>
                    </div>
                  </Card>
                </div>

                {/* Colonne droite */}
                <div className="space-y-6">
                  <Card className="border-0 shadow-xl">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Upload className="w-5 h-5 text-purple-600" />
                      Image de la formation
                    </h2>
                    <div className="space-y-4">
                      {formationFormData.imageUrl ? (
                        <div>
                          <img
                            src={formationFormData.imageUrl}
                            alt="Aperçu"
                            className="w-full h-48 object-cover rounded-2xl mb-3 shadow-lg"
                          />
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setFormationFormData({ ...formationFormData, imageUrl: '' })}
                              className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Supprimer
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => document.getElementById('formation-image-upload')?.click()}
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
                          className="border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-2xl p-8 text-center transition-all cursor-pointer bg-gradient-to-br from-gray-50 to-white"
                          onClick={() => document.getElementById('formation-image-upload')?.click()}
                        >
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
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
                              setFormationFormData({ ...formationFormData, imageUrl: event.target?.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                        id="formation-image-upload"
                      />
                    </div>
                  </Card>

                  <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-white">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      Aperçu
                    </h2>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Titre:</span>
                        <span className="font-medium">{formationFormData.titre || 'Non défini'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Durée:</span>
                        <span className="font-medium">{formationFormData.duree || 'Non défini'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix:</span>
                        <span className="font-medium">{formationFormData.prix ? formatMontant(parseInt(formationFormData.prix), 'XAF') : 'Non défini'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Capacité:</span>
                        <span className="font-medium">{formationFormData.capacite || 'Non défini'} places</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Points programme:</span>
                        <span className="font-medium">{formationFormData.programme.filter(item => item.trim()).length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Image:</span>
                        <span className="font-medium">{formationFormData.imageUrl ? 'Ajoutée' : 'Par défaut'}</span>
                      </div>
                    </div>
                  </Card>
                </div>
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
                disabled={isSubmitting || !formationFormData.titre || !formationFormData.description}
              >
                {isSubmitting ? 'Création...' : 'Créer la formation'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal Éditer Formation */}
        <Modal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setEditingFormation(null);
            setFormationFormData({
              titre: '',
              description: '',
              duree: '',
              niveau: 'Débutant',
              prix: '',
              capacite: '',
              prochaineCession: '',
              programme: [''],
              imageUrl: ''
            });
          }}
          title="Modifier la formation"
          size="full"
        >
          <form onSubmit={handleEditSubmit}>
            <div className="max-h-[75vh] overflow-y-auto px-1">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Colonne gauche - Formulaire */}
                <div className="space-y-6">
                  <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-white">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      Informations générales
                    </h2>
                    <div className="space-y-4">
                      <Input
                        label="Titre de la formation"
                        value={formationFormData.titre}
                        onChange={(e) => setFormationFormData({ ...formationFormData, titre: e.target.value })}
                        required
                      />
                      <Textarea
                        label="Description"
                        value={formationFormData.description}
                        onChange={(e) => setFormationFormData({ ...formationFormData, description: e.target.value })}
                        rows={3}
                        required
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Durée"
                          value={formationFormData.duree}
                          onChange={(e) => setFormationFormData({ ...formationFormData, duree: e.target.value })}
                          placeholder="ex: 3 jours"
                        />
                        <select
                          value={formationFormData.niveau}
                          onChange={(e) => setFormationFormData({ ...formationFormData, niveau: e.target.value })}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          aria-label="Sélectionner le niveau de difficulté"
                        >
                          <option value="Débutant">Débutant</option>
                          <option value="Intermédiaire">Intermédiaire</option>
                          <option value="Avancé">Avancé</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Prix (XAF)"
                          type="number"
                          value={formationFormData.prix}
                          onChange={(e) => setFormationFormData({ ...formationFormData, prix: e.target.value })}
                          placeholder="0"
                        />
                        <Input
                          label="Capacité"
                          type="number"
                          value={formationFormData.capacite}
                          onChange={(e) => setFormationFormData({ ...formationFormData, capacite: e.target.value })}
                          placeholder="20"
                        />
                      </div>
                      <Input
                        label="Prochaine session"
                        type="date"
                        value={formationFormData.prochaineCession}
                        onChange={(e) => setFormationFormData({ ...formationFormData, prochaineCession: e.target.value })}
                      />
                    </div>
                  </Card>

                  <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-white">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      Programme
                    </h2>
                    <div className="space-y-3">
                      {formationFormData.programme.map((point, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={point}
                            onChange={(e) => {
                              const newProgramme = [...formationFormData.programme];
                              newProgramme[index] = e.target.value;
                              setFormationFormData({ ...formationFormData, programme: newProgramme });
                            }}
                            placeholder={`Point ${index + 1}`}
                          />
                          {formationFormData.programme.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeProgrammeItem(index)}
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
                        onClick={() => setFormationFormData({
                          ...formationFormData,
                          programme: [...formationFormData.programme, '']
                        })}
                        className="w-full"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter un point
                      </Button>
                    </div>
                  </Card>
                </div>

                {/* Colonne droite - Image et aperçu */}
                <div className="space-y-6">
                  <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-50 to-white">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Upload className="w-5 h-5 text-purple-600" />
                      Image de la formation
                    </h2>
                    <div className="space-y-4">
                      {formationFormData.imageUrl ? (
                        <div>
                          <img
                            src={formationFormData.imageUrl}
                            alt="Aperçu"
                            className="w-full h-48 object-cover rounded-2xl mb-3 shadow-lg"
                          />
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setFormationFormData({ ...formationFormData, imageUrl: '' })}
                              className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Supprimer
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => document.getElementById('edit-formation-image-upload')?.click()}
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
                          className="border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-2xl p-8 text-center transition-all cursor-pointer bg-gradient-to-br from-gray-50 to-white"
                          onClick={() => document.getElementById('edit-formation-image-upload')?.click()}
                        >
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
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
                              setFormationFormData({ ...formationFormData, imageUrl: event.target?.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden"
                        id="edit-formation-image-upload"
                      />
                    </div>
                  </Card>

                  <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-white">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      Aperçu
                    </h2>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Titre:</span>
                        <span className="font-medium">{formationFormData.titre || 'Non défini'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Durée:</span>
                        <span className="font-medium">{formationFormData.duree || 'Non défini'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix:</span>
                        <span className="font-medium">{formationFormData.prix ? formatMontant(parseInt(formationFormData.prix), 'XAF') : 'Non défini'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Capacité:</span>
                        <span className="font-medium">{formationFormData.capacite || 'Non défini'} places</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Points programme:</span>
                        <span className="font-medium">{formationFormData.programme.filter(item => item.trim()).length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Image:</span>
                        <span className="font-medium">{formationFormData.imageUrl ? 'Ajoutée' : 'Par défaut'}</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 mt-8 pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingFormation(null);
                  setFormationFormData({
                    titre: '',
                    description: '',
                    duree: '',
                    niveau: 'Débutant',
                    prix: '',
                    capacite: '',
                    prochaineCession: '',
                    programme: [''],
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
                disabled={isSubmitting || !formationFormData.titre || !formationFormData.description}
              >
                {isSubmitting ? 'Modification...' : 'Modifier la formation'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal de confirmation de suppression */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeleteFormationId(null);
          }}
          title="Confirmer la suppression"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Supprimer cette formation ?
            </h3>
            <p className="text-gray-600 mb-6">
              Cette action est irréversible. Toutes les données de cette formation seront supprimées définitivement.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteFormationId(null);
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

export default Formations;
