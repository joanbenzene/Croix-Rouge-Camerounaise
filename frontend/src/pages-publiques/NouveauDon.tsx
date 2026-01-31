import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, User, CreditCard, Smartphone, Shield, Lock, ArrowLeft } from 'lucide-react';

const NouveauDon = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nomComplet: '',
    email: '',
    telephone: '',
    montant: '',
    typeDon: '',
    campagne: '',
    methodePaiement: ''
  });

  const montantsPredéfinis = [5000, 10000, 25000, 50000, 100000];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert('Don effectué avec succès ! Merci pour votre générosité.');
      navigate('/');
    }, 2000);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-4 px-4 md:px-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo.png" 
              alt="Croix-Rouge" 
              className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg p-1"
            />
            <span className="text-lg md:text-xl font-semibold">Croix-Rouge Cameroun</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 md:w-6 md:h-6" />
            <span className="text-lg md:text-xl font-semibold">Nouveau Don</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-12">
        {/* Back Button */}
        <button
          onClick={handleCancel}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour</span>
        </button>

        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Créer un Nouveau Don</h1>
          <p className="text-gray-600">Remplissez les informations ci-dessous pour enregistrer un nouveau don</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Informations du Donateur */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg md:text-xl font-semibold text-gray-800">Informations du Donateur</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Entrez le nom complet"
                    value={formData.nomComplet}
                    onChange={(e) => setFormData({ ...formData, nomComplet: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="email@exemple.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+237 6XX XXX XXX"
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Détails du Don */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <DollarSign className="w-5 h-5 text-yellow-600" />
                <h2 className="text-lg md:text-xl font-semibold text-gray-800">Détails du Don</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Montant du don <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="Entrez le montant en FCFA"
                      value={formData.montant}
                      onChange={(e) => setFormData({ ...formData, montant: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all pr-16"
                      required
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-600 font-semibold">FCFA</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Ou choisissez un montant prédéfini :</p>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {montantsPredéfinis.map((montant) => (
                      <button
                        key={montant}
                        type="button"
                        onClick={() => setFormData({ ...formData, montant: montant.toString() })}
                        className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                          formData.montant === montant.toString()
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {new Intl.NumberFormat('fr-FR').format(montant)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type de don</label>
                  <select
                    value={formData.typeDon}
                    onChange={(e) => setFormData({ ...formData, typeDon: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                    aria-label="Type de don"
                  >
                    <option value="">Sélectionnez le type</option>
                    <option value="unique">Don unique</option>
                    <option value="mensuel">Don mensuel</option>
                    <option value="annuel">Don annuel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Campagne (optionnel)</label>
                  <select
                    value={formData.campagne}
                    onChange={(e) => setFormData({ ...formData, campagne: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                    aria-label="Campagne"
                  >
                    <option value="">Sélectionnez une campagne</option>
                    <option value="urgence">Urgence humanitaire</option>
                    <option value="sante">Santé et premiers secours</option>
                    <option value="education">Éducation</option>
                    <option value="alimentation">Aide alimentaire</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Mode de Paiement */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="w-5 h-5 text-green-600" />
              <h2 className="text-lg md:text-xl font-semibold text-gray-800">Mode de Paiement</h2>
            </div>
            <p className="text-sm text-gray-600 mb-6">Sélectionnez la méthode de paiement souhaitée</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Orange Money */}
              <motion.label
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.methodePaiement === 'orange'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-orange-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="methodePaiement"
                    value="orange"
                    checked={formData.methodePaiement === 'orange'}
                    onChange={(e) => setFormData({ ...formData, methodePaiement: e.target.value })}
                    className="w-5 h-5 text-orange-500"
                    aria-label="Orange Money"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">Orange Money</div>
                    <div className="text-sm text-gray-600">Paiement mobile sécurisé</div>
                  </div>
                </div>
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <Smartphone className="w-6 h-6" />
                </div>
              </motion.label>

              {/* MTN Mobile Money */}
              <motion.label
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.methodePaiement === 'mtn'
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-200 bg-white hover:border-yellow-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="methodePaiement"
                    value="mtn"
                    checked={formData.methodePaiement === 'mtn'}
                    onChange={(e) => setFormData({ ...formData, methodePaiement: e.target.value })}
                    className="w-5 h-5 text-yellow-500"
                    aria-label="MTN Mobile Money"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">MTN Mobile Money</div>
                    <div className="text-sm text-gray-600">Paiement instantané</div>
                  </div>
                </div>
                <div className="bg-yellow-500 text-white p-2 rounded-lg">
                  <Smartphone className="w-6 h-6" />
                </div>
              </motion.label>

              {/* Visa */}
              <motion.label
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.methodePaiement === 'visa'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="methodePaiement"
                    value="visa"
                    checked={formData.methodePaiement === 'visa'}
                    onChange={(e) => setFormData({ ...formData, methodePaiement: e.target.value })}
                    className="w-5 h-5 text-blue-500"
                    aria-label="Visa"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">Visa</div>
                    <div className="text-sm text-gray-600">Carte de crédit/débit</div>
                  </div>
                </div>
                <div className="bg-blue-600 text-white px-3 py-1 rounded-lg font-bold text-sm">
                  VISA
                </div>
              </motion.label>

              {/* Mastercard */}
              <motion.label
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.methodePaiement === 'mastercard'
                    ? 'border-pink-500 bg-pink-50'
                    : 'border-gray-200 bg-white hover:border-pink-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="methodePaiement"
                    value="mastercard"
                    checked={formData.methodePaiement === 'mastercard'}
                    onChange={(e) => setFormData({ ...formData, methodePaiement: e.target.value })}
                    className="w-5 h-5 text-pink-500"
                    aria-label="Mastercard"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">Mastercard</div>
                    <div className="text-sm text-gray-600">Carte internationale</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="w-8 h-8 bg-red-500 rounded-full opacity-80"></div>
                  <div className="w-8 h-8 bg-yellow-500 rounded-full opacity-80 -ml-4"></div>
                </div>
              </motion.label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="px-8 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Traitement...</span>
                </>
              ) : (
                <>
                  <DollarSign className="w-5 h-5" />
                  <span>Faire le Don</span>
                </>
              )}
            </button>
          </div>

          {/* Security Notice */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-600 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-600" />
              <span>Toutes les transactions sont sécurisées et cryptées</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-gray-600" />
              <span>Les informations de paiement ne sont pas stockées</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NouveauDon;

