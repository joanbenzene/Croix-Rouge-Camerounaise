// Dashboard Admin - Toutes les pages manquantes
// Les imports sont déjà dans App.tsx, créons des pages simples mais fonctionnelles

// Statistiques.tsx
import { motion } from 'framer-motion';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import { BarChart3, TrendingUp, Users, Eye } from 'lucide-react';
import { mockStatistiques } from '../../utils/mockData';
import { formatNombre, formatMontant } from '../../utils/helpers';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Statistiques = () => {
  const stats = mockStatistiques;

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-3">
            Statistiques Détaillées
          </h1>
          <p className="text-gray-600 text-lg">Analyse complète des performances de la plateforme</p>
        </motion.div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {[
            { label: 'Visites Mensuelles', value: formatNombre(stats.visitesMois || 0), icon: Eye, gradient: 'from-blue-500 to-blue-600' },
            { label: 'Visites Journalières', value: formatNombre(stats.visitesJour || 0), icon: TrendingUp, gradient: 'from-green-500 to-green-600' },
            { label: 'Total Utilisateurs', value: stats.totalUtilisateurs, icon: Users, gradient: 'from-purple-500 to-purple-600' },
            { label: 'Total Dons', value: formatMontant(stats.montantTotalDons || 0, 'XAF'), icon: BarChart3, gradient: 'from-red-500 to-red-600' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Card className="relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all group">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-all`}></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-6"
        >
          <motion.div variants={fadeInUp}>
            <Card className="border-0 shadow-xl">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-blue-600 to-blue-500 rounded-full"></div>
                Performance des Articles
              </h2>
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-all">
                  <span className="font-semibold text-gray-700">Articles Publiés</span>
                  <span className="text-xl font-bold text-blue-600">{stats.articlesPublies}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all">
                  <span className="font-semibold text-gray-700">Brouillons</span>
                  <span className="text-xl font-bold text-gray-600">{stats.articlesBrouillon}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl text-white shadow-lg">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-bold">{stats.totalArticles}</span>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="border-0 shadow-xl">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-green-600 to-green-500 rounded-full"></div>
                Support
              </h2>
              <div className="space-y-6">
                <div className="flex justify-between items-center p-4 bg-orange-50 rounded-2xl hover:bg-orange-100 transition-all">
                  <span className="font-semibold text-gray-700">Demandes Ouvertes</span>
                  <span className="text-xl font-bold text-orange-600">{stats.demandesOuvertes}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl hover:bg-green-100 transition-all">
                  <span className="font-semibold text-gray-700">Demandes Résolues</span>
                  <span className="text-xl font-bold text-green-600">{stats.demandesResolues}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl text-white shadow-lg">
                  <span className="font-bold">Taux de résolution</span>
                  <span className="text-2xl font-bold">
                    {Math.round(((stats.demandesResolues || 0) / ((stats.demandesResolues || 0) + (stats.demandesOuvertes || 1))) * 100)}%
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Statistiques;
