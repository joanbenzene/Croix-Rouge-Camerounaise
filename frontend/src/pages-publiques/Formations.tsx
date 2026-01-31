import { useState } from 'react';
import { motion } from 'framer-motion';
import PublicLayout from '../components/PublicLayout';
import Card from '../components/Card';
import { Search, Award, Clock, MapPin, TrendingUp, GraduationCap } from 'lucide-react';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';
import { mockFormations } from '../utils/mockData';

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

const Formations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('tous');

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
              <Award className="w-5 h-5" />
              <span className="text-sm font-semibold">Formations Professionnelles</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-yellow-300">Formations</span> & Certifications
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
              Développez vos compétences en secourisme et action humanitaire
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Bar */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-red-500">
              <p className="text-3xl sm:text-5xl font-bold text-red-600 mb-2">45+</p>
              <p className="text-gray-700 font-semibold text-sm sm:text-base">Formations offertes</p>
            </Card>
            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-red-500">
              <p className="text-3xl sm:text-5xl font-bold text-red-600 mb-2">2 850</p>
              <p className="text-gray-700 font-semibold text-sm sm:text-base">Participants formés</p>
            </Card>
            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-red-500">
              <p className="text-3xl sm:text-5xl font-bold text-red-600 mb-2">98%</p>
              <p className="text-gray-700 font-semibold text-sm sm:text-base">Taux de satisfaction</p>
            </Card>
            <Card className="text-center bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-red-500">
              <p className="text-3xl sm:text-5xl font-bold text-red-600 mb-2">18</p>
              <p className="text-gray-700 font-semibold text-sm sm:text-base">Centres de formation</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Recherche et Filtres */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher une formation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
            <select className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500" aria-label="Filtrer par catégorie">
              <option>Tous ▼</option>
              <option>Premiers Secours</option>
              <option>Gestion Catastrophes</option>
            </select>
            <select className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500" aria-label="Filtrer par localisation">
              <option>Tous ▼</option>
              <option>Yaoundé</option>
              <option>Douala</option>
            </select>
            <select className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500" aria-label="Filtrer par prix">
              <option>Tous ▼</option>
              <option>Gratuit</option>
              <option>Payant</option>
            </select>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 flex-wrap">
            {['Tous', 'Premiers Secours', 'Gestion Urgences', 'Secourisme Scolaire', 'Action Communautaire', 'Sensibilisation'].map((tab) => (
              <button
                key={tab}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  activeTab === tab.toLowerCase()
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-700 border hover:border-red-600'
                }`}
                onClick={() => setActiveTab(tab.toLowerCase())}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Formations - Design moderne */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={fadeInUp} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold">Nos <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">Formations</span></h2>
            </div>
            <p className="text-gray-600 text-lg">Formations professionnelles certifiées pour devenir secouriste</p>
          </motion.div>

          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" variants={staggerContainer}>
            {mockFormations.map((formation) => (
              <motion.div key={formation.id} variants={scaleIn} whileHover={{ y: -8 }}>
                <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-red-500 to-orange-500 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-all"></div>
                  
                  <div className="relative">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-full text-sm font-bold shadow-lg">
                        {formation.prix.toLocaleString()} FCFA
                      </span>
                      <span className="flex items-center gap-1 text-gray-600 text-sm">
                        <Clock className="w-4 h-4" />
                        {formation.duree}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold mb-4">
                      <Award className="w-3 h-3" />
                      Certification
                    </span>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">{formation.titre}</h3>
                    <p className="text-gray-600 mb-6">
                      {formation.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        Yaoundé
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {formation.niveau}
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all group-hover:from-red-700 group-hover:to-red-600"
                    >
                      S'inscrire - {formation.prix.toLocaleString()} FCFA
                    </motion.button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Autres Formations Disponibles */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">🎓</span>
            <h2 className="text-3xl font-bold">Autres Formations Disponibles</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Droit Humanitaire", icon: "⚖️", duration: "2 jours", color: "green" },
              { title: "Prévention Incendie", icon: "🔥", duration: "1 jour", color: "orange" },
              { title: "Sensibilisation Don de Sang", icon: "💉", duration: "1/2 jour", color: "red" }
            ].map((formation, index) => (
              <Card key={index} className="border hover:shadow-lg transition-shadow text-center">
                <div className="text-6xl mb-4">{formation.icon}</div>
                <h3 className="text-xl font-bold mb-2">{formation.title}</h3>
                <p className="text-gray-600 mb-4">
                  Sensibilisation et formation aux bonnes pratiques.
                </p>
                <div className="text-sm text-gray-600 mb-4">
                  ⏱️ {formation.duration}
                </div>
                <button className={`w-full bg-${formation.color}-600 text-white py-3 rounded-lg font-semibold hover:bg-${formation.color}-700`}>
                  S'informer gratuitement
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ce que disent nos participants */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Ce que disent nos participants</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Jean Manga", role: "PSC1", text: "Excellente formation avec instructeurs très professionnels. J'ai appris..." },
              { name: "Marie Dupont", role: "Formatrice", text: "Formation complète, pratique et professionnelle. Certifiée...", stars: 5 },
              { name: "Pierre Mbida", role: "Secouriste", text: "Une expérience inoubliable! Ces formations sont reconnues..." }
            ].map((temoignage, index) => (
              <Card key={index} className="bg-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    {temoignage.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold">{temoignage.name}</p>
                    <p className="text-sm text-gray-600">{temoignage.role}</p>
                  </div>
                </div>
                <div className="text-yellow-500 mb-2">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 italic">"{temoignage.text}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Questions Fréquentes */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 mb-8">❓ Questions Fréquentes</h2>
          <div className="space-y-4">
            <Card className="bg-white">
              <h3 className="font-bold text-lg mb-2">Comment s'inscrire à une formation ?</h3>
              <p className="text-gray-600">
                Cliquez sur le bouton "S'inscrire" de la formation, remplissez le formulaire et choisissez votre mode de paiement...
              </p>
            </Card>
            <Card className="bg-white">
              <h3 className="font-bold text-lg mb-2">Les formations gratuites délivrent-elles un certificat ?</h3>
              <p className="text-gray-600">
                Oui, toutes les formations, qu'elles soient gratuites ou payantes, délivrent une attestation officielle...
              </p>
            </Card>
            <Card className="bg-white">
              <h3 className="font-bold text-lg mb-2">Puis-je annuler mon inscription ?</h3>
              <p className="text-gray-600">
                Vous pouvez annuler jusqu'à 7 jours avant la formation et obtenir un remboursement complet...
              </p>
            </Card>
          </div>
          <div className="text-center mt-8">
            <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700">
              Voir toutes les questions
            </button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Devenez Acteur du Secours</h2>
          <p className="text-xl mb-8">Inscrivez-vous dès maintenant aux prochaines formations et sauvez des vies</p>
          <button className="bg-white text-red-600 px-12 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all">
            Rejoindre
          </button>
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

export default Formations;

