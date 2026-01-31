import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Heart, Share2, Tag, Clock } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import Card from '../components/Card';
import Button from '../components/Button';
import { mockArticles } from '../utils/mockData';
import { formatDate } from '../utils/helpers';
import { type Article } from '../utils/mockData';

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const article = mockArticles.find((a: Article) => a.id === id && a.approuve === true);

  if (!article) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Article non trouvé ou non approuvé</h2>
          <Button onClick={() => navigate('/blog')}>Retour au blog</Button>
        </div>
      </PublicLayout>
    );
  }

  const relatedArticles = mockArticles.filter((a: Article) => a.id !== id && a.categorie === article.categorie && a.approuve === true).slice(0, 3);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-12">
        <div className="container mx-auto px-4">
          <Button
            variant="outline"
            className="mb-6 border-white text-white hover:bg-white hover:text-red-600"
            onClick={() => navigate('/blog')}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour au blog
          </Button>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-4">
              {article.categorie}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{article.titre}</h1>
            <div className="flex flex-wrap gap-4 sm:gap-6 text-sm text-red-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{formatDate(article.datePublication)}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{article.auteur.prenom} {article.auteur.nom}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>5 min de lecture</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {/* Featured Image */}
                  <div className="aspect-video bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center text-white text-6xl mb-8">
                    📰
                  </div>

                  {/* Article Summary */}
                  <Card className="mb-8">
                    <p className="text-xl text-gray-700 leading-relaxed italic">
                      {article.resume}
                    </p>
                  </Card>

                  {/* Article Body */}
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      {article.contenu}
                    </p>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                      L'importance de cette initiative
                    </h2>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      Cette action s'inscrit dans notre mission de prévenir et d'alléger les souffrances humaines. 
                      Grâce à la mobilisation de nos équipes et de nos volontaires, nous continuons à faire une 
                      différence tangible dans la vie de milliers de personnes à travers le Cameroun.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                      Comment vous pouvez contribuer
                    </h2>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      Votre soutien est essentiel pour nous permettre de continuer ces actions vitales. 
                      Que ce soit par un don, en devenant volontaire, ou simplement en partageant notre message, 
                      chaque geste compte et contribue à sauver des vies.
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-8 pt-6 border-t">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-5 h-5 text-gray-500" />
                      <span className="font-semibold text-gray-700">Tags:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {article.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 hover:bg-red-100 hover:text-red-600 text-gray-700 rounded-full text-sm cursor-pointer transition-colors"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Author */}
                  <Card className="mt-8">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xl flex-shrink-0">
                        {article.auteur.prenom?.charAt(0) || ''}{article.auteur.nom.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {article.auteur.prenom} {article.auteur.nom}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {article.auteur.role === 'editeur' ? 'Éditeur' : article.auteur.role}
                        </p>
                        <p className="text-gray-600 text-sm">
                          Membre actif de la Croix Rouge Camerounaise, passionné par le partage d'informations et la sensibilisation aux actions humanitaires.
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Actions */}
                  <Card>
                    <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" fullWidth>
                        <Heart className="w-4 h-4 mr-2" />
                        J'aime ({article.likes})
                      </Button>
                      <Button variant="outline" size="sm" fullWidth>
                        <Share2 className="w-4 h-4 mr-2" />
                        Partager
                      </Button>
                    </div>
                  </Card>

                  {/* Stats */}
                  <Card>
                    <h3 className="font-semibold text-gray-900 mb-4">Statistiques</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Vues</span>
                        <span className="font-semibold">{article.vues}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">J'aime</span>
                        <span className="font-semibold">{article.likes}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Partages</span>
                        <span className="font-semibold">23</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Articles Similaires</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedArticles.map((relatedArticle: Article) => (
                    <Link key={relatedArticle.id} to={`/blog/${relatedArticle.id}`}>
                      <Card hover padding={false} className="h-full overflow-hidden">
                        <div className="aspect-video bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white text-4xl">
                          📰
                        </div>
                        <div className="p-4">
                          <span className="text-sm text-red-600 font-medium">{relatedArticle.categorie}</span>
                          <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-2 line-clamp-2">
                            {relatedArticle.titre}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {relatedArticle.resume}
                          </p>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default ArticleDetail;

