import { MessageSquare, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import AnimatedCounter from '../../components/AnimatedCounter';
import AnimatedText from '../../components/AnimatedText';
import { mockDemandesSupport } from '../../utils/mockData';
import { formatDateCourt } from '../../utils/helpers';
import { useUserData } from '../../hooks/useUserData';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const DashboardSupport = () => {
  const { fullName, avatar } = useUserData('support');
  const stats = [
    {
      label: 'Total demandes',
      value: mockDemandesSupport.length,
      icon: MessageSquare,
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      label: 'En attente',
      value: mockDemandesSupport.filter(d => d.statut === 'en_attente').length,
      icon: Clock,
      gradient: 'from-yellow-500 to-yellow-600'
    },
    {
      label: 'En cours',
      value: mockDemandesSupport.filter(d => d.statut === 'en_cours').length,
      icon: AlertCircle,
      gradient: 'from-orange-500 to-orange-600'
    },
    {
      label: 'Résolues',
      value: mockDemandesSupport.filter(d => d.statut === 'resolue').length,
      icon: CheckCircle,
      gradient: 'from-green-500 to-green-600'
    }
  ];

  return (
    <DashboardLayout role="support" userName={fullName} userAvatar={avatar}>
      <div>
        {/* Header - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold mb-2">
            <AnimatedText text="Tableau de bord Support" className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent" />
          </h1>
          <p className="text-gray-600 text-lg">Gérez les demandes d'assistance</p>
        </motion.div>

        {/* Stats - Enhanced */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                      <p className="text-4xl font-bold text-gray-900">
                        <AnimatedCounter end={stat.value} duration={2} />
                      </p>
                    </div>
                    <motion.div 
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Content Grid - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Demandes récentes - Enhanced */}
          <Card className="border-0 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
              Demandes récentes
            </h2>
            <div className="space-y-3">
              {mockDemandesSupport.slice(0, 3).map((demande, index) => (
                <motion.div 
                  key={demande.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-gradient-to-r from-gray-50 to-transparent rounded-2xl hover:from-blue-50 hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">{demande.sujet}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      demande.statut === 'resolue' ? 'bg-green-100 text-green-800' :
                      demande.statut === 'en_cours' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {demande.statut}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{demande.message.substring(0, 80)}...</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="font-medium">{demande.demandeur.nom}</span>
                    <span>{formatDateCourt(demande.dateCreation)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Activité récente - Enhanced */}
          <Card className="border-0 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
              Activité récente
            </h2>
            <div className="space-y-5">
              {[
                { label: 'Demande résolue', time: 'Il y a 1 heure', color: 'green' },
                { label: 'Nouvelle demande assignée', time: 'Il y a 3 heures', color: 'blue' },
                { label: 'Demande en attente', time: 'Il y a 5 heures', color: 'yellow' }
              ].map((activity, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all"
                >
                  <div className={`w-3 h-3 rounded-full mt-1.5 bg-${activity.color}-500 shadow-lg`}></div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{activity.label}</p>
                    <p className="text-sm text-gray-600 mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardSupport;
