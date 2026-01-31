import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Users, FileText, Heart, TrendingUp, Eye, GraduationCap, MessageSquare, Settings, ToggleLeft, ToggleRight } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import { mockStatistiques } from '../../utils/mockData';
import { formatNombre, formatMontant } from '../../utils/helpers';
import { useUserData } from '../../hooks/useUserData';

const DashboardAdmin = () => {
  const stats = mockStatistiques;
  const { fullName, avatar } = useUserData('admin');

  // État pour gérer l'affichage des campagnes (avec localStorage)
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

  // Fonction pour basculer l'état d'une campagne
  const toggleCampagne = (campagne: keyof typeof campagnesActives) => {
    setCampagnesActives((prev: typeof campagnesActives) => ({
      ...prev,
      [campagne]: !prev[campagne]
    }));
  };

  const statsCards = [
    {
      title: 'Utilisateurs Total',
      value: stats.totalUtilisateurs,
      icon: Users,
      color: 'blue',
      trend: '+12%'
    },
    {
      title: 'Articles Publiés',
      value: stats.articlesPublies,
      icon: FileText,
      color: 'green',
      trend: '+8%'
    },
    {
      title: 'Dons Collectés',
      value: formatMontant(stats.montantTotalDons || 0, 'XAF'),
      icon: Heart,
      color: 'red',
      isAmount: true,
      trend: '+25%'
    },
    {
      title: 'Formations',
      value: stats.totalFormations,
      icon: GraduationCap,
      color: 'purple',
      trend: '+3'
    }
  ];

  const quickStats = [
    { label: 'Éditeurs', value: stats.totalEditeurs, icon: FileText },
    { label: 'Support', value: stats.totalSupport, icon: MessageSquare },
    { label: 'Visites/Jour', value: formatNombre(stats.visitesJour || 0), icon: Eye },
    { label: 'Demandes Ouvertes', value: stats.demandesOuvertes, icon: MessageSquare }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <DashboardLayout role="admin" userName={fullName} userAvatar={avatar}>
      <div>
        {/* Header - Moderne */}
        <div className="mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 dark:from-red-400 dark:to-red-300 bg-clip-text text-transparent mb-3"
          >
            Tableau de Bord
          </motion.h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Vue d'ensemble de la plateforme Croix-Rouge Camerounaise
          </p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Vue d'ensemble de la plateforme Croix Rouge Camerounaise
          </motion.p>
        </div>

        {/* Main Stats - Enhanced */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {statsCards.map((stat, index) => (
            <motion.div key={index} variants={itemVariants} whileHover={{ y: -8, scale: 1.02 }}>
              <Card className="relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-all"></div>
                
                <div className="flex items-start justify-between relative z-10">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">{stat.title}</p>
                    <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
                      {stat.isAmount ? stat.value : formatNombre(stat.value as number)}
                    </h3>
                    <span className="inline-flex items-center text-green-600 text-sm font-semibold px-3 py-1 bg-green-50 rounded-full">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {stat.trend}
                    </span>
                  </div>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        {/* Gestion des Campagnes */}
        <Card className="border-0 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Settings className="w-6 h-6 text-red-600" />
            Gestion des Campagnes
          </h2>
          <p className="text-gray-600 mb-6">
            Contrôlez l'affichage des campagnes sur la page d'accueil
          </p>
          <div className="space-y-4">
            {[
              { 
                id: 'dons' as const, 
                nom: 'Campagne de Dons 2025', 
                description: 'Campagne de collecte de fonds pour les opérations d\'urgence',
                icone: Heart,
                couleur: 'red'
              },
              { 
                id: 'formations' as const, 
                nom: 'Formations 2026', 
                description: 'Campagne de promotion des formations en premiers secours',
                icone: GraduationCap,
                couleur: 'blue'
              },
              { 
                id: 'partenariats' as const, 
                nom: 'Partenariats pour l\'avenir', 
                description: 'Campagne de collaboration avec les partenaires',
                icone: TrendingUp,
                couleur: 'purple'
              }
            ].map((campagne) => (
              <motion.div
                key={campagne.id}
                className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all bg-white"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-${campagne.couleur}-100 rounded-xl flex items-center justify-center`}>
                    <campagne.icone className={`w-6 h-6 text-${campagne.couleur}-600`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">{campagne.nom}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{campagne.description}</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleCampagne(campagne.id)}
                  className={`p-2 rounded-lg transition-all ${
                    campagnesActives[campagne.id] 
                      ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {campagnesActives[campagne.id] ? (
                    <ToggleRight className="w-6 h-6" />
                  ) : (
                    <ToggleLeft className="w-6 h-6" />
                  )}
                </motion.button>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Les modifications sont appliquées en temps réel sur la page d'accueil. 
              Les campagnes désactivées ne seront plus visibles par les visiteurs.
            </p>
          </div>
        </Card>
        {/* Quick Stats - Enhanced */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {quickStats.map((stat, index) => (
            <motion.div key={index} variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts & Activity */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Activity - Enhanced */}
          <Card className="border-0 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
              Activité Récente
            </h2>
            <div className="space-y-4">
              {[
                { action: 'Nouvel article publié', user: 'Jean Mbarga', time: 'Il y a 2h', type: 'article' },
                { action: 'Nouveau don reçu', user: 'Anonyme', time: 'Il y a 3h', type: 'don' },
                { action: 'Demande support résolue', user: 'Marie Nkono', time: 'Il y a 5h', type: 'support' },
                { action: 'Formation mise à jour', user: 'Admin', time: 'Il y a 1j', type: 'formation' },
                { action: 'Nouvel utilisateur inscrit', user: 'Paul Essomba', time: 'Il y a 1j', type: 'user' }
              ].map((activity, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 pb-4 border-b last:border-0 hover:bg-gray-50 -mx-2 px-2 py-2 rounded-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${
                    activity.type === 'article' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                    activity.type === 'don' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                    activity.type === 'support' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                    activity.type === 'formation' ? 'bg-gradient-to-br from-purple-500 to-purple-600' : 'bg-gradient-to-br from-gray-500 to-gray-600'
                  }`}>
                    {activity.type === 'article' && <FileText className="w-6 h-6 text-white" />}
                    {activity.type === 'don' && <Heart className="w-6 h-6 text-white" />}
                    {activity.type === 'support' && <MessageSquare className="w-6 h-6 text-white" />}
                    {activity.type === 'formation' && <GraduationCap className="w-6 h-6 text-white" />}
                    {activity.type === 'user' && <Users className="w-6 h-6 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{activity.user} · {activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Performance Metrics - Enhanced */}
          <Card className="border-0 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
              Performance du Mois
            </h2>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-gray-700">Articles Publiés</span>
                  <span className="text-sm font-bold text-blue-600">{stats.articlesPublies}/{stats.totalArticles}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(stats.articlesPublies / (stats.totalArticles || 1)) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full shadow-lg"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-gray-700">Demandes Résolues</span>
                  <span className="text-sm font-bold text-green-600">
                    {stats.demandesResolues || 0}/{(stats.demandesResolues || 0) + (stats.demandesOuvertes || 0)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((stats.demandesResolues || 0) / ((stats.demandesResolues || 0) + (stats.demandesOuvertes || 1))) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full shadow-lg"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-gray-700">Objectif Dons Mensuels</span>
                  <span className="text-sm font-bold text-red-600">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                    className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full shadow-lg" 
                  />
                </div>
              </div>

              <div className="pt-6 border-t">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-2xl">
                    <p className="text-sm text-gray-600 mb-2">Visites ce mois</p>
                    <p className="text-3xl font-bold text-blue-600">{formatNombre(stats.visitesMois || 0)}</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-2xl">
                    <p className="text-sm text-gray-600 mb-2">Taux d'engagement</p>
                    <p className="text-3xl font-bold text-green-600">68%</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions - Enhanced */}
        <Card className="border-0 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
            Actions Rapides
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Nouvel article', icon: FileText, gradient: 'from-blue-500 to-blue-600' },
              { label: 'Nouveau don', icon: Heart, gradient: 'from-red-500 to-red-600' },
              { label: 'Nouvelle formation', icon: GraduationCap, gradient: 'from-purple-500 to-purple-600' },
              { label: 'Voir les rapports', icon: TrendingUp, gradient: 'from-green-500 to-green-600' }
            ].map((action, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group p-6 rounded-2xl border-2 border-gray-200 hover:border-transparent hover:shadow-xl transition-all bg-white relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-all`}></div>
                <div className="relative">
                  <div className={`w-12 h-12 bg-gradient-to-br ${action.gradient} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-bold text-gray-900">{action.label}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DashboardAdmin;
