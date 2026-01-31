import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PublicLayout from '../components/PublicLayout';
import Card from '../components/Card';
import { Search, Plus, Calendar, Eye, Clock, ChevronRight } from 'lucide-react';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';
import { mockArticles } from '../utils/mockData';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('tous');

  return (
    <PublicLayout>
      {/* Header Rouge - Animé */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative bg-gradient-to-br from-red-600 via-red-500 to-red-700 text-white py-28 overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
        </div>
        
        <motion.div
          className="absolute top-20 left-10 w-24 h-24 bg-white/10 rounded-full blur-2xl"
          animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div variants={fadeInUp} className="text-center">
            <motion.div
              variants={scaleIn}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8"
            >
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-semibold">Actualités & Blog</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">Blog et <span className="text-yellow-300">Actualités</span></h1>
            <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto text-white/90">Suivez nos interventions, témoignages et archives humanitaires</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Catégories Pills - Sticky moderne */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-6 bg-white/95 backdrop-blur-lg sticky top-0 z-40 shadow-lg border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 sm:gap-3 items-center">
            <span className="font-bold text-gray-800 flex items-center gap-2 text-sm sm:text-base">
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              Catégories:
            </span>
            {['Tous', 'Urgences', 'Santé', 'Formation', 'Événements'].map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat.toLowerCase())}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold transition-all duration-300 text-sm sm:text-base ${
                  activeCategory === cat.toLowerCase()
                    ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-500/30'
                    : 'bg-red-50 text-red-600 hover:bg-red-100 hover:shadow-md'
                }`}
              >
                {cat}
              </motion.button>
            ))}
            <div className="ml-auto flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
              <div className="relative flex-1 sm:flex-initial">
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  className="px-4 py-2.5 pl-10 border border-gray-200 rounded-full focus:ring-2 focus:ring-red-500 focus:border-transparent w-64 transition-all"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
              <motion.button 
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 text-white p-2.5 rounded-full hover:bg-red-700 shadow-lg hover:shadow-xl transition-all" 
                aria-label="Créer un nouvel article"
              >
                <Plus className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Article À la Une - Design moderne */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-gradient-to-b from-red-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={fadeInUp} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              À la Une
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-4">À ne pas manquer</h2>
          </motion.div>
          
          <motion.div variants={scaleIn}>
            <Card className="bg-white border-0 overflow-hidden hover:shadow-2xl transition-all duration-500 group">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="relative overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    src="/images/CRC1 1.png"
                    alt="Article à la une"
                    className="w-full h-full object-cover min-h-[400px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <span className="inline-block px-4 py-2 bg-red-500 text-white rounded-full text-sm font-bold shadow-xl">
                      URGENCE
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 group-hover:text-red-600 transition-colors">
                      Intervention d'Urgence Suite aux Inondations dans le Nord
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                      Suite aux pluies diluviennes et à la crue de la rivière dans la région du Nord, nos équipes ont été déployées sur le terrain. Plus de 500 familles ont été assistées et plus de 2000 personnes ont été secourues. Des kits alimentaires et des abris d'urgence ont été distribués...
                    </p>
                    <div className="flex items-center gap-6 text-sm text-gray-500 mb-8">
                      <span className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-sm">👤</span>
                        </div>
                        Jean Mbarga
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        12 Janvier 2026
                      </span>
                      <span className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        1,234 vues
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        5 min
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Link to="/blog/article-1" className="flex-1">
                      <motion.button
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center justify-center gap-2 group"
                      >
                        Lire l'article complet
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </Link>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-red-100 text-red-600 px-6 py-4 rounded-xl font-semibold hover:bg-red-200 transition-all"
                    >
                      Partager
                    </motion.button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Articles Récents - Grille moderne */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={fadeInUp} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Articles <span className="text-red-600">Récents</span></h2>
            <p className="text-gray-600 mt-2">Découvrez nos dernières actualités et témoignages</p>
          </motion.div>
          
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" variants={staggerContainer}>
            {mockArticles.filter(article => article.statut === 'publie' && article.approuve === true).map((article) => (
              <motion.div key={article.id} variants={scaleIn} whileHover={{ y: -8 }}>
                <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group h-full">
                  <div className="relative overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={article.image}
                      alt={article.titre}
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/70 transition-all"></div>
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-4 py-1.5 bg-red-500 text-white rounded-full text-xs font-bold shadow-lg">
                        {article.categorie}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 text-white text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(article.datePublication).toLocaleDateString('fr-FR')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {article.vues} vues
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-3 text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors">{article.titre}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{article.resume}</p>
                    <Link to={`/blog/${article.slug}`}>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 group"
                      >
                        Lire plus
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Pagination moderne */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-2 mt-16"
          >
            {[1, 2, 3, 4].map((page) => (
              <motion.button
                key={page}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-xl font-semibold transition-all ${
                  page === 1
                    ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-red-600 hover:text-red-600'
                }`}
              >
                {page}
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-red-600 hover:text-red-600 transition-all"
            >
              →
            </motion.button>
          </motion.div>

          {/* Boutons CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-4 mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-red-600 to-red-500 text-white px-10 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center gap-2"
            >
              Voir plus d'articles
              <ChevronRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-100 text-red-600 px-10 py-4 rounded-xl font-semibold hover:bg-red-200 transition-all"
            >
              Accéder aux archives
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Témoignages et Histoires */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Témoignages et Histoires</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white p-8">
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
                "La CRC m'a sauvé la vie"
              </p>
              <p className="text-gray-600 mb-4">
                Lors des inondations de 2024, j'ai perdu ma maison. Les bénévoles de la Croix-Rouge ont été les premiers à intervenir. Ils nous ont fourni nourriture, eau et un abri temporaire. Aujourd'hui, je suis bénévole à mon tour.
              </p>
              <p className="font-semibold text-red-600">— Marie, Bénévole</p>
              <div className="text-yellow-500 mt-2">⭐⭐⭐⭐⭐</div>
            </Card>

            <Card className="bg-white p-8">
              <p className="text-gray-700 italic text-lg mb-6 leading-relaxed">
                "Une formation qui change des vies"
              </p>
              <p className="text-gray-600 mb-4">
                Grâce à la formation PSC1, j'ai pu sauver mon voisin lors d'un arrêt cardiaque. Les gestes appris lors de la formation m'ont permis de rester calme et d'agir efficacement. Je ne peux qu'encourager tout le monde à suivre cette formation.
              </p>
              <p className="font-semibold text-red-600">— Amidou, Donath</p>
              <div className="text-yellow-500 mt-2">⭐⭐⭐⭐⭐</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Sidebar - Archives et Catégories */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-6">📚 Archives</h2>
              <Card className="bg-white">
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-semibold">2025</span>
                    <button className="text-red-600">↓</button>
                  </div>
                  <ul className="pl-4 space-y-2 text-gray-600">
                    <li>• Décembre (14 articles)</li>
                    <li>• Novembre (12 articles)</li>
                    <li>• Octobre (18 articles)</li>
                  </ul>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-semibold">2024</span>
                    <button className="text-red-600">↓</button>
                  </div>
                  <ul className="pl-4 space-y-2 text-gray-600">
                    <li>• Mars (11 articles)</li>
                    <li>• Février (09 articles)</li>
                    <li>• Janvier (15 articles)</li>
                  </ul>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-semibold">2023</span>
                    <button className="text-red-600">↓</button>
                  </div>
                </div>
                <button className="w-full bg-red-600 text-white py-3 rounded-full font-semibold hover:bg-red-700 mt-6">
                  Voir toutes les archives
                </button>
              </Card>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">📂 Catégories Populaires</h2>
              <Card className="bg-white">
                <ul className="space-y-3">
                  {[
                    { name: "Urgences", count: 48, color: "red" },
                    { name: "Santé", count: 36, color: "green" },
                    { name: "Formations", count: 31, color: "blue" },
                    { name: "Éducation", count: 24, color: "purple" },
                    { name: "Eau & Hygiène", count: 19, color: "cyan" },
                    { name: "DIH (Droit)", count: 15, color: "orange" },
                    { name: "Climat", count: 11, color: "teal" }
                  ].map((cat) => (
                    <li key={cat.name} className="flex items-center justify-between py-2 border-b last:border-0">
                      <span className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full bg-${cat.color}-500`}></span>
                        {cat.name}
                      </span>
                      <span className="text-gray-500">({cat.count})</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Partenaires */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 text-center mb-12">Nos Partenaires</h2>
          <div className="flex justify-center gap-8 flex-wrap">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-24 h-24 rounded-full bg-white shadow-lg border-4 border-red-500 flex items-center justify-center">
                <img src="/images/logo.png" alt="Croix-Rouge" className="h-20 w-20 object-contain grayscale hover:grayscale-0 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ScrollToTop />
      <Chatbot />
    </PublicLayout>
  );
};

export default Blog;

