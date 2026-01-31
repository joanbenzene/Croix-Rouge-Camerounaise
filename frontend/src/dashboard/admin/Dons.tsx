import { motion } from 'framer-motion';
import { Search, Heart, TrendingUp, Calendar } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import { mockDons } from '../../utils/mockData';
import { formatDateCourt, formatMontant } from '../../utils/helpers';
import Badge from '../../components/Badge';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Dons = () => {
  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div>
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Dons</h1>
          <p className="text-gray-600 text-lg">Gérez les dons reçus</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {[
            { label: 'Total des dons', value: formatMontant(12500000, 'XAF'), icon: Heart, gradient: 'from-red-500 to-red-600' },
            { label: 'Nombre de dons', value: '234', icon: TrendingUp, gradient: 'from-blue-500 to-blue-600' },
            { label: 'Dons ce mois', value: formatMontant(1500000, 'XAF'), icon: Calendar, gradient: 'from-green-500 to-green-600' }
          ].map((stat, i) => (
            <motion.div key={i} variants={fadeInUp} whileHover={{ y: -8 }}>
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                    <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="mb-8 border-0 shadow-xl">
            <Input
              type="text"
              placeholder="Rechercher un don..."
              icon={<Search className="w-5 h-5" />}
            />
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card padding={false} className="border-0 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Donateur</th>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Montant</th>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Type</th>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Statut</th>
                    <th className="px-6 py-5 text-left text-sm font-bold text-gray-900">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockDons.map((don: any, index: number) => (
                    <motion.tr 
                      key={don.id} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gradient-to-r hover:from-red-50 hover:to-transparent transition-all"
                    >
                      <td className="px-6 py-5 font-medium">
                        {don.anonyme ? '🔒 Anonyme' : `${don.donateur?.prenom} ${don.donateur?.nom}`}
                      </td>
                      <td className="px-6 py-5 font-bold text-red-600 text-lg">
                        {formatMontant(don.montant, don.devise)}
                      </td>
                      <td className="px-6 py-5 capitalize text-gray-700">{don.type}</td>
                      <td className="px-6 py-5">
                        <Badge variant={don.statut === 'reussi' ? 'success' : don.statut === 'en_attente' ? 'warning' : 'danger'}>
                          {don.statut}
                        </Badge>
                      </td>
                      <td className="px-6 py-5 text-gray-600">{formatDateCourt(don.date)}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Dons;
