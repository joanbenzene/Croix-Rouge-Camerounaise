import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, MessageCircle, Heart, Facebook,
  Twitter, Linkedin, Mail, ChevronRight, ThumbsUp, Eye
} from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';

const BlogDetail: React.FC = () => {
  // const { id } = useParams<{ id: string }>();
  const [likes, setLikes] = useState(156);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  // Données de l'article (à remplacer par un appel API)
  const article = {
    id: 'don-de-sang-2025',
    titre: 'Campagne de don de sang: Un succès remarquable',
    categorie: 'Santé',
    datePublication: '12 Février 2025',
    auteur: 'Marie Dupont',
    avatar: 'MD',
    tempslecture: '5 min',
    vues: 1245,
    commentaires: 34,
    image: '/images/CRC6 1.png',
    contenu: {
      introduction: "La Croix-Rouge Camerounaise a organisé une grande campagne de collecte de sang qui a permis de collecter 350 poches de sang en seulement 3 jours. Cette mobilisation exceptionnelle témoigne de la solidarité et de l'engagement des Camerounais envers cette cause vitale.",
      chiffres: [
        { valeur: '350', label: 'Poches collectées' },
        { valeur: '3', label: 'Jours de campagne' },
        { valeur: '280', label: 'Nouveaux donneurs' }
      ],
      sections: [
        {
          titre: 'Une mobilisation exceptionnelle',
          paragraphes: [
            "Dès les premières heures, les centres de collecte ont enregistré une affluence record. Les donneurs, venus de tous horizons, ont répondu présent à l'appel lancé par la Croix-Rouge. Cette mobilisation exceptionnelle témoigne de la solidarité du peuple camerounais face aux besoins urgents en produits sanguins.",
            "Les équipes médicales ont travaillé sans relâche pour accueillir et prendre en charge tous les donneurs dans les meilleures conditions. Chaque poche de sang collectée peut sauver jusqu'à 3 vies, ce qui représente potentiellement plus de 1000 vies sauvées grâce à cette campagne."
          ]
        },
        {
          titre: 'Un besoin critique au Cameroun',
          paragraphes: [
            "Le Cameroun fait face à un besoin constant en produits sanguins. Selon les données de l'Organisation mondiale de la Santé (OMS), le pays a besoin de 200 000 poches de sang par an pour répondre aux besoins de sa population.",
            "Les besoins sont critiques notamment pour :",
            "• Les femmes enceintes lors de l'accouchement (40% des besoins)",
            "• Les victimes d'accidents de la route (30% des besoins)",
            "• Les patients atteints de maladies chroniques comme la drépanocytose (20% des besoins)",
            "• Les cas d'urgences médicales et chirurgicales (10% des besoins)"
          ]
        }
      ],
      citation: {
        texte: "Chaque geste de don peut sauver jusqu'à 3 vies. Notre mobilisation collective fait une différence réelle dans notre communauté.",
        auteur: "Dr. Jean Kamga, Directeur médical CRC"
      },
      temoignages: [
        {
          nom: "Alain Kouaté, 35 ans - Donateur",
          avatar: "AK",
          couleur: "bg-red-500",
          texte: "C'est la troisième fois que je donne mon sang cette année. Savoir que mon geste peut sauver des vies me remplit de fierté. C'est un acte simple mais tellement important."
        },
        {
          nom: "Carine Messon, 28 ans - Infirmière",
          avatar: "CM",
          couleur: "bg-green-500",
          texte: "En tant que professionnelle de santé, je vois quotidiennement l'importance du don de sang. Chaque poche compte et peut faire la différence entre la vie et la mort."
        }
      ],
      prochainesCollectes: [
        {
          date: '24-27 Janvier 2025',
          lieu: 'Douala',
          adresse: 'Centre CRC de Douala'
        },
        {
          date: '2-3 Février 2025',
          lieu: 'Yaoundé',
          adresse: 'Siège national CRC'
        }
      ]
    },
    articlesLies: [
      {
        id: '1',
        titre: 'Nouvelle campagne contre la malnutrition à Maroua',
        categorie: 'Santé',
        image: '/images/CRC19 1.png',
        badge: 'Santé',
        badgeColor: 'bg-green-500'
      },
      {
        id: '2',
        titre: 'Au grand complet: formation complétée avec succès',
        categorie: 'Formation',
        image: '/images/CRC13 1.png',
        badge: 'Formation',
        badgeColor: 'bg-blue-500'
      },
      {
        id: '3',
        titre: 'Aide humanitaire: Distribution de kits scolaires',
        categorie: 'Solidarité',
        image: '/images/CRC20 1.png',
        badge: 'Solidarité',
        badgeColor: 'bg-orange-500'
      }
    ]
  };

  const commentaires = [
    {
      id: 1,
      auteur: 'Pierre Essomba',
      avatar: 'PE',
      date: '13 Février',
      texte: 'Bravo à toute l\'équipe ! J\'ai participé à cette campagne et l\'organisation était impeccable. Merci pour ce que vous faites ❤️',
      reponses: 1
    },
    {
      id: 2,
      auteur: 'Emme Bourdeau',
      avatar: 'EB',
      date: '13 Février',
      texte: 'Excellente initiative ! J\'encourage tout le monde à donner son sang. C\'est un geste simple qui sauve des vies.',
      reponses: 0
    },
    {
      id: 3,
      auteur: 'Marie Christine',
      avatar: 'MC',
      date: '13 Février',
      texte: 'Félicitations pour cette belle réussite! Quand aura lieu la prochaine collecte? Je souhaite participer.',
      reponses: 2
    },
    {
      id: 4,
      auteur: 'Charles Tchana',
      avatar: 'CT',
      date: '14 Février',
      texte: 'Bravo pour ces résultats impressionnants ! La solidarité camerounaise est admirable. Continuez ce beau travail 👏',
      reponses: 0
    }
  ];

  return (
    <PublicLayout>
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-red-600 transition-colors">Accueil</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/blog" className="hover:text-red-600 transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">{article.categorie}</span>
          </div>

          {/* Catégories */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
              {article.categorie}
            </span>
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
              Campagne
            </span>
          </div>

          {/* Titre */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{article.titre}</h1>

          {/* Meta informations */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                {article.avatar}
              </div>
              <div>
                <div className="text-gray-900 font-medium">Écrit par <span className="text-red-600">{article.auteur}</span></div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Publié le {article.datePublication}
                  </span>
                  <span>{article.tempslecture} de lecture</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 transition-colors ${
                isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-600' : ''}`} />
              <span className="font-medium">{likes}</span>
            </button>
            <div className="flex items-center gap-2 text-gray-600">
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">{article.commentaires} commentaires</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Eye className="w-5 h-5" />
              <span className="font-medium">{article.vues} vues</span>
            </div>
          </div>
        </div>
      </div>

      {/* Image principale */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-12"
      >
        <img
          src={article.image}
          alt={article.titre}
          className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-2xl"
        />
      </motion.div>

      {/* Contenu */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose prose-lg max-w-none">
          {/* Introduction */}
          <p className="text-xl text-gray-700 leading-relaxed mb-8 font-medium">
            {article.contenu.introduction}
          </p>

          {/* Chiffres clés */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-red-50 border-l-4 border-red-600 rounded-r-xl p-8 my-12"
          >
            <h3 className="text-2xl font-bold text-red-900 mb-6">📊 Chiffres clés de la campagne</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {article.contenu.chiffres.map((chiffre, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold text-red-600 mb-2">{chiffre.valeur}</div>
                  <div className="text-gray-700 font-medium">{chiffre.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Sections */}
          {article.contenu.sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{section.titre}</h2>
              {section.paragraphes.map((paragraphe, pIndex) => (
                <p key={pIndex} className="text-gray-700 leading-relaxed mb-4">
                  {paragraphe}
                </p>
              ))}
            </motion.div>
          ))}

          {/* Citation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border-l-4 border-red-600 pl-6 py-4 my-12 bg-gray-50 rounded-r-xl"
          >
            <p className="text-2xl text-gray-800 font-medium italic mb-3">
              "{article.contenu.citation.texte}"
            </p>
            <p className="text-gray-600 font-medium">— {article.contenu.citation.auteur}</p>
          </motion.div>

          {/* Image d'illustration */}
          <img
            src="/images/equipecroixrouge.png"
            alt="Équipe Croix-Rouge"
            className="w-full rounded-xl shadow-lg my-12"
          />

          {/* Témoignages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="my-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">💬 Témoignages des donneurs</h2>
            <div className="space-y-6">
              {article.contenu.temoignages.map((temoignage, index) => (
                <div key={index} className={`${temoignage.couleur} bg-opacity-10 border border-current rounded-xl p-6`}>
                  <div className="flex items-start gap-4">
                    <div className={`${temoignage.couleur} text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0`}>
                      {temoignage.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{temoignage.nom}</h4>
                      <p className="text-gray-700">{temoignage.texte}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Prochaines collectes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 my-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">📍 Prochaines collectes</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {article.contenu.prochainesCollectes.map((collecte, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border-2 border-red-200">
                  <div className="text-red-600 font-bold text-lg mb-2">📅 {collecte.date}</div>
                  <div className="text-gray-900 font-semibold mb-1">{collecte.lieu}</div>
                  <div className="text-gray-600 text-sm">{collecte.adresse}</div>
                </div>
              ))}
            </div>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg">
              Devenir donneur de sang
            </button>
            <p className="text-center text-sm text-gray-600 mt-4">
              ℹ️ <span className="font-medium">Prochaine maintenance</span> • Contactez-nous
            </p>
          </motion.div>
        </article>

        {/* Partage */}
        <div className="flex items-center justify-between py-8 border-y border-gray-200 my-12">
          <span className="text-gray-700 font-medium">Partager cet article:</span>
          <div className="flex gap-3">
            <button aria-label="Partager sur Facebook" className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-colors">
              <Facebook className="w-5 h-5" />
            </button>
            <button aria-label="Partager sur Twitter" className="bg-sky-500 hover:bg-sky-600 text-white p-3 rounded-full transition-colors">
              <Twitter className="w-5 h-5" />
            </button>
            <button aria-label="Partager sur LinkedIn" className="bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-full transition-colors">
              <Linkedin className="w-5 h-5" />
            </button>
            <button aria-label="Partager par Email" className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-full transition-colors">
              <Mail className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* À propos de l'auteur */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 mb-12">
          <div className="flex items-start gap-6">
            <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-2xl flex-shrink-0">
              {article.avatar}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">À propos de l'auteur</h3>
              <p className="text-gray-700 mb-4">
                <strong>{article.auteur}</strong> est responsable communication à la Croix-Rouge Camerounaise depuis 2020. 
                Passionnée par l'action humanitaire, elle couvre les campagnes et initiatives de l'organisation 
                pour sensibiliser le public aux causes humanitaires.
              </p>
              <button className="text-red-600 hover:text-red-700 font-medium flex items-center gap-2">
                Voir tous les articles
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Commentaires */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">💬 Commentaires ({commentaires.length})</h2>
          <p className="text-gray-600 mb-8">Partagez votre avis sur cet article</p>

          {/* Formulaire de commentaire */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6 mb-8">
            <textarea
              placeholder="Ajouter un commentaire..."
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
              rows={4}
            />
            <div className="flex justify-end mt-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Publier
              </button>
            </div>
          </div>

          {/* Liste des commentaires */}
          <div className="space-y-6">
            {commentaires.map((commentaire) => (
              <motion.div
                key={commentaire.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl border border-gray-200 p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-gray-400 to-gray-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
                    {commentaire.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-gray-900">{commentaire.auteur}</h4>
                        <p className="text-sm text-gray-500">{commentaire.date}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">{commentaire.texte}</p>
                    <div className="flex items-center gap-6 text-sm">
                      <button className="text-gray-600 hover:text-red-600 flex items-center gap-2 transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        J'aime
                      </button>
                      {commentaire.reponses > 0 && (
                        <button className="text-gray-600 hover:text-red-600 transition-colors">
                          {commentaire.reponses} {commentaire.reponses === 1 ? 'réponse' : 'réponses'}
                        </button>
                      )}
                      <button className="text-red-600 hover:text-red-700 font-medium">
                        Répondre
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-3 rounded-lg font-medium transition-colors">
              Charger plus de commentaires
            </button>
          </div>
        </div>

        {/* Articles similaires */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Articles similaires</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {article.articlesLies.map((articleLie) => (
              <motion.div
                key={articleLie.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer border border-gray-200"
              >
                <div className="relative">
                  <img
                    src={articleLie.image}
                    alt={articleLie.titre}
                    className="w-full h-48 object-cover"
                  />
                  <span className={`absolute top-4 left-4 ${articleLie.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                    {articleLie.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{articleLie.titre}</h3>
                  <Link
                    to={`/blog/${articleLie.id}`}
                    className="text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-2 mt-4"
                  >
                    Lire l'article
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ScrollToTop />
      <Chatbot />
    </PublicLayout>
  );
};

export default BlogDetail;
