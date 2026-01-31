import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import HomePage from './pages-publiques/HomePage';
import APropos from './pages-publiques/APropos';
import Services from './pages-publiques/Services';
import Blog from './pages-publiques/Blog';
import BlogDetail from './pages-publiques/BlogDetail';
import ArticleDetail from './pages-publiques/ArticleDetail';
import Formations from './pages-publiques/Formations';
import FormationDetail from './pages-publiques/FormationDetail';
import Login from './pages-publiques/Login';
import Register from './pages-publiques/Register';
import ResetPassword from './pages-publiques/ResetPassword';
import NouveauDon from './pages-publiques/NouveauDon';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Dashboard Admin
import DashboardAdmin from './dashboard/admin/DashboardAdmin';
import Statistiques from './dashboard/admin/Statistiques';
import Utilisateurs from './dashboard/admin/Utilisateurs';
import Articles from './dashboard/admin/Articles';
import Support from './dashboard/admin/Support';
import FormationsAdmin from './dashboard/admin/Formations';
import Campagnes from './dashboard/admin/Campagnes';
import Publications from './dashboard/admin/Publications';
import Dons from './dashboard/admin/Dons';
import Logs from './dashboard/admin/Logs';
import Parametres from './dashboard/admin/Parametres';
import TemoignagesAdmin from './dashboard/admin/Temoignages';
import NouvelArticle from './dashboard/admin/NouvelArticle';
import ModifierArticle from './dashboard/admin/ModifierArticle';

// Dashboard Support
import DashboardSupport from './dashboard/support/DashboardSupport';
import Demandes from './dashboard/support/Demandes';
import Temoignages from './dashboard/support/Temoignages';

// Dashboard Editeur
import DashboardEditeur from './dashboard/editeur/DashboardEditeur';
import MesArticles from './dashboard/editeur/MesArticles';
import CreerArticle from './dashboard/editeur/CreerArticle';

// Page commune
import CreerArticleCommun from './dashboard/CreerArticleCommun';

import './App.css';

function App() {
  // Composant pour scroller vers le haut à chaque changement de route
  const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);

    return null;
  };

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Routes publiques avec Header et Footer */}
          <Route path="/" element={
                <HomePage />
          } />
          <Route path="/a-propos" element={
                <APropos />
          } />
          <Route path="/services" element={
                <Services />
          } />
          <Route path="/blog" element={
                <Blog />
          } />
          <Route path="/blog/:id" element={
                <BlogDetail />
          } />
          <Route path="/article/:id" element={
                <ArticleDetail />
          } />
          <Route path="/formations" element={
                <Formations />
          } />
          <Route path="/formations/:id" element={
                <FormationDetail />
          } />
          <Route path="/faire-un-don" element={<NouveauDon />} />

          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Routes Dashboard Admin - Protected */}
          <Route path="/dashboard/admin" element={<ProtectedRoute requiredRole="admin"><DashboardAdmin /></ProtectedRoute>} />
          <Route path="/dashboard/admin/statistiques" element={<ProtectedRoute requiredRole="admin"><Statistiques /></ProtectedRoute>} />
          <Route path="/dashboard/admin/utilisateurs" element={<ProtectedRoute requiredRole="admin"><Utilisateurs /></ProtectedRoute>} />
          <Route path="/dashboard/admin/articles" element={<ProtectedRoute requiredRole="admin"><Articles /></ProtectedRoute>} />
          <Route path="/dashboard/admin/articles/nouvel-article" element={<ProtectedRoute requiredRole="admin"><NouvelArticle /></ProtectedRoute>} />
          <Route path="/dashboard/admin/articles/modifier" element={<ProtectedRoute requiredRole="admin"><ModifierArticle /></ProtectedRoute>} />
          <Route path="/dashboard/admin/support" element={<ProtectedRoute requiredRole="admin"><Support /></ProtectedRoute>} />
          <Route path="/dashboard/admin/formations" element={<ProtectedRoute requiredRole="admin"><FormationsAdmin /></ProtectedRoute>} />
          <Route path="/dashboard/admin/campagnes" element={<ProtectedRoute requiredRole="admin"><Campagnes /></ProtectedRoute>} />
          <Route path="/dashboard/admin/publications" element={<ProtectedRoute requiredRole="admin"><Publications /></ProtectedRoute>} />
          <Route path="/dashboard/admin/temoignages" element={<ProtectedRoute requiredRole="admin"><TemoignagesAdmin /></ProtectedRoute>} />
          <Route path="/dashboard/admin/dons" element={<ProtectedRoute requiredRole="admin"><Dons /></ProtectedRoute>} />
          <Route path="/dashboard/admin/logs" element={<ProtectedRoute requiredRole="admin"><Logs /></ProtectedRoute>} />
          <Route path="/dashboard/admin/parametres" element={<ProtectedRoute requiredRole="admin"><Parametres /></ProtectedRoute>} />

          {/* Routes Dashboard Support - Protected */}
          <Route path="/dashboard/support" element={<ProtectedRoute requiredRole="support"><DashboardSupport /></ProtectedRoute>} />
          <Route path="/dashboard/support/demandes" element={<ProtectedRoute requiredRole="support"><Demandes /></ProtectedRoute>} />
          <Route path="/dashboard/support/temoignages" element={<ProtectedRoute requiredRole="support"><Temoignages /></ProtectedRoute>} />

          {/* Routes communes aux dashboards - Protected */}
          <Route path="/dashboard/creer-article" element={<ProtectedRoute><CreerArticleCommun /></ProtectedRoute>} />

          {/* Routes Dashboard Editeur - Protected */}
          <Route path="/dashboard/editeur" element={<ProtectedRoute requiredRole="editeur"><DashboardEditeur /></ProtectedRoute>} />
          <Route path="/dashboard/editeur/articles" element={<ProtectedRoute requiredRole="editeur"><MesArticles /></ProtectedRoute>} />
          <Route path="/dashboard/editeur/creer-article" element={<ProtectedRoute requiredRole="editeur"><CreerArticle /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
