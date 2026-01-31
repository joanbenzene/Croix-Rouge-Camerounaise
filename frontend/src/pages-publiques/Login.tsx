import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Shield, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simuler une connexion (à remplacer par une vraie API)
    setTimeout(() => {
      // Déterminer le rôle basé sur l'email (simulation)
      // Par défaut admin si aucun email n'est fourni
      let role: 'admin' | 'editeur' | 'support' = 'admin';
      if (formData.email.includes('editeur')) {
        role = 'editeur';
      } else if (formData.email.includes('support')) {
        role = 'support';
      }

      // Connexion via AuthContext (fonctionne même avec des champs vides)
      login(formData.email || 'guest@crc.cm', formData.password || 'password', role);
      
      setLoading(false);
      
      // Redirection vers le dashboard approprié
      const dashboardPath = role === 'admin' 
        ? '/dashboard/admin' 
        : role === 'editeur' 
          ? '/dashboard/editeur' 
          : '/dashboard/support';
      navigate(dashboardPath);
    }, 800);
  };

  const stats = [
    { number: '50K+', label: 'Bénévoles' },
    { number: '280+', label: 'Articles' },
    { number: '10M+', label: 'Bénéficiaires' }
  ];

  const principles = [
    'Humanité',
    'Impartialité',
    'Neutralité',
    'Indépendance',
    'Volontariat',
    'Unité',
    'Universalité'
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Welcome Section (Red Background) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-red-600 to-red-700 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-red-500 rounded-full opacity-30"></div>
        <div className="absolute top-24 right-32 w-20 h-20 bg-red-400 rounded-full opacity-20"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-red-800 rounded-full opacity-20"></div>
        <div className="absolute bottom-10 right-20 w-64 h-64 bg-red-500 rounded-full opacity-10"></div>

        <div className="relative z-10 flex flex-col justify-between p-12 w-full text-white">
          {/* Logo and Welcome */}
          <div className="space-y-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-2xl"
            >
              <img 
                src="/images/logo.png" 
                alt="CRC Logo" 
                className="w-20 h-20 object-contain"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-3"
            >
              <h1 className="text-5xl font-bold">Bienvenue</h1>
              <p className="text-xl text-red-100">Croix-Rouge Camerounaise</p>
            </motion.div>

            {/* Principles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2 text-red-50"
            >
              <p className="text-center leading-relaxed">
                {principles.slice(0, 3).join(' • ')}
              </p>
              <p className="text-center leading-relaxed">
                {principles.slice(3).join(' • ')}
              </p>
            </motion.div>
          </div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20"
              >
                <div className="text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-sm text-red-100">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-2 text-sm text-red-100"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span>Connexion sécurisée SSL</span>
            </div>
            <p>© 2025 Croix-Rouge Camerounaise • Tous droits réservés</p>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-gray-50">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo for mobile */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4">
              <img 
                src="/images/logo.png" 
                alt="CRC Logo" 
                className="w-16 h-16 object-contain"
              />
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Connexion</h2>
            <p className="text-gray-600">Connectez-vous à votre espace administrateur</p>
          </div>

          {/* Login Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-gray-50"
                    placeholder="admin@croixrougecm.org"

                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="block w-full pl-10 pr-24 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors bg-gray-50"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    {showPassword ? 'Masquer' : 'Voir'}
                  </button>
                </div>
              </div>

              {/* Remember me & Forgot password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Se souvenir de moi
                  </label>
                </div>
                <Link
                  to="/reset-password"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Mot de passe oublié ?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Connexion...</span>
                  </>
                ) : (
                  <>
                    <span>Se connecter</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Sign up link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Vous n'avez pas de compte ?{' '}
                <Link
                  to="/register"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Créer un compte
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>Version 1.0.0 • <Link to="/politique" className="hover:text-gray-700">Politique de confidentialité</Link></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;

