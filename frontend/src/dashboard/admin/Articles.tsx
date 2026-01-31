import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Eye, Heart, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import { mockArticles, type Article } from '../../utils/mockData';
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

const Articles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState<string>('tous');

  // États pour le modal de suppression
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState<any>(null);

  const { logAction } = useLogging();

  // Fonctions pour gérer la suppression
  const handleDeleteClick = (article: Article) => {
    setArticleToDelete(article);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (articleToDelete) {
      // Logger la suppression
      logAction(
        'Suppression d\'article',
        `Article "${articleToDelete.titre}" supprimé`,
        'delete',
        'article',
        articleToDelete.id.toString(),
        articleToDelete,
        null,
        { section: 'articles', action: 'delete' },
        'high'
      );

      // Simulation de suppression (dans un vrai projet, appel API)
      console.log('Article supprimé:', articleToDelete.id);

      // Fermer le modal
      setShowDeleteModal(false);
      setArticleToDelete(null);

      // Afficher un message de succès
      alert('Article supprimé avec succès !');
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setArticleToDelete(null);
  };

  // Fonctions pour gérer l'approbation
  const handleApproveArticle = (article: Article) => {
    // Logger l'approbation
    logAction(
      'Approbation d\'article',
      `Article "${article.titre}" approuvé pour publication`,
      'update',
      'article',
      article.id.toString(),
      { approuve: false },
      { approuve: true },
      { section: 'articles', action: 'approve' },
      'medium'
    );

    // Simulation d'approbation (dans un vrai projet, appel API)
    console.log('Article approuvé:', article.id);

    // Afficher un message de succès
    alert('Article approuvé avec succès ! Il sera maintenant visible sur le site public.');
  };

  const handleRejectArticle = (article: Article) => {
    // Logger le rejet
    logAction(
      'Rejet d\'article',
      `Article "${article.titre}" rejeté`,
      'update',
      'article',
      article.id.toString(),
      { approuve: true },
      { approuve: false },
      { section: 'articles', action: 'reject' },
      'medium'
    );

    // Simulation de rejet (dans un vrai projet, appel API)
    console.log('Article rejeté:', article.id);

    // Afficher un message de succès
    alert('Article rejeté. Il ne sera plus visible sur le site public.');
  };

  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = article.titre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = filterStatut === 'tous' || article.statut === filterStatut;
    return matchesSearch && matchesStatut;
  });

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
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Les Articles</h1>
            <p className="text-gray-600 text-lg">Gérez les articles du blog</p>
          </div>
          <Link to="/dashboard/admin/articles/nouvel-article">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="primary" className="shadow-lg">
                <Plus className="w-5 h-5 mr-2" />
                Nouvel article
              </Button>
            </motion.div>
          </Link>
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
                  placeholder="Rechercher un article..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-5 h-5" />}
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={filterStatut}
                  onChange={(e) => setFilterStatut(e.target.value)}
                  className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent font-medium"
                  aria-label="Filtrer par statut"
                >
                  <option value="tous">Tous les statuts</option>
                  <option value="brouillon">Brouillon</option>
                  <option value="publie">Publié</option>
                  <option value="archive">Archivé</option>
                </select>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Articles List - Enhanced */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {filteredArticles.map((article: Article) => (
            <motion.div
              key={article.id}
              variants={cardVariant}
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <img
                    src={article.image}
                    alt={article.titre}
                    className="w-full md:w-40 h-40 object-cover rounded-2xl group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-red-600 transition-colors">{article.titre}</h3>
                        <p className="text-gray-600 line-clamp-2 leading-relaxed">{article.contenu}</p>
                      </div>
                      <Badge variant={
                        article.statut === 'publie' ? 'success' :
                        article.statut === 'brouillon' ? 'warning' : 'default'
                      }>
                        {article.statut}
                      </Badge>
                      <Badge variant={article.approuve ? 'success' : 'warning'} className="ml-2">
                        {article.approuve ? 'Approuvé' : 'En attente'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-6 text-sm mb-4">
                      <span className="flex items-center gap-2 text-gray-600">
                        <span className="font-semibold">📂</span>
                        {article.categorie}
                      </span>
                      <span className="flex items-center gap-1 text-gray-600">
                        <Eye className="w-4 h-4" />
                        {article.vues} vues
                      </span>
                      <span className="flex items-center gap-1 text-gray-600">
                        <Heart className="w-4 h-4" />
                        {article.likes || 0}
                      </span>
                      <span className="text-gray-500">📅 {formatDateCourt(article.datePublication)}</span>
                    </div>
                    <div className="flex gap-3">
                      {article.approuve ? (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-orange-600 hover:bg-orange-50 border-orange-200 shadow-sm"
                            onClick={() => handleRejectArticle(article)}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Rejeter
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-green-600 hover:bg-green-50 border-green-200 shadow-sm"
                            onClick={() => handleApproveArticle(article)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approuver
                          </Button>
                        </motion.div>
                      )}
                      <Link to={`/dashboard/admin/articles/modifier?id=${article.id}`}>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button variant="outline" size="sm" className="shadow-sm">
                            <Edit className="w-4 h-4 mr-2" />
                            Modifier
                          </Button>
                        </motion.div>
                      </Link>
                      <Link to={`/blog/${article.id}`}>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button variant="outline" size="sm" className="shadow-sm">
                            <Eye className="w-4 h-4 mr-2" />
                            Voir
                          </Button>
                        </motion.div>
                      </Link>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:bg-red-50 border-red-200 shadow-sm"
                          onClick={() => handleDeleteClick(article)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State - Enhanced */}
        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="text-center py-16 border-0 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Plus className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-600 text-lg mb-6">Aucun article trouvé</p>
              <Link to="/dashboard/admin/articles/nouvel-article">
                <Button variant="primary" className="shadow-lg">Créer le premier article</Button>
              </Link>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Modal de confirmation de suppression */}
      <Modal
        isOpen={showDeleteModal}
        onClose={handleCancelDelete}
        title="Confirmer la suppression"
      >
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-800">Attention : Action irréversible</h3>
              <p className="text-sm text-red-600">Cette action ne peut pas être annulée.</p>
            </div>
          </div>

          {articleToDelete && (
            <div className="space-y-3">
              <p className="text-gray-700">
                Êtes-vous sûr de vouloir supprimer l'article suivant ?
              </p>
              <div className="bg-gray-50 p-4 rounded-lg border">
                <h4 className="font-semibold text-gray-900 mb-2">{articleToDelete.titre}</h4>
                <p className="text-sm text-gray-600 line-clamp-2">{articleToDelete.contenu}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                  <span>📂 {articleToDelete.categorie}</span>
                  <span>👁️ {articleToDelete.vues} vues</span>
                  <span>❤️ {articleToDelete.likes || 0}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={handleCancelDelete}
              className="flex-1"
            >
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={handleConfirmDelete}
              className="flex-1 bg-red-600 hover:bg-red-700"
            >
              Supprimer définitivement
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default Articles;
