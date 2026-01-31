import { FileText, Eye, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import AnimatedCounter from '../../components/AnimatedCounter';
import AnimatedText from '../../components/AnimatedText';
import { mockArticles } from '../../utils/mockData';
import { formatDateCourt } from '../../utils/helpers';
import { Link } from 'react-router-dom';
import { useUserData } from '../../hooks/useUserData';
import { type Article } from '../../utils/mockData';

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

const DashboardEditeur = () => {
  const { fullName, avatar } = useUserData('editeur');
  const myArticles = mockArticles.filter((a: Article) => a.auteur.id === '2');

  const stats = [
    { label: 'Mes articles', value: myArticles.length, icon: FileText, gradient: 'from-blue-500 to-blue-600' },
    { label: 'Total vues', value: '1,234', icon: Eye, gradient: 'from-green-500 to-green-600' },
    { label: 'En tendance', value: '2', icon: TrendingUp, gradient: 'from-purple-500 to-purple-600' }
  ];

  return (
    <DashboardLayout role="editeur" userName={fullName} userAvatar={avatar}>
      <div>
        {/* Header - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold mb-2">
            <AnimatedText text="Tableau de bord Éditeur" className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent" />
          </h1>
          <p className="text-gray-600 text-lg">Gérez vos articles et publications</p>
        </motion.div>

        {/* Stats - Enhanced */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-6 mb-10"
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
                        {typeof stat.value === 'string' && stat.value.includes(',') ? (
                          <AnimatedCounter end={parseInt(stat.value.replace(',', ''))} duration={2} />
                        ) : (
                          <AnimatedCounter end={typeof stat.value === 'number' ? stat.value : parseInt(stat.value)} duration={2} />
                        )}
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

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Mes articles récents - Enhanced */}
          <Card className="border-0 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
              Mes articles récents
            </h2>
            <div className="space-y-3">
              {myArticles.map((article, index) => (
                <motion.div 
                  key={article.id} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-transparent rounded-2xl hover:from-red-50 hover:shadow-md transition-all group"
                >
                  <div className="flex-1">
                    <Link to={`/dashboard/editeur/mes-articles/${article.id}`} className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                      {article.titre}
                    </Link>
                    <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatDateCourt(article.datePublication)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {article.vues}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${
                    article.statut === 'publie' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {article.statut}
                  </span>
                </motion.div>
              ))}
            </div>
            <Link to="/dashboard/editeur/mes-articles" className="flex items-center justify-center gap-2 mt-6 text-red-600 font-bold hover:text-red-700 p-3 bg-red-50 rounded-xl hover:bg-red-100 transition-all">
              Voir tous mes articles →
            </Link>
          </Card>

          {/* Activité récente - Enhanced */}
          <Card className="border-0 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-500 rounded-full"></div>
              Activité récente
            </h2>
            <div className="space-y-5">
              {[
                { label: 'Article publié', time: 'Il y a 2 heures', color: 'green' },
                { label: 'Article modifié', time: 'Il y a 5 heures', color: 'blue' },
                { label: 'Brouillon enregistré', time: 'Hier', color: 'yellow' }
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

export default DashboardEditeur;
