import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Package, User as UserIcon } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <nav className="bg-surface-container-low border-b border-outline-variant sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="flex items-center group">
                <div className="p-2 rounded-xl bg-primary-container group-hover:bg-primary transition-colors duration-300">
                  <Package className="h-6 w-6 text-on-primary-container group-hover:text-on-primary" />
                </div>
                <span className="ml-3 text-xl font-bold text-on-surface tracking-tight">Teste RS</span>
              </Link>
            </div>
            {isAuthenticated && (
              <div className="flex items-center space-x-2">
                <div className="hidden sm:flex items-center px-4 py-1.5 rounded-full bg-surface-container-high border border-outline-variant">
                  <UserIcon className="h-4 w-4 text-secondary mr-2" />
                  <span className="text-sm font-medium text-on-surface">{user?.username}</span>
                  <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] bg-secondary-container text-on-secondary-container font-bold uppercase tracking-wider">
                    {user?.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full text-on-surface-variant hover:bg-error-container hover:text-on-error-container transition-all duration-200"
                  title="Sair"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 w-full animate-in fade-in duration-500">
        {children}
      </main>

      <footer className="bg-surface-container-lowest border-t border-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-sm text-on-surface-variant">
          <p>© {new Date().getFullYear()} Teste Técnico - Gestão de Produtos</p>
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 rounded-full bg-surface-container border border-outline-variant">v1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
