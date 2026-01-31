import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import PublicLayout from '../components/PublicLayout';
import Card from '../components/Card';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';
import Modal from '../components/Modal';
import AnimatedCounter from '../components/AnimatedCounter';
import { Heart, Target, Award, TrendingUp, GraduationCap, Activity, Shield, AlertTriangle, Phone, Calendar, MapPin } from 'lucide-react';
import { mockStatistiques, mockFormations, mockTemoignages } from '../utils/mockData';
import volontariatImage from '../assets/images/CRC1 1.png';
import donImage from '../assets/images/nouveaudon 1.png';
import article1Image from '../assets/images/articledetail 1.png';
import article2Image from '../assets/images/blog 1.png';
import article3Image from '../assets/images/formation 1.png';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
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

const HomePage = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 50]);

  // État pour gérer l'affichage des campagnes (avec localStorage)
  // @ts-ignore
  const [campagnesActives, setCampagnesActives] = useState(() => {
    const saved = localStorage.getItem('campagnesActives');
    return saved ? JSON.parse(saved) : {
      dons: true,
      formations: true,
      partenariats: true
    };
  });

  // Sauvegarder dans localStorage quand l'état change
  useEffect(() => {
    localStorage.setItem('campagnesActives', JSON.stringify(campagnesActives));
  }, [campagnesActives]);

  // Fonction pour obtenir les campagnes à afficher
  const getCampagnesAffichees = () => {
    const campagnes = [];
    
    if (campagnesActives.dons) {
      campagnes.push({
        id: 'dons',
        titre: 'Campagne de Dons 2025',
        description: 'Faites un don pour soutenir nos opérations de secours d\'urgence partout au Cameroun',
        objectif: 50000000,
        actuel: mockStatistiques.donsTotal,
        couleur: 'red',
        icone: Heart,
        statut: 'En cours',
        statutIcone: TrendingUp,
        bouton: 'En savoir plus'
      });
    }
    
    if (campagnesActives.formations) {
      campagnes.push({
        id: 'formations',
        titre: 'Formations 2026',
        description: 'Rejoignez nos sessions de formation en premiers secours et devenez un acteur de la sécurité civile',
        stats: [
          { valeur: mockFormations.length, label: 'Formations actives' },
          { valeur: mockFormations.reduce((total, formation) => total + (formation.inscrits || 0), 0), label: 'Participants inscrits' }
        ],
        couleur: 'blue',
        icone: GraduationCap,
        statut: 'En cours',
        statutIcone: Activity,
        bouton: 'S\'inscrire'
      });
    }
    
    if (campagnesActives.partenariats) {
      campagnes.push({
        id: 'partenariats',
        titre: 'Partenariats pour l\'avenir',
        description: 'Collaborez avec nous sur des programmes innovants d\'aide humanitaire',
        features: [
          'Programmes personnalisés',
          'Impact mesurable'
        ],
        couleur: 'purple',
        icone: Target,
        statut: 'Collaboration',
        statutIcone: Award,
        bouton: 'Découvrir'
      });
    }
    
    return campagnes;
  };

  // Gallery data
  const galleryImages = [
    { id: 1, src: '/images/CRC1 1.png', title: 'Distribution de Kits Scolaires', description: 'Distribution de fournitures scolaires aux enfants défavorisés dans la région de Yaoundé.', date: '15 Janvier 2026', location: 'Yaoundé' },
    { id: 2, src: '/images/CRC3 1.png', title: 'Formation Premiers Secours', description: 'Session de formation en premiers secours pour les bénévoles de la Croix-Rouge.', date: '22 Janvier 2026', location: 'Douala' },
    { id: 3, src: '/images/CRC4 1.png', title: 'Intervention d\'Urgence', description: 'Équipe d\'intervention rapide lors d\'un accident de la route.', date: '10 Janvier 2026', location: 'Bafoussam' },
    { id: 4, src: '/images/CRC5 1.png', title: 'Campagne de Vaccination', description: 'Campagne de vaccination contre la polio dans les écoles primaires.', date: '5 Janvier 2026', location: 'Garoua' },
    { id: 5, src: '/images/CRC6 1.png', title: 'Aide Alimentaire', description: 'Distribution de nourriture aux familles touchées par les inondations.', date: '28 Décembre 2025', location: 'Bertoua' },
    { id: 6, src: '/images/CRC9 1.png', title: 'Formation Bénévoles', description: 'Formation continue pour les nouveaux bénévoles de la Croix-Rouge.', date: '18 Janvier 2026', location: 'Yaoundé' },
    { id: 7, src: '/images/CRC10 1.png', title: 'Secours en Montagne', description: 'Opération de secours en zone montagneuse après un glissement de terrain.', date: '12 Janvier 2026', location: 'Bamenda' },
    { id: 8, src: '/images/CRC13 1.png', title: 'Centre d\'Accueil', description: 'Accueil et soins pour les personnes déplacées.', date: '8 Janvier 2026', location: 'Maroua' },
  ];

  const [showMore, setShowMore] = useState(false);
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [showMoreTestimonials, setShowMoreTestimonials] = useState(false);

  // Testimonials data
  const testimonials = mockTemoignages.filter(t => t.statut === 'approuve').map(t => ({
    id: t.id,
    quote: t.contenu,
    author: t.auteur,
    role: "Bénéficiaire",
    initial: t.auteur.charAt(0),
    color: t.note >= 4 ? "green" : "blue"
  }));

  return (
    <PublicLayout>
      {/* Hero Section - Fond Rouge avec Parallax */}
      <section className="relative bg-gradient-to-br from-red-600 via-red-500 to-red-700 py-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          <motion.div 
            style={{ y: y1 }}
            className="absolute inset-0 bg-[url('/pattern.svg')]"
          ></motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
          animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
          animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium mb-6"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Depuis 1960 au service de l'humanité</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Rejoignez-nous pour 
                <span className="block text-yellow-300 mt-2">changer des vies</span>
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-white/95 mb-8 leading-relaxed max-w-xl">
                Avec des innovations technologiques pour une aide humanitaire plus efficace et rapide
              </p>

              {/* Stats inline */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter end={60} suffix="+" duration={2.5} />
                  </div>
                  <div className="text-white/80 text-xs sm:text-sm">Ans d'action</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter end={500} suffix="K+" duration={2.5} />
                  </div>
                  <div className="text-white/80 text-xs sm:text-sm">Vies touchées</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-center col-span-2 sm:col-span-1"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter end={25} suffix="M+" duration={2.5} />
                  </div>
                  <div className="text-white/80 text-xs sm:text-sm">FCFA collectés</div>
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/faire-un-don">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-red-800 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full font-bold border-2 border-white hover:bg-white hover:text-red-600 shadow-2xl transition-all duration-300 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                    Faire un Don
                  </motion.button>
                </Link>
                <Link to="/formations">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-transparent text-white border-2 border-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-white hover:text-red-600 transition-all duration-300 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                    Nos Formations
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative"
                >
                  <img 
                    src="/images/premiereimagehomepage.png" 
                    alt="Action humanitaire" 
                    className="rounded-3xl shadow-2xl w-full h-72 object-cover ring-4 ring-white/20" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative mt-12"
                >
                  <img 
                    src="/images/imageaveclesenfants.png" 
                    alt="Aide communautaire" 
                    className="rounded-3xl shadow-2xl w-full h-72 object-cover ring-4 ring-white/20" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
                </motion.div>
              </div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">98%</div>
                  <div className="text-xs text-gray-600">Satisfaction</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              className="w-2 h-2 bg-white rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Campagnes Actuelles - Design Amélioré */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-24 bg-gradient-to-b from-white via-red-50/20 to-white relative overflow-hidden"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-15"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
              Initiatives Actuelles
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nos <span className="text-red-600">Campagnes</span> en Cours
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Découvrez nos programmes actifs et l'impact de nos actions humanitaires
            </p>
          </motion.div>

          <motion.div
            className={`grid gap-6 sm:gap-8 ${
              getCampagnesAffichees().length === 1 
                ? 'max-w-lg mx-auto' 
                : getCampagnesAffichees().length === 2 
                  ? 'sm:grid-cols-2 max-w-4xl mx-auto' 
                  : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
            variants={staggerContainer}
          >
            {getCampagnesAffichees().map((campagne) => (
              <motion.div
                key={campagne.id}
                variants={fadeIn}
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white relative overflow-hidden h-full group">
                  {/* Background Gradient */}
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-${campagne.couleur}-400/20 to-${campagne.couleur}-600/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>

                  <div className="relative p-8">
                    {/* Header avec icône et statut */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br from-${campagne.couleur}-500 to-${campagne.couleur}-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <campagne.icone className="w-8 h-8 text-white" />
                      </div>
                      <div className={`px-3 py-1 bg-${campagne.couleur}-100 text-${campagne.couleur}-700 text-xs font-bold rounded-full flex items-center gap-1`}>
                        <campagne.statutIcone className="w-3 h-3" />
                        {campagne.statut}
                      </div>
                    </div>

                    {/* Titre */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-red-600 transition-colors">
                      {campagne.titre}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {campagne.description}
                    </p>

                    {/* Contenu spécifique selon le type de campagne */}
                    {campagne.objectif && (
                      <div className="mb-6">
                        <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
                          <span className="font-medium">Progression</span>
                          <span className={`font-bold text-${campagne.couleur}-600 text-lg`}>
                            {Math.round((campagne.actuel / campagne.objectif) * 100)}%
                          </span>
                        </div>
                        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.round((campagne.actuel / campagne.objectif) * 100)}%` }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            className={`h-full bg-gradient-to-r from-${campagne.couleur}-500 to-${campagne.couleur}-600 rounded-full shadow-sm`}
                          ></motion.div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>{(campagne.actuel / 1000000).toFixed(1)}M FCFA collectés</span>
                          <span>Objectif: {(campagne.objectif / 1000000).toFixed(0)}M FCFA</span>
                        </div>
                      </div>
                    )}

                    {campagne.stats && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {campagne.stats.map((stat, index) => (
                          <div key={index} className={`bg-gradient-to-br from-${campagne.couleur}-50 to-${campagne.couleur}-100 p-4 rounded-xl text-center border border-${campagne.couleur}-200/50`}>
                            <div className={`text-2xl font-bold text-${campagne.couleur}-600 mb-1`}>
                              <AnimatedCounter end={stat.valeur} duration={2} />
                            </div>
                            <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {campagne.features && (
                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900 mb-3">Avantages :</h4>
                        {campagne.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3 text-sm text-gray-700">
                            <div className={`w-6 h-6 bg-${campagne.couleur}-100 rounded-full flex items-center justify-center flex-shrink-0`}>
                              <span className={`text-${campagne.couleur}-600 font-bold text-xs`}>✓</span>
                            </div>
                            <span className="leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Indicateur visuel de fin */}
                    <div className={`mt-6 pt-4 border-t border-${campagne.couleur}-100`}>
                      <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                        <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                        <span>Campagne active - Croix-Rouge Camerounaise</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action global */}
          <motion.div
            variants={fadeIn}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-2xl shadow-lg border border-red-100">
              <Heart className="w-6 h-6 text-red-600 fill-red-600" />
              <span className="text-gray-700 font-medium">
                Chaque campagne contribue à sauver des vies
              </span>
              <Heart className="w-6 h-6 text-red-600 fill-red-600" />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 3 Services Principaux */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
              Ce que nous faisons
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Nos <span className="text-red-600">Services</span> Principaux
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Découvrez nos domaines d'intervention pour une action humanitaire complète et efficace
            </p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-10" variants={staggerContainer}>
            {/* Premiers Secours */}
            <motion.div variants={scaleIn} whileHover={{ y: -12, scale: 1.02 }} className="group">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-full bg-white">
                <div className="relative overflow-hidden">
                  <img src="/images/CRC3 1.png" alt="Premiers Secours" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                  <div className="absolute top-6 right-6 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Shield className="w-8 h-8 text-red-600" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full mb-2">Service prioritaire</span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">Premiers Secours</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-base">Formation et intervention professionnelle en premiers secours pour sauver des vies</p>
                  <Link to="/services#premiers-secours" className="inline-flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all group/link">
                    <span>En savoir plus</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="group-hover/link:translate-x-2"
                    >
                      →
                    </motion.span>
                  </Link>
                </div>
              </Card>
            </motion.div>

            {/* Urgences & Désastres */}
            <motion.div variants={scaleIn} whileHover={{ y: -12, scale: 1.02 }} className="group">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-full bg-white">
                <div className="relative overflow-hidden">
                  <img src="/images/CRC5 1.png" alt="Urgences" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                  <div className="absolute top-6 right-6 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <AlertTriangle className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full mb-2">24/7 disponible</span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">Urgences & Désastres</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-base">Intervention rapide et gestion efficace des catastrophes et situations d'urgence</p>
                  <Link to="/services#urgences" className="inline-flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all group/link">
                    <span>En savoir plus</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </Link>
                </div>
              </Card>
            </motion.div>

            {/* Téléassistance */}
            <motion.div variants={scaleIn} whileHover={{ y: -12, scale: 1.02 }} className="group">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-full bg-white">
                <div className="relative overflow-hidden">
                  <img src="/images/CRC9 1.png" alt="Téléassistance" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-all duration-500"></div>
                  <div className="absolute top-6 right-6 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full mb-2">Assistance immédiate</span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">Téléassistance</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-base">Assistance téléphonique disponible 24h/24 et 7j/7 pour tous vos besoins</p>
                  <Link to="/services#teleassistance" className="inline-flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all group/link">
                    <span>En savoir plus</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </Link>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* À Propos Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="py-28 bg-gradient-to-br from-red-600 via-red-500 to-red-700 relative overflow-hidden"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative z-10"
                >
                  <img 
                    src="/images/equipecroixrouge.png" 
                    alt="À Propos" 
                    className="w-full h-[500px] object-cover rounded-3xl shadow-2xl ring-8 ring-white/20" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
                </motion.div>
                
                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  viewport={{ once: true }}
                  className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-8 z-20"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-4xl font-bold text-gray-900">60+</div>
                      <div className="text-sm text-gray-600 font-medium">Ans d'expérience</div>
                    </div>
                  </div>
                </motion.div>

                {/* Background Decoration */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-yellow-400 rounded-3xl opacity-20 z-0"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6"
              >
                Notre histoire
              </motion.span>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                À Propos de <span className="text-yellow-300">Nous</span>
              </h2>
              <h3 className="text-2xl font-semibold text-white/90 mb-6">Découvrez qui nous sommes</h3>
              
              <p className="text-white/90 mb-8 leading-relaxed text-lg">
                La Croix-Rouge du Cameroun est une organisation humanitaire nationale qui œuvre depuis plus de 60 ans pour 
                soulager la souffrance humaine et améliorer les conditions de vie des populations vulnérables à travers tout le territoire.
              </p>
              
              <div className="grid grid-cols-1 gap-6 mb-8 max-w-xs mx-auto">
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Heart className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                    <p className="text-4xl font-bold">500K+</p>
                  </div>
                  <p className="text-white/80 text-sm">Personnes aidées/an</p>
                </motion.div>
              </div>
              
              <Link to="/a-propos">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-red-600 px-10 py-4 rounded-full font-bold shadow-2xl hover:shadow-[0_20px_60px_rgba(255,255,255,0.4)] transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  En savoir plus sur nous
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Volontariat */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="py-20 bg-gradient-to-br from-red-50 to-red-100 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeIn} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-red-600">Volontariat</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Participez à nos actions humanitaires en rejoignant notre équipe de bénévoles passionnés. 
                Ensemble, nous pouvons faire la différence dans la vie de milliers de personnes en difficulté.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-gray-600">Secours d'urgence</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-gray-600">Actions sociales</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-gray-600">Sensibilisation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-gray-600">Collecte de dons</span>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="relative">
              <img 
                src={volontariatImage} 
                alt="Équipe de bénévoles Croix-Rouge" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Faire un Don */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="py-20 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeIn} className="relative">
              <img 
                src={donImage} 
                alt="Faire un don à la Croix-Rouge" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-2xl"></div>
            </motion.div>
            <motion.div variants={fadeIn} className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
                <h2 className="text-4xl font-bold text-red-600">Faire un Don</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Soutenez nos missions humanitaires avec vos dons. Chaque contribution, aussi petite soit-elle, 
                sauve des vies et améliore les conditions de vie des populations vulnérables.
              </p>
              <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-600">
                <h3 className="font-semibold text-red-600 mb-2">Vos dons sont :</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• 100% dédiés aux missions humanitaires</li>
                  <li>• Déductibles fiscalement à 60%</li>
                  <li>• Sécurisés et traçables</li>
                </ul>
              </div>
              <div className="pt-6">
                <Link to="/faire-un-don">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-full font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
                  >
                    <Heart className="w-5 h-5" />
                    Faire un Don Maintenant
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Articles Populaires */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-gradient-to-br from-red-50 to-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div variants={fadeIn} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
              Actualité
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Articles <span className="text-red-600">Populaires</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Restez informés des dernières nouvelles et actions de la Croix-Rouge Cameroun
            </p>
          </motion.div>

          <motion.div className="grid md:grid-cols-3 gap-8" variants={staggerContainer}>
            {[1, 2, 3].map((i) => {
              const images = [article1Image, article2Image, article3Image];
              const titles = ["Formation VIP Lancée", "Nouveau Centre d'Urgence", "Campagne de Vaccination"];
              const descriptions = [
                "Nouvelle simulation pour améliorer secours avec réalité virtuelle révolutionne la formation...",
                "Ouverture d'un nouveau centre médical d'urgence dans la région de Douala...",
                "Grande campagne de vaccination gratuite pour les populations vulnérables..."
              ];
              return (
                <motion.div key={i} variants={fadeIn} whileHover={{ y: -8 }}>
                  <Card className="bg-white hover:shadow-2xl transition-all duration-500 h-full relative overflow-hidden group border-0">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-red-500 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                    <div className="relative">
                      <img src={images[i-1]} alt={`Article ${i}`} className="w-full h-48 object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500" />
                      <div className="p-6">
                        <h3 className="font-bold text-xl mb-3 text-gray-900">{titles[i-1]}</h3>
                        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                          {descriptions[i-1]}
                        </p>
                        <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-full text-sm hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2">
                          En Savoir Plus
                          <motion.span
                            animate={{ x: [0, 3, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            →
                          </motion.span>
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Galerie d'Activités */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div variants={fadeIn} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
              Nos Actions
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Galerie d'<span className="text-red-600">Activités</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Découvrez nos interventions humanitaires à travers le Cameroun
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            layout
          >
            {galleryImages.slice(0, showMore ? galleryImages.length : 4).map((image, _index) => (
              <motion.div 
                key={image.id} 
                variants={fadeIn} 
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image)}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white group-hover:ring-2 group-hover:ring-red-500/50">
                  <img 
                    src={image.src} 
                    alt={image.title} 
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Overlay avec informations */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                        <Activity className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white/90 text-xs font-medium bg-black/20 px-2 py-1 rounded-full">Action humanitaire</span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">{image.title}</h3>
                    <p className="text-white/90 text-sm mb-3 line-clamp-2">{image.description}</p>
                    <div className="flex items-center justify-between text-white/80 text-xs">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {image.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {image.location}
                      </span>
                    </div>
                  </div>
                  
                  {/* Indicateur de clic */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm">👁</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeIn} className="text-center mt-12">
            <motion.button
              onClick={() => setShowMore(!showMore)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-12 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-3 relative overflow-hidden group"
            >
              <span className="relative z-10">{showMore ? 'Voir moins d\'images' : 'Voir plus d\'images'}</span>
              <motion.span
                animate={{ x: showMore ? [-5, 0, -5] : [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="relative z-10"
              >
                {showMore ? '←' : '→'}
              </motion.span>
              
              {/* Effet de ripple */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 rounded-full border-2 border-white/20 group-hover:border-white/40 transition-colors duration-300"></div>
            </motion.button>
            
            {/* Indicateur du nombre d'images */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-500 text-sm mt-3"
            >
              {showMore ? `${galleryImages.length} images affichées` : `4 sur ${galleryImages.length} images`}
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Témoignages */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-4">
              Ils témoignent
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Ce qu'ils disent de <span className="text-red-600">nous</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Découvrez les histoires inspir antes de ceux que nous avons aidés
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
          >
            {testimonials.slice(0, showMoreTestimonials ? testimonials.length : 3).map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                className="w-full"
              >
                <Card className={`border-0 bg-white hover:shadow-2xl transition-all duration-500 h-full relative overflow-hidden group ${testimonial.color === 'red' ? 'hover:shadow-red-500/20' : testimonial.color === 'blue' ? 'hover:shadow-blue-500/20' : testimonial.color === 'purple' ? 'hover:shadow-purple-500/20' : testimonial.color === 'green' ? 'hover:shadow-green-500/20' : testimonial.color === 'orange' ? 'hover:shadow-orange-500/20' : 'hover:shadow-pink-500/20'}`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-${testimonial.color}-500 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  
                  <div className="relative p-6">
                    {/* Quote Icon */}
                    <div className={`w-14 h-14 bg-${testimonial.color}-100 rounded-2xl flex items-center justify-center mb-6`}>
                      <span className={`text-3xl text-${testimonial.color}-600`}>“</span>
                    </div>
                    
                    <p className="text-gray-700 italic mb-6 text-lg leading-relaxed">
                      {testimonial.quote}
                    </p>
                    
                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6 border-t">
                      <div className={`w-12 h-12 bg-gradient-to-br from-${testimonial.color}-400 to-${testimonial.color}-600 rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                        {testimonial.initial}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{testimonial.author}</p>
                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            variants={fadeIn}
            className="text-center mt-12"
          >
            <motion.button
              onClick={() => setShowMoreTestimonials(!showMoreTestimonials)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              {showMoreTestimonials ? 'Voir moins' : 'Voir plus de témoignages'}
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Nos Partenaires */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 variants={fadeIn} className="text-3xl font-bold text-red-600 text-center mb-12">Nos Partenaires</motion.h2>
          <motion.div className="flex justify-center gap-8 flex-wrap" variants={staggerContainer}>
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-24 h-24 rounded-full bg-white shadow-lg border-4 border-red-500 flex items-center justify-center hover:shadow-2xl transition-shadow duration-300"
              >
                <img src="/images/logo.png" alt="Croix-Rouge" className="h-20 w-20 object-contain grayscale hover:grayscale-0 transition-all" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)} size="xl" showClose={true}>
          <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-xl overflow-hidden">
            {/* Image Container - No scrollbars */}
            <div className="relative bg-black flex items-center justify-center min-h-[60vh] max-h-[80vh]">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-full object-contain"
              />

              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>

            {/* Content Section */}
            <div className="p-8 bg-white">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {selectedImage.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed mb-6 max-w-3xl mx-auto">
                  {selectedImage.description}
                </p>

                {/* Info badges */}
                <div className="flex flex-wrap justify-center gap-4 mb-6">
                  <div className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border border-red-100">
                    <Calendar className="w-5 h-5 text-red-600" />
                    <span className="text-red-700 font-medium">{selectedImage.date}</span>
                  </div>

                  <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-700 font-medium">{selectedImage.location}</span>
                  </div>
                </div>

                {/* Croix-Rouge branding */}
                <div className="flex items-center justify-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">✚</span>
                  </div>
                  <span className="text-gray-500 font-medium">Croix-Rouge Camerounaise</span>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      <ScrollToTop />
      <Chatbot />
    </PublicLayout>
  );
};

export default HomePage;

