import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Clock, Users, Calendar, DollarSign, ChevronRight, FileText,
  Award, Download, Heart
} from 'lucide-react';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';

const FormationDetail: React.FC = () => {
  // const { id } = useParams<{ id: string }>();

  // Données de la formation (à remplacer par un appel API)
  const formation = {
    id: 'psc1',
    titre: 'Premiers Secours PSC1',
    sousTitre: 'Formation de base aux gestes qui sauvent',
    prix: 'GRATUIT',
    duree: '2 jours',
    maxParticipants: '10 max',
    prochaineSession: '15 Juin 2025',
    nombreInscrits: '8/10',
    image: '/images/CRC3 1.png',
    description: `La formation PSC1 (Prévention et Secours Civiques de niveau 1) vous permettra d'acquérir les compétences nécessaires pour porter secours en cas d'urgence, en adoptant les bons gestes et en respectant les protocoles établis. Cette formation est reconnue par l'État et constitue le socle de base pour toute personne souhaitant devenir secouriste.`,
    objectifs: [
      "Protéger et alerter les secours en toute sécurité",
      "Assurer la prise en charge d'une victime inconsciente qui respire",
      "Assurer la prise en charge d'une victime en arrêt cardiaque",
      "Assurer la prise en charge d'une victime qui saigne",
      "Assurer la prise en charge d'une victime qui s'étouffe",
      "Assurer la prise en charge d'une victime qui se plaint d'un malaise",
    ],
    programme: [
      {
        jour: 1,
        date: 'Matin (08h00 - 12h00)',
        modules: [
          {
            titre: 'Présentation et théorie',
            contenu: [
              'Présentation de la Croix-Rouge',
              'Principes éthiques de l\'intervention',
              'Protection de la scène',
              'L\'examen de la victime'
            ]
          },
          {
            titre: 'L\'intervention non urgente',
            contenu: [
              'Les plaies et brûlures simples',
              'Les traumatismes des os et des articulations'
            ]
          }
        ]
      },
      {
        jour: 1,
        date: 'Après-midi (13h00 - 17h00)',
        modules: [
          {
            titre: 'Les hémorragies',
            contenu: [
              'Identifier une hémorragie',
              'Techniques d\'arrêt de l\'hémorragie',
              'Compression directe et points de compression',
              'Le garrot, utilisation et risques'
            ]
          },
          {
            titre: 'Les pertes de connaissance',
            contenu: [
              'La victime inconsciente qui respire',
              'Position latérale de sécurité (PLS)',
              'Libération des voies aériennes',
              'Surveillance de la victime'
            ]
          }
        ]
      },
      {
        jour: 2,
        date: 'Matin (08h00 - 12h00)',
        modules: [
          {
            titre: 'Les malaises',
            contenu: [
              'Identifier les signes de malaise',
              'Installer et rassurer la victime',
              'Alerter et transmettre les informations'
            ]
          },
          {
            titre: 'Les gestes qui sauvent',
            contenu: [
              'Obstruction des voies aériennes',
              'Claques dans le dos et compressions',
              'Manœuvre de Heimlich (adulte/enfant/nourrisson)'
            ]
          }
        ]
      },
      {
        jour: 2,
        date: 'Après-midi (13h00 - 17h00)',
        modules: [
          {
            titre: 'L\'arrêt cardiaque',
            contenu: [
              'Reconnaître un arrêt cardiaque',
              'Massage cardiaque et rythme',
              'Utilisation du défibrillateur automatisé externe (DAE)',
              'Coordination des gestes de réanimation'
            ]
          }
        ]
      }
    ],
    prerequis: [
      'Aucun prérequis nécessaire',
      'Être âgé(e) d\'au moins 10 ans',
      'Aucun niveau de français exigé, la pratique suffit'
    ],
    recevrez: [
      { icon: Award, text: 'Certificat officiel PSC1', description: 'Reconnu par l\'État' },
      { icon: FileText, text: 'Kit de secours', description: 'Avec guide pratique' },
      { icon: Download, text: 'Support de cours numérique', description: 'PDF téléchargeable' },
      { icon: Heart, text: 'Badge de secouriste', description: 'Badge officiel CRC' }
    ],
    avis: [
      {
        nom: 'Marie Fozé',
        avatar: 'MF',
        note: 5,
        commentaire: 'Formation incroyable! Les formateurs sont compétents et très pédagogues. J\'ai appris énormément et je me sens maintenant capable d\'intervenir en cas d\'urgence.',
        date: '3 mars 2025'
      },
      {
        nom: 'Paul Mbom',
        avatar: 'PM',
        note: 5,
        commentaire: 'Excellent! Les exercices pratiques sont très réalistes et permettent de bien assimiler les gestes. Je recommande vivement cette formation à tous.',
        date: '15 février 2025'
      },
      {
        nom: 'Sophie Kamdem',
        avatar: 'SK',
        note: 5,
        commentaire: 'Formation très complète et enrichissante. Les formateurs prennent le temps d\'expliquer et de corriger nos gestes. Merci à toute l\'équipe!',
        date: '28 janvier 2025'
      },
      {
        nom: 'Jean Fokoue',
        avatar: 'JF',
        note: 5,
        commentaire: 'Une formation essentielle que tout le monde devrait suivre! Ambiance conviviale et apprentissage efficace. Bravo!',
        date: '10 janvier 2025'
      }
    ],
    faq: [
      {
        question: 'Quelle expérience antérieure requise pour la formation ?',
        reponse: 'Aucune expérience n\'est nécessaire. La formation PSC1 est accessible à tous, dès l\'âge de 10 ans. Nos formateurs vous accompagnent pas à pas dans l\'apprentissage des gestes qui sauvent.'
      },
      {
        question: 'Le certificat est-il reconnu officiellement ?',
        reponse: 'Oui, absolument! Le certificat PSC1 délivré par la Croix-Rouge est reconnu par l\'État camerounais et respecte les standards internationaux. Il est valable à vie et peut être demandé pour certains emplois ou activités professionnelles.'
      },
      {
        question: 'Que se passe-t-il si je rate une session ?',
        reponse: 'Si vous ne pouvez pas assister à une session, nous vous proposons gratuitement de rejoindre la prochaine session disponible. Il est important de compléter les 2 jours de formation pour obtenir le certificat. Contactez-nous dès que possible en cas d\'empêchement.'
      }
    ],
    formationsComplementaires: [
      {
        titre: 'Initiation PSC1',
        description: 'Initiation rapide aux gestes d\'urgence',
        duree: '3 heures',
        prix: 'Gratuit',
        badge: 'Gratuit',
        badgeColor: 'bg-green-500'
      },
      {
        titre: 'Gestes d\'Urgence',
        description: 'Approfondissement des gestes de secours',
        duree: '1 journée',
        prix: '15 000 FCFA',
        badge: 'Payant',
        badgeColor: 'bg-blue-500'
      },
      {
        titre: 'Secourisme Pédiatrique',
        description: 'Premiers secours spécifiques aux enfants',
        duree: '1 journée',
        prix: '20 000 FCFA',
        badge: 'Spécialisé',
        badgeColor: 'bg-purple-500'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Hero */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-br from-red-600 via-red-500 to-red-700 text-white py-16 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-pattern"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-red-100 mb-4">
              <Link to="/formations" className="hover:text-white transition-colors">Formations</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white font-medium">Premiers Secours</span>
            </div>
            
            <h1 className="text-5xl font-bold mb-4">{formation.titre}</h1>
            <p className="text-xl text-red-100 mb-8">{formation.sousTitre}</p>
            
            {/* Badges Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <Clock className="w-6 h-6 mb-2" />
                <div className="text-sm text-red-100">Durée</div>
                <div className="text-2xl font-bold">{formation.duree}</div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <Users className="w-6 h-6 mb-2" />
                <div className="text-sm text-red-100">Participants max</div>
                <div className="text-2xl font-bold">{formation.maxParticipants}</div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <Calendar className="w-6 h-6 mb-2" />
                <div className="text-sm text-red-100">Date prochaine session</div>
                <div className="text-lg font-bold">{formation.prochaineSession}</div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <DollarSign className="w-6 h-6 mb-2" />
                <div className="text-sm text-red-100">Prix</div>
                <div className="text-2xl font-bold">{formation.prix}</div>
              </motion.div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              📝 S'inscrire maintenant
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content - Will add sections */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4">Description</h2>
              <p className="text-gray-700">{formation.description}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-green-50 border-2 border-green-600 rounded-2xl p-8 sticky top-24"
            >
              <div className="text-center mb-6">
                <div className="text-sm text-green-700 font-medium mb-2">Prix de la formation</div>
                <div className="text-4xl font-bold text-green-600 mb-1">{formation.prix}</div>
                <div className="text-sm text-gray-600">Places limitées: {formation.nombreInscrits}</div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg mb-6 transition-colors"
              >
                S'inscrire gratuitement
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      <ScrollToTop />
      <Chatbot />
    </div>
  );
};

export default FormationDetail;

