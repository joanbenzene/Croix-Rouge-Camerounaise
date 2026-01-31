import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
    { name: 'Accueil', href: '/' },
    { name: 'À propos', href: '/a-propos' },
    { name: 'Services', href: '/services' },
    { name: 'Formations', href: '/formations' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
      }
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo CRC */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <img 
              src="/images/logo.png" 
              alt="Croix-Rouge Camerounaise" 
              className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold text-gray-800 leading-tight">Croix-Rouge</span>
              <span className="text-xs sm:text-sm font-bold text-gray-600">Camerounaise</span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center space-x-6">
            {menuItems.map((item) => (
              item.href.startsWith('#') ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-gray-700 hover:text-red-600 transition-colors font-medium cursor-pointer"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-gray-700 hover:text-red-600 transition-colors font-medium ${
                    isActive(item.href) ? 'text-red-600' : ''
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Boutons Dons */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            <Link to="/faire-un-don">
              <button className="px-4 lg:px-6 py-2 text-sm lg:text-base bg-red-600 text-white rounded font-semibold hover:bg-red-700 transition-colors">
                Dons
              </button>
            </Link>
          </div>

          {/* Menu Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile - Design Sophistiqué */}
        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Backdrop avec blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setMenuOpen(false)}
              />

              {/* Menu Panel */}
              <motion.div
                initial={{ opacity: 0, x: '100%' }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed top-0 right-0 h-full w-full max-w-sm bg-white/95 backdrop-blur-xl shadow-2xl z-50 lg:hidden border-l border-gray-200/50"
              >
                {/* Header du Menu */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100/50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                      <img
                        src="/images/logo.png"
                        alt="Croix-Rouge Camerounaise"
                        className="h-6 w-6 object-contain brightness-0 invert"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900">Croix-Rouge</span>
                      <span className="text-xs text-gray-600">Camerounaise</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMenuOpen(false)}
                    className="w-10 h-10 bg-gray-100 hover:bg-red-100 rounded-xl flex items-center justify-center transition-colors"
                    aria-label="Fermer le menu"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </motion.button>
                </div>

                {/* Navigation Menu */}
                <div className="flex-1 overflow-y-auto py-6">
                  <nav className="px-6">
                    <div className="space-y-2">
                      {menuItems.map((item, index) => (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          {item.href.startsWith('#') ? (
                            <a
                              href={item.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(item.href);
                                setMenuOpen(false);
                              }}
                              className="group flex items-center space-x-4 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100/50 transition-all duration-300 cursor-pointer border border-transparent hover:border-red-200/50"
                            >
                              <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-red-100 group-hover:to-red-200 rounded-xl flex items-center justify-center transition-all duration-300">
                                <div className="w-2 h-2 bg-gray-400 group-hover:bg-red-500 rounded-full"></div>
                              </div>
                              <div className="flex-1">
                                <span className="text-base font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                                  {item.name}
                                </span>
                                <div className="w-0 group-hover:w-full h-0.5 bg-red-500 rounded-full transition-all duration-300 mt-1"></div>
                              </div>
                            </a>
                          ) : (
                            <Link
                              to={item.href}
                              onClick={() => setMenuOpen(false)}
                              className={`group flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 border border-transparent hover:border-red-200/50 ${
                                isActive(item.href)
                                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                                  : 'hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100/50'
                              }`}
                            >
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                                isActive(item.href)
                                  ? 'bg-white/20'
                                  : 'bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-red-100 group-hover:to-red-200'
                              }`}>
                                <div className={`w-2 h-2 rounded-full ${
                                  isActive(item.href) ? 'bg-white' : 'bg-gray-400 group-hover:bg-red-500'
                                }`}></div>
                              </div>
                              <div className="flex-1">
                                <span className={`text-base font-medium transition-colors ${
                                  isActive(item.href) ? 'text-white' : 'text-gray-900 group-hover:text-red-600'
                                }`}>
                                  {item.name}
                                </span>
                                <div className={`w-0 group-hover:w-full h-0.5 rounded-full transition-all duration-300 mt-1 ${
                                  isActive(item.href) ? 'bg-white' : 'bg-red-500'
                                }`}></div>
                              </div>
                            </Link>
                          )}
                        </motion.div>
                      ))}
                    </div>

                    {/* Séparateur Élégant */}
                    <div className="my-8 relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <div className="bg-white px-4">
                          <div className="w-2 h-2 bg-gradient-to-br from-red-400 to-red-600 rounded-full"></div>
                        </div>
                      </div>
                    </div>

                    {/* Section Action */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="space-y-4"
                    >
                      <div className="text-center mb-6">
                        <h3 className="text-sm font-semibold text-gray-900 mb-2">Agissez avec nous</h3>
                        <p className="text-xs text-gray-600">Votre soutien fait la différence</p>
                      </div>

                      <Link to="/faire-un-don" onClick={() => setMenuOpen(false)}>
                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-6 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 group"
                        >
                          <Heart className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
                          <span>Faire un Don</span>
                        </motion.button>
                      </Link>

                      <div className="grid grid-cols-2 gap-3 mt-6">
                        <Link to="/formations" onClick={() => setMenuOpen(false)}>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-white border-2 border-gray-200 hover:border-red-300 text-gray-700 hover:text-red-600 py-3 px-4 rounded-xl font-medium transition-all duration-300 text-sm"
                          >
                            Formations
                          </motion.button>
                        </Link>
                        <Link to="/services" onClick={() => setMenuOpen(false)}>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-white border-2 border-gray-200 hover:border-red-300 text-gray-700 hover:text-red-600 py-3 px-4 rounded-xl font-medium transition-all duration-300 text-sm"
                          >
                            Services
                          </motion.button>
                        </Link>
                      </div>
                    </motion.div>
                  </nav>
                </div>

                {/* Footer du Menu */}
                <div className="border-t border-gray-100/50 p-6">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">Restons connectés</p>
                    <div className="flex justify-center space-x-4">
                      {['facebook', 'twitter', 'instagram'].map((social) => (
                        <motion.button
                          key={social}
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 bg-gray-100 hover:bg-red-100 rounded-lg flex items-center justify-center transition-colors"
                        >
                          <div className="w-2 h-2 bg-gray-400 hover:bg-red-500 rounded-full"></div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
