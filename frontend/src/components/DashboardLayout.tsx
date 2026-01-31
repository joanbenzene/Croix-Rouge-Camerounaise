import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  LayoutDashboard, BarChart3, Users, FileText, PenTool, 
  Headphones, GraduationCap, Megaphone, Heart, ScrollText, 
  Settings, LogOut, Menu, X, Bell, User, MessageSquare, Star, Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'admin' | 'editeur' | 'support';
  userName?: string;
  userAvatar?: string;
}

const DashboardLayout = ({ children, role, userName = 'Utilisateur', userAvatar }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const navigationItems = {
    admin: [
      { name: 'Tableau de bord', href: '/dashboard/admin', icon: LayoutDashboard },
      { name: 'Statistiques', href: '/dashboard/admin/statistiques', icon: BarChart3 },
      { name: 'Utilisateurs', href: '/dashboard/admin/utilisateurs', icon: Users },
      { name: 'Articles', href: '/dashboard/admin/articles', icon: FileText },
      { name: 'Editeurs', href: '/dashboard/admin/editeurs', icon: PenTool },
      { name: 'Support', href: '/dashboard/admin/support', icon: Headphones },
      { name: 'Formations', href: '/dashboard/admin/formations', icon: GraduationCap },
      { name: 'Campagnes', href: '/dashboard/admin/campagnes', icon: Target },
      { name: 'Publications', href: '/dashboard/admin/publications', icon: Megaphone },
      { name: 'Témoignages', href: '/dashboard/admin/temoignages', icon: Star },
      { name: 'Dons', href: '/dashboard/admin/dons', icon: Heart },
      { name: 'Logs', href: '/dashboard/admin/logs', icon: ScrollText },
      { name: 'Paramètres', href: '/dashboard/admin/parametres', icon: Settings },
    ],
    editeur: [
      { name: 'Tableau de bord', href: '/dashboard/editeur', icon: LayoutDashboard },
      { name: 'Mes articles', href: '/dashboard/editeur/articles', icon: FileText },
      { name: 'Créer un article', href: '/dashboard/editeur/creer-article', icon: PenTool },
    ],
    support: [
      { name: 'Tableau de bord', href: '/dashboard/support', icon: LayoutDashboard },
      { name: 'Demandes', href: '/dashboard/support/demandes', icon: MessageSquare },
      { name: 'Témoignages', href: '/dashboard/support/temoignages', icon: Star },
    ],
  };

  const navigation = navigationItems[role];
  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      {/* Sidebar Desktop */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } hidden lg:block`}
      >
        <div className="h-full w-64 bg-white dark:bg-gray-900 shadow-lg flex flex-col transition-colors duration-200">
          {/* Logo */}
            <div className="p-6 border-b dark:border-gray-800">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/images/logo.png" 
                alt="Croix-Rouge Camerounaise" 
                className="h-10 w-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-base font-bold text-gray-800 dark:text-white leading-tight">Croix-Rouge</span>
                <span className="text-xs font-bold text-gray-600 dark:text-gray-300">Camerounaise</span>
                <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">{role}</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        isActive(item.href)
                          ? 'bg-red-50 dark:bg-red-500/20 text-red-600 dark:text-red-300 font-medium'
                          : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User Profile */}
            <div className="p-4 border-t dark:border-gray-800">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center overflow-hidden">
                {userAvatar ? (
                  <img 
                    src={userAvatar} 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{userName}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 capitalize">{role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-red-600 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/20 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
              className="fixed top-0 left-0 z-50 h-screen w-64 bg-white dark:bg-gray-900 shadow-lg lg:hidden transition-colors duration-200"
            >
              <div className="h-full flex flex-col">
                {/* Logo with close button */}
                <div className="p-6 border-b dark:border-gray-800 flex items-center justify-between">
                  <Link to="/" className="flex items-center space-x-3">
                    <img 
                      src="/images/logo.png" 
                      alt="Croix-Rouge Camerounaise" 
                      className="h-10 w-10 object-contain"
                    />
                    <div>
                  <h2 className="font-bold text-gray-900 dark:text-white">Croix Rouge</h2>
                  <p className="text-xs text-gray-600 dark:text-gray-300 capitalize">{role}</p>
                    </div>
                  </Link>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                    aria-label="Fermer le menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto p-4">
                  <ul className="space-y-1">
                    {navigation.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.href}>
                          <Link
                            to={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                              isActive(item.href)
                              ? 'bg-red-50 dark:bg-red-500/20 text-red-600 dark:text-red-300 font-medium'
                              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            <span className="text-sm">{item.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* User Profile */}
                <div className="p-4 border-t dark:border-gray-800">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
                      {userAvatar ? (
                        <img 
                          src={userAvatar} 
                          alt="Avatar" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{userName}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">{role}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'lg:ml-64' : ''} transition-all`}>
        {/* Top Bar */}
        <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-30 transition-colors duration-200 border-b border-transparent dark:border-gray-800">
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                aria-label="Toggle sidebar"
              >
                <Menu className="w-6 h-6" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                aria-label="Ouvrir le menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                {navigation.find((item) => isActive(item.href))?.name || 'Dashboard'}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100" aria-label="Notifications">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full text-xs text-white flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
