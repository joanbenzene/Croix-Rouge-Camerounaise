import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, XCircle, MessageSquare, Star } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { mockTemoignages } from '../../utils/mockData';
import { formatDateCourt } from '../../utils/helpers';

const cardVariant = {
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

const Temoignages = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState<string>('tous');

  const filteredTemoignages = mockTemoignages.filter((temoignage: any) => {
    const matchesSearch = temoignage.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          temoignage.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = filterStatut === 'tous' || 
                         (filterStatut === 'publie' && temoignage.statut === 'approuve') ||
                         (filterStatut === 'en_attente' && temoignage.statut === 'en_attente');
    return matchesSearch && matchesStatut;
  });

  const handleApprouver = (id: number) => {
    console.log('Témoignage approuvé:', id);
  };

  const handleRejeter = (id: number) => {
    console.log('Témoignage rejeté:', id);
  };

  return (
    <DashboardLayout role="support" userName="Marie Essono">
      <div>
        {/* Header - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Témoignages</h1>
          <p className="text-gray-600 text-lg">Modérez les témoignages des utilisateurs</p>
        </motion.div>

        {/* Stats Cards - Enhanced */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Total témoignages</p>
                  <p className="text-4xl font-bold text-gray-900">{mockTemoignages.length}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Publiés</p>
                  <p className="text-4xl font-bold text-green-600">
                    {mockTemoignages.filter((t: any) => t.statut === 'approuve').length}
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
          <motion.div variants={cardVariant} whileHover={{ y: -5, scale: 1.02 }}>
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">En attente</p>
                  <p className="text-4xl font-bold text-yellow-600">
                    {mockTemoignages.filter((t: any) => t.statut === 'en_attente').length}
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Star className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Filters - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="mb-8 border-0 shadow-xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Rechercher un témoignage..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-5 h-5" />}
                />
              </div>
              <select
                value={filterStatut}
                onChange={(e) => setFilterStatut(e.target.value)}
                className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent font-medium"
                aria-label="Filtrer par statut"
              >
                <option value="tous">Tous</option>
                <option value="publie">Publiés</option>
                <option value="en_attente">En attente</option>
              </select>
            </div>
          </Card>
        </motion.div>

        {/* Témoignages List - Enhanced */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          {filteredTemoignages.map((temoignage: any) => (
            <motion.div
              key={temoignage.id}
              variants={cardVariant}
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-bold text-xl text-gray-900 group-hover:text-red-600 transition-colors">{temoignage.nom}</h3>
                      <Badge variant={temoignage.statut === 'approuve' ? 'success' : 'warning'}>
                        {temoignage.statut === 'approuve' ? 'Publié' : 'En attente'}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">{temoignage.message}</p>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <span className="flex items-center gap-1.5">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="font-semibold">{temoignage.note}/5</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        📅 {formatDateCourt(temoignage.date)}
                      </span>
                    </div>
                  </div>
                </div>
                {temoignage.statut !== 'approuve' && (
                  <div className="flex gap-3 pt-4 border-t">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleApprouver(Number(temoignage.id))}
                        className="shadow-sm"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approuver
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:bg-red-50 border-red-200 shadow-sm"
                        onClick={() => handleRejeter(Number(temoignage.id))}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Rejeter
                      </Button>
                    </motion.div>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State - Enhanced */}
        {filteredTemoignages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="text-center py-16 border-0 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-600 text-lg">Aucun témoignage trouvé</p>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Temoignages;
