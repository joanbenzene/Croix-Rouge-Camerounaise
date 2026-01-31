import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Eye, Upload, ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUserData } from '../../hooks/useUserData';
import { mockArticles } from '../../utils/mockData';

const ModifierArticle = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { fullName, avatar } = useUserData('admin');
  const articleId = searchParams.get('id');

  const [formData, setFormData] = useState({
    titre: '',
    categorie: 'actualites',
    contenu: '',
    tags: '',
    imageUrl: ''
  });

  const [loading, setLoading] = useState(true);

  // Charger les données de l'article
  useEffect(() => {
    if (articleId) {
      const article = mockArticles.find((a: any) => a.id === parseInt(articleId));
      if (article) {
        setFormData({
          titre: article.titre,
          categorie: article.categorie,
          contenu: article.contenu,
          tags: article.tags ? article.tags.join(', ') : '',
          imageUrl: article.image
        });
      }
    }
    setLoading(false);
  }, [articleId]);

  const handleSubmit = (e: React.FormEvent, statut: 'brouillon' | 'publie') => {
    e.preventDefault();
    console.log('Article modifié:', { ...formData, statut, id: articleId });
    navigate('/dashboard/admin/articles');
  };

  if (loading) {
    return (
      <DashboardLayout role="admin" userName={fullName} userAvatar={avatar}>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin" userName={fullName} userAvatar={avatar}>
      <div>
        {/* Header - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <motion.button
            onClick={() => navigate('/dashboard/admin/articles')}
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-4 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour aux articles
          </motion.button>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Modifier l'article</h1>
          <p className="text-gray-600 text-lg">Modifiez les informations de votre article</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
                Contenu de l'article
              </h2>
              <div className="space-y-5">
                <Input
                  label="Titre de l'article"
                  type="text"
                  value={formData.titre}
                  onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                  placeholder="Entrez le titre de votre article"
                  required
                />

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Catégorie
                  </label>
                  <select
                    value={formData.categorie}
                    onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent font-medium"
                    aria-label="Sélectionner la catégorie"
                  >
                    <option value="actualites">Actualités</option>
                    <option value="evenements">Événements</option>
                    <option value="urgences">Urgences</option>
                    <option value="temoignages">Témoignages</option>
                  </select>
                </div>

                <Textarea
                  label="Contenu"
                  value={formData.contenu}
                  onChange={(e) => setFormData({ ...formData, contenu: e.target.value })}
                  placeholder="Rédigez votre article ici..."
                  rows={12}
                  required
                />

                <Input
                  label="Tags (séparés par des virgules)"
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="santé, urgence, formation..."
                />
              </div>
            </Card>
          </div>

          {/* Sidebar - Enhanced */}
          <div className="space-y-6">
            <Card className="border-0 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
                Image à la une
              </h2>
              <div className="space-y-4">
                {formData.imageUrl ? (
                  <div>
                    <img
                      src={formData.imageUrl}
                      alt="Aperçu"
                      className="w-full h-48 object-cover rounded-2xl mb-3 shadow-lg"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      onClick={() => setFormData({ ...formData, imageUrl: '' })}
                    >
                      Changer l'image
                    </Button>
                  </div>
                ) : (
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="border-2 border-dashed border-gray-300 hover:border-red-400 rounded-2xl p-8 text-center transition-all cursor-pointer bg-gradient-to-br from-gray-50 to-white"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Upload className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 mb-2">
                      Glissez une image ou cliquez pour télécharger
                    </p>
                    <p className="text-xs text-gray-500 mb-3">PNG, JPG jusqu'à 5MB</p>
                    <Button variant="outline" size="sm" className="shadow-sm">
                      Choisir une image
                    </Button>
                  </motion.div>
                )}
              </div>
            </Card>

            <Card className="border-0 shadow-xl bg-gradient-to-br from-red-50 to-white">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <div className="w-2 h-6 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
                Actions
              </h2>
              <div className="space-y-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={(e) => handleSubmit(e as any, 'publie')}
                    className="shadow-lg"
                  >
                    <Eye className="w-5 h-5 mr-2" />
                    Publier les modifications
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={(e) => handleSubmit(e as any, 'brouillon')}
                    className="shadow-sm"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    Enregistrer comme brouillon
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => navigate('/dashboard/admin/articles')}
                    className="shadow-sm"
                  >
                    Annuler
                  </Button>
                </motion.div>
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-bold mb-4">Conseils</h2>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>✓ Utilisez un titre accrocheur</li>
                <li>✓ Ajoutez une image de qualité</li>
                <li>✓ Structurez votre contenu</li>
                <li>✓ Relisez avant de publier</li>
              </ul>
            </Card>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ModifierArticle;