import { motion } from 'framer-motion';
import PublicLayout from '../components/PublicLayout';
import Card from '../components/Card';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';
import { Heart, CheckCircle } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const Services = () => {
  return (
    <PublicLayout>
      {/* Header Rouge - Design moderne */}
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
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/30 shadow-2xl"
          >
            <Heart className="w-10 h-10 text-white" />
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-center">Nos Services</motion.h1>
          <motion.p variants={fadeInUp} className="text-lg sm:text-xl md:text-2xl text-center max-w-3xl mx-auto leading-relaxed opacity-90">
            Des interventions humanitaires complètes au service des populations vulnérables
          </motion.p>
        </div>
      </motion.section>

      {/* Introduction */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="py-16 bg-white"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-700 text-lg leading-relaxed">
            La Croix-Rouge du Cameroun offre une gamme complète de services humanitaires pour répondre aux besoins des populations les plus vulnérables. De la santé communautaire aux interventions d'urgence, nous sommes présents sur tout le territoire national pour sauver des vies et soulager les souffrances.
          </p>
        </div>
      </motion.section>

      {/* 1. Santé et Secourisme */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-red-50"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 variants={fadeIn} className="text-3xl font-bold text-red-600 mb-8">1. Santé et Secourisme</motion.h2>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.img 
              variants={fadeIn}
              src="/images/CRC4 1.png" 
              alt="Santé" 
              className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300" 
            />
            <motion.div variants={fadeIn} className="bg-white p-6 sm:p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-red-600 mb-6">Services Offerts:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </span>
                  <span className="text-gray-700"><strong>Premiers Secours</strong> - Formation en secourisme (PSC1, PSE1)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </span>
                  <span className="text-gray-700"><strong>Santé Communautaire</strong> - Campagnes de vaccination, Sensibilisation aux maladies (paludisme, VIH/SIDA)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </span>
                  <span className="text-gray-700"><strong>Don de Sang</strong> - Collecte de sang, Transfusion sanguine sécurisée</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </span>
                  <span className="text-gray-700"><strong>Ambulance et Transport Sanitaire</strong> - Transport d'urgence (24h/24)</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 2. Gestion des Catastrophes et Urgences */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 variants={fadeIn} className="text-3xl font-bold text-red-600 mb-8">2. Gestion des Catastrophes et Urgences</motion.h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeIn} className="bg-red-50 p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-red-600 mb-6">Interventions d'urgence:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">•</span>
                  <span className="text-gray-700"><strong>Catastrophes Naturelles</strong> - Inondations, Éboulements et glissements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">•</span>
                  <span className="text-gray-700"><strong>Conflits et Déplacements</strong> - Assistance aux déplacés internes, Assistance aux réfugiés</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">•</span>
                  <span className="text-gray-700"><strong>Épidémies</strong> - Campagne de prévention COVID-19, Distribution d'eau et kits d'hygiène</span>
                </li>
              </ul>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-red-600 text-white p-4 rounded-lg text-center">
                  <p className="text-3xl font-bold">24h/24</p>
                  <p className="text-sm">Interventions</p>
                </div>
                <div className="bg-red-600 text-white p-4 rounded-lg text-center">
                  <p className="text-3xl font-bold">10</p>
                  <p className="text-sm">Régions</p>
                </div>
                <div className="bg-red-600 text-white p-4 rounded-lg text-center">
                  <p className="text-3xl font-bold">500+</p>
                  <p className="text-sm">Bénévoles</p>
                </div>
              </div>
            </motion.div>
            <motion.img 
              variants={fadeIn}
              src="/images/CRC10 1.png" 
              alt="Urgences" 
              className="w-full h-80 object-cover rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105" 
            />
          </div>
        </div>
      </motion.section>

      {/* 3. Action Sociale et Développement */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-red-50"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 variants={fadeIn} className="text-3xl font-bold text-red-600 mb-8">3. Action Sociale et Développement</motion.h2>
          <motion.div className="grid md:grid-cols-2 gap-8" variants={staggerContainer}>
            <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-lg font-bold text-red-600 mb-4">Sécurité Alimentaire</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Distribution de vivres aux personnes vulnérables</li>
                <li>• Programme de nutrition infantile</li>
                <li>• Cantines scolaires dans les écoles rurales</li>
              </ul>
            </motion.div>
            <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-lg font-bold text-red-600 mb-4">Eau, Hygiène et Assainissement</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Construction de points d'eau potable</li>
                <li>• Sensibilisation à l'hygiène (lavage des mains)</li>
                <li>• Distribution de kits d'hygiène</li>
              </ul>
            </motion.div>
            <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-lg font-bold text-red-600 mb-4">Protection de l'Enfance</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Soutien aux enfants orphelins et vulnérables</li>
                <li>• Éducation et parrainage scolaire</li>
                <li>• Lutte contre le travail des enfants</li>
              </ul>
            </motion.div>
            <motion.div variants={fadeIn} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-lg font-bold text-red-600 mb-4">Autonomisation des Femmes</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Microfinance et activités génératrices de revenus</li>
                <li>• Alphabétisation des femmes rurales</li>
                <li>• Sensibilisation aux droits des femmes</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 4. Éducation et Sensibilisation */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2 variants={fadeIn} className="text-3xl font-bold text-red-600 mb-8">4. Éducation et Sensibilisation</motion.h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <img src="/images/CRC1 1.png" alt="Éducation" className="w-full h-80 object-cover rounded-lg shadow-lg" />
            <div className="bg-white p-8 rounded-lg">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">•</span>
                  <span className="text-gray-700"><strong>Diffusion du Droit Humanitaire</strong> - Formation sur tous droits et lois</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">•</span>
                  <span className="text-gray-700"><strong>Prévention des Risques</strong> - Éduquer les jeunes dans les écoles</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">•</span>
                  <span className="text-gray-700"><strong>Changement Climatique</strong> - Promouvoir des actions résilientes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. Services Numériques et Innovation */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-red-50"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 mb-8">5. Services Numériques et Innovation</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg font-bold text-red-600 mb-4">Chatbot d'Assistance</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Réponses 24/7 via IA sur services</li>
                <li>• Orientation vers les ressources d'urgence</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg font-bold text-red-600 mb-4">Plateforme de Dons en Ligne</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Dons sécurisés via Mobile Money</li>
                <li>• Suivi de l'utilisation des dons</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg font-bold text-red-600 mb-4">Formation en Ligne</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• E-cours sur premiers secours en ligne</li>
                <li>• Certification numérique</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Comment Accéder à Nos Services */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Comment Accéder à Nos Services ?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white text-gray-800 text-center">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-4">Contactez-nous</h3>
              <p className="text-gray-600 mb-4">Par téléphone ou email pour toute demande d'assistance</p>
              <p className="font-bold text-red-600">+237 222 XX XX XX</p>
            </Card>
            <Card className="bg-white text-gray-800 text-center">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-4">Visitez nos Bureaux</h3>
              <p className="text-gray-600 mb-4">Rendez-vous dans un de nos bureaux régionaux</p>
              <p className="font-bold text-red-600">Lun-Ven, 8h-17h</p>
            </Card>
            <Card className="bg-white text-gray-800 text-center">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-4">En Cas d'Urgence</h3>
              <p className="text-gray-600 mb-4">Appelez notre ligne d'urgence</p>
              <p className="font-bold text-red-600 text-2xl">119</p>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* Nos Partenaires */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="py-16 bg-white">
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
      </motion.section>
      <ScrollToTop />
      <Chatbot />
    </PublicLayout>
  );
};

export default Services;


