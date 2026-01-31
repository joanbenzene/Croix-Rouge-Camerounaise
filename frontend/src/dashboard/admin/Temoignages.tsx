import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, XCircle, MessageSquare, Star, Eye } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import { mockTemoignages } from '../../utils/mockData';
import { formatDateCourt } from '../../utils/helpers';
import { useLogging } from '../../utils/loggingService';

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Temoignages = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState<string>('tous');
  const [temoignages, setTemoignages] = useState(mockTemoignages);
  const [selectedTemoignage, setSelectedTemoignage] = useState<any>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [newTemoignage, setNewTemoignage] = useState({
    auteur: '',
    email: '',
    contenu: '',
    note: 5
  });
  const [editTemoignage, setEditTemoignage] = useState({
    id: '',
    auteur: '',
    email: '',
    contenu: '',
    note: 5
  });

  const { logAction } = useLogging();

  const filteredTemoignages = temoignages.filter((temoignage: any) => {
    const matchesSearch = temoignage.contenu.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          temoignage.auteur.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = filterStatut === 'tous' ||
                         (filterStatut === 'publie' && temoignage.statut === 'approuve') ||
                         (filterStatut === 'en_attente' && temoignage.statut === 'en_attente') ||
                         (filterStatut === 'rejete' && temoignage.statut === 'rejete');
    return matchesSearch && matchesStatut;
  });

  const handleApprouver = (id: string) => {
    const temoignage = temoignages.find(t => t.id === id);
    if (!temoignage) return;

    setTemoignages(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, statut: 'approuve' as const }
          : t
      )
    );

    logAction(
      'temoignage_approuve',
      `Témoignage de "${temoignage.auteur}" approuvé et publié sur la homepage`,
      'update',
      'temoignage',
      id,
      { statut: temoignage.statut },
      { statut: 'approuve' },
      { action: 'approuver', homepage: true },
      'medium'
    );
  };

  const handleRejeter = (id: string) => {
    const temoignage = temoignages.find(t => t.id === id);
    if (!temoignage) return;

    setTemoignages(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, statut: 'rejete' as const, motifRejet: rejectReason }
          : t
      )
    );

    logAction(
      'temoignage_rejete',
      `Témoignage de "${temoignage.auteur}" rejeté${rejectReason ? ` - Motif: ${rejectReason}` : ''}`,
      'update',
      'temoignage',
      id,
      { statut: temoignage.statut },
      { statut: 'rejete', motifRejet: rejectReason },
      { action: 'rejeter', motif: rejectReason },
      'medium'
    );

    setShowRejectModal(false);
    setRejectReason('');
  };

  const handleAddTemoignage = () => {
    const newId = (temoignages.length + 1).toString();
    const temoignage = {
      id: newId,
      auteur: newTemoignage.auteur,
      email: newTemoignage.email,
      contenu: newTemoignage.contenu,
      note: newTemoignage.note,
      statut: 'en_attente' as const,
      dateCreation: new Date().toISOString().split('T')[0]
    };

    setTemoignages(prev => [...prev, temoignage]);

    logAction(
      'temoignage_ajoute',
      `Nouveau témoignage ajouté par "${newTemoignage.auteur}"`,
      'create',
      'temoignage',
      newId,
      null,
      temoignage,
      { action: 'ajouter' },
      'medium'
    );

    setShowAddModal(false);
    setNewTemoignage({ auteur: '', email: '', contenu: '', note: 5 });
  };

  const handleEditTemoignage = () => {
    const oldTemoignage = temoignages.find(t => t.id === editTemoignage.id);
    if (!oldTemoignage) return;

    const updatedTemoignage = {
      ...oldTemoignage,
      auteur: editTemoignage.auteur,
      email: editTemoignage.email,
      contenu: editTemoignage.contenu,
      note: editTemoignage.note
    };

    setTemoignages(prev =>
      prev.map(t => t.id === editTemoignage.id ? updatedTemoignage : t)
    );

    logAction(
      'temoignage_modifie',
      `Témoignage de "${editTemoignage.auteur}" modifié`,
      'update',
      'temoignage',
      editTemoignage.id,
      oldTemoignage,
      updatedTemoignage,
      { action: 'modifier' },
      'medium'
    );

    setShowEditModal(false);
    setEditTemoignage({ id: '', auteur: '', email: '', contenu: '', note: 5 });
  };

  const handleDeleteTemoignage = () => {
    if (!selectedTemoignage) return;

    setTemoignages(prev => prev.filter(t => t.id !== selectedTemoignage.id));

    logAction(
      'temoignage_supprime',
      `Témoignage de "${selectedTemoignage.auteur}" supprimé`,
      'delete',
      'temoignage',
      selectedTemoignage.id,
      selectedTemoignage,
      null,
      { action: 'supprimer' },
      'high'
    );

    setShowDeleteModal(false);
    setSelectedTemoignage(null);
  };

  const openEditModal = (temoignage: any) => {
    setEditTemoignage({
      id: temoignage.id,
      auteur: temoignage.auteur,
      email: temoignage.email,
      contenu: temoignage.contenu,
      note: temoignage.note
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (temoignage: any) => {
    setSelectedTemoignage(temoignage);
    setShowDeleteModal(true);
  };

  const publishedCount = temoignages.filter((t: any) => t.statut === 'approuve').length;
  const pendingCount = temoignages.filter((t: any) => t.statut === 'en_attente').length;
  const rejectedCount = temoignages.filter((t: any) => t.statut === 'rejete').length;

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div>
        {/* Header - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Témoignages</h1>
          <p className="text-gray-600 text-lg">Gérez les témoignages affichés sur la homepage</p>
        </motion.div>

        {/* Stats Cards - Enhanced */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Total</p>
                  <p className="text-4xl font-bold text-gray-900">{temoignages.length}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Publiés</p>
                  <p className="text-4xl font-bold text-green-600">{publishedCount}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Eye className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">En attente</p>
                  <p className="text-4xl font-bold text-yellow-600">{pendingCount}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Star className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Rejetés</p>
                  <p className="text-4xl font-bold text-red-600">{rejectedCount}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <XCircle className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Filters - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="mb-8 border-0 shadow-xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Rechercher un témoignage..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-5 h-5" />}
                />
              </div>
              <select
                value={filterStatut}
                onChange={(e) => setFilterStatut(e.target.value)}
                className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent font-medium"
                aria-label="Filtrer par statut"
              >
                <option value="tous">Tous les statuts</option>
                <option value="publie">Publiés</option>
                <option value="en_attente">En attente</option>
                <option value="rejete">Rejetés</option>
              </select>
            </div>
          </Card>
        </motion.div>

        {/* Add Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <Button
            variant="primary"
            onClick={() => setShowAddModal(true)}
            className="shadow-lg hover:shadow-xl transition-all"
          >
            ➕ Ajouter un témoignage
          </Button>
        </motion.div>

        {/* Témoignages List - Enhanced */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          {filteredTemoignages.map((temoignage: any) => (
            <motion.div
              key={temoignage.id}
              variants={cardVariant}
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-bold text-xl text-gray-900 group-hover:text-red-600 transition-colors">{temoignage.auteur}</h3>
                      <Badge variant={
                        temoignage.statut === 'approuve' ? 'success' :
                        temoignage.statut === 'rejete' ? 'danger' : 'warning'
                      }>
                        {temoignage.statut === 'approuve' ? 'Publié' :
                         temoignage.statut === 'rejete' ? 'Rejeté' : 'En attente'}
                      </Badge>
                      {temoignage.statut === 'approuve' && (
                        <Badge variant="info" className="bg-blue-100 text-blue-800">
                          Visible sur homepage
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">{temoignage.contenu}</p>
                    {temoignage.motifRejet && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-800">
                          <strong>Motif du rejet:</strong> {temoignage.motifRejet}
                        </p>
                      </div>
                    )}
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <span className="flex items-center gap-1.5">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="font-semibold">{temoignage.note}/5</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        📅 {formatDateCourt(temoignage.date)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-4 border-t">
                  {temoignage.statut === 'en_attente' && (
                    <>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprouver(temoignage.id)}
                          className="shadow-sm"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approuver
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:bg-red-50 border-red-200 shadow-sm"
                          onClick={() => {
                            setSelectedTemoignage(temoignage);
                            setShowRejectModal(true);
                          }}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Rejeter
                        </Button>
                      </motion.div>
                    </>
                  )}
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-blue-600 hover:bg-blue-50 border-blue-200 shadow-sm"
                      onClick={() => openEditModal(temoignage)}
                    >
                      ✏️ Modifier
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:bg-red-50 border-red-200 shadow-sm"
                      onClick={() => openDeleteModal(temoignage)}
                    >
                      🗑️ Supprimer
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State - Enhanced */}
        {filteredTemoignages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="text-center py-16 border-0 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-600 text-lg">Aucun témoignage trouvé</p>
            </Card>
          </motion.div>
        )}

        {/* Modal de rejet */}
        <Modal
          isOpen={showRejectModal}
          onClose={() => {
            setShowRejectModal(false);
            setSelectedTemoignage(null);
            setRejectReason('');
          }}
          title="Motif du rejet"
        >
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Témoignage à rejeter:</p>
              <p className="text-gray-800 font-medium">{selectedTemoignage?.auteur}</p>
              <p className="text-gray-600 text-sm mt-1">{selectedTemoignage?.contenu}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Motif du rejet (optionnel)
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={4}
                placeholder="Expliquez pourquoi ce témoignage est rejeté..."
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedTemoignage(null);
                  setRejectReason('');
                }}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                onClick={() => handleRejeter(selectedTemoignage?.id || '')}
                className="bg-red-600 hover:bg-red-700"
              >
                Confirmer le rejet
              </Button>
            </div>
          </div>
        </Modal>

        {/* Modal d'ajout */}
        <Modal
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setNewTemoignage({ auteur: '', email: '', contenu: '', note: 5 });
          }}
          title="Ajouter un témoignage"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom complet *
              </label>
              <Input
                type="text"
                value={newTemoignage.auteur}
                onChange={(e) => setNewTemoignage(prev => ({ ...prev, auteur: e.target.value }))}
                placeholder="Entrez le nom complet"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <Input
                type="email"
                value={newTemoignage.email}
                onChange={(e) => setNewTemoignage(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Entrez l'adresse email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Témoignage *
              </label>
              <textarea
                value={newTemoignage.contenu}
                onChange={(e) => setNewTemoignage(prev => ({ ...prev, contenu: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={4}
                placeholder="Entrez le contenu du témoignage..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Note (sur 5)
              </label>
              <select
                value={newTemoignage.note}
                onChange={(e) => setNewTemoignage(prev => ({ ...prev, note: Number(e.target.value) }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                aria-label="Note sur 5"
              >
                <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                <option value={3}>⭐⭐⭐ (3/5)</option>
                <option value={2}>⭐⭐ (2/5)</option>
                <option value={1}>⭐ (1/5)</option>
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddModal(false);
                  setNewTemoignage({ auteur: '', email: '', contenu: '', note: 5 });
                }}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                onClick={handleAddTemoignage}
                disabled={!newTemoignage.auteur || !newTemoignage.email || !newTemoignage.contenu}
              >
                Ajouter
              </Button>
            </div>
          </div>
        </Modal>

        {/* Modal de modification */}
        <Modal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setEditTemoignage({ id: '', auteur: '', email: '', contenu: '', note: 5 });
          }}
          title="Modifier le témoignage"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom complet *
              </label>
              <Input
                type="text"
                value={editTemoignage.auteur}
                onChange={(e) => setEditTemoignage(prev => ({ ...prev, auteur: e.target.value }))}
                placeholder="Entrez le nom complet"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <Input
                type="email"
                value={editTemoignage.email}
                onChange={(e) => setEditTemoignage(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Entrez l'adresse email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Témoignage *
              </label>
              <textarea
                value={editTemoignage.contenu}
                onChange={(e) => setEditTemoignage(prev => ({ ...prev, contenu: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={4}
                placeholder="Entrez le contenu du témoignage..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Note (sur 5)
              </label>
              <select
                value={editTemoignage.note}
                onChange={(e) => setEditTemoignage(prev => ({ ...prev, note: Number(e.target.value) }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                aria-label="Note sur 5"
              >
                <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                <option value={3}>⭐⭐⭐ (3/5)</option>
                <option value={2}>⭐⭐ (2/5)</option>
                <option value={1}>⭐ (1/5)</option>
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowEditModal(false);
                  setEditTemoignage({ id: '', auteur: '', email: '', contenu: '', note: 5 });
                }}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                onClick={handleEditTemoignage}
                disabled={!editTemoignage.auteur || !editTemoignage.email || !editTemoignage.contenu}
              >
                Modifier
              </Button>
            </div>
          </div>
        </Modal>

        {/* Modal de suppression */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedTemoignage(null);
          }}
          title="Supprimer le témoignage"
        >
          <div className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-xl">⚠️</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-red-800">Attention</h3>
                  <p className="text-red-600">Cette action est irréversible</p>
                </div>
              </div>
              <p className="text-gray-700 mb-2">Êtes-vous sûr de vouloir supprimer ce témoignage ?</p>
              <div className="bg-white p-3 rounded border">
                <p className="font-medium text-gray-800">{selectedTemoignage?.auteur}</p>
                <p className="text-gray-600 text-sm mt-1">{selectedTemoignage?.contenu}</p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedTemoignage(null);
                }}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                onClick={handleDeleteTemoignage}
                className="bg-red-600 hover:bg-red-700"
              >
                Supprimer définitivement
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Temoignages;