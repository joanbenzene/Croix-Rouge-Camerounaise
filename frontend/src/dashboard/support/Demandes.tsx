import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MessageSquare, User, Mail, Calendar } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import { mockDemandesSupport } from '../../utils/mockData';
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

const Demandes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState<string>('tous');
  const [selectedDemande, setSelectedDemande] = useState<any>(null);
  const [reponse, setReponse] = useState('');

  const filteredDemandes = mockDemandesSupport.filter(demande => {
    const matchesSearch = demande.sujet.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          demande.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = filterStatut === 'tous' || demande.statut === filterStatut;
    return matchesSearch && matchesStatut;
  });

  const handleRepondre = () => {
    console.log('Réponse:', reponse);
    setSelectedDemande(null);
    setReponse('');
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">Demandes de Support</h1>
          <p className="text-gray-600 text-lg">Gérez les demandes d'assistance des utilisateurs</p>
        </motion.div>

        {/* Filters - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8 border-0 shadow-xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Rechercher une demande..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  icon={<Search className="w-5 h-5" />}
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={filterStatut}
                  onChange={(e) => setFilterStatut(e.target.value)}
                  className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent font-medium"
                  aria-label="Filtrer par statut"
                >
                  <option value="tous">Tous les statuts</option>
                  <option value="en_attente">En attente</option>
                  <option value="en_cours">En cours</option>
                  <option value="resolue">Résolue</option>
                </select>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Demandes List - Enhanced */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5"
        >
          {filteredDemandes.map((demande: any) => (
            <motion.div
              key={demande.id}
              variants={cardVariant}
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">{demande.titre}</h3>
                      <Badge variant={
                        demande.statut === 'resolue' ? 'success' :
                        demande.statut === 'en_cours' ? 'info' : 'warning'
                      }>
                        {demande.statut}
                      </Badge>
                      <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                        demande.priorite === 'haute' ? 'bg-red-100 text-red-800' :
                        demande.priorite === 'moyenne' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {demande.priorite}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">{demande.message}</p>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {demande.demandeur.nom}
                      </span>
                      <span className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {demande.demandeur.email}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {formatDateCourt(demande.dateCreation)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-4 border-t">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setSelectedDemande(demande)}
                      className="shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Répondre
                    </Button>
                  </motion.div>
                  {demande.statut !== 'resolue' && (
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="outline" size="sm" className="shadow-sm">
                        Marquer comme résolue
                      </Button>
                    </motion.div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State - Enhanced */}
        {filteredDemandes.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="text-center py-16 border-0 shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <p className="text-gray-600 text-lg">Aucune demande trouvée</p>
            </Card>
          </motion.div>
        )}

        <Modal
          isOpen={!!selectedDemande}
          onClose={() => setSelectedDemande(null)}
          title={`Répondre à: ${selectedDemande?.sujet}`}
        >
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Message original:</p>
              <p className="text-gray-800">{selectedDemande?.message}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Votre réponse
              </label>
              <textarea
                value={reponse}
                onChange={(e) => setReponse(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={6}
                placeholder="Tapez votre réponse ici..."
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setSelectedDemande(null)}>
                Annuler
              </Button>
              <Button variant="primary" onClick={handleRepondre}>
                Envoyer la réponse
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Demandes;
