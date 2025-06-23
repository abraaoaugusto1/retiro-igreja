import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Church } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-primary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Church className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-primary-800">Retiro União Jovem</span>
            </Link>
            
            <nav className="hidden md:flex space-x-8">
              <Link
                to="/"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/') 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-neutral-600 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Início</span>
              </Link>
              <Link
                to="/registro"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/registro') 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-neutral-600 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                <User className="h-4 w-4" />
                <span>Inscrição</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-primary-100 shadow-lg">
        <div className="flex justify-around py-2">
          <Link
            to="/"
            className={`flex flex-col items-center p-2 rounded-lg ${
              isActive('/') ? 'text-primary-600' : 'text-neutral-500'
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs mt-1">Início</span>
          </Link>
          <Link
            to="/registro"
            className={`flex flex-col items-center p-2 rounded-lg ${
              isActive('/registro') ? 'text-primary-600' : 'text-neutral-500'
            }`}
          >
            <User className="h-5 w-5" />
            <span className="text-xs mt-1">Inscrição</span>
          </Link>
        </div>
      </nav>

      {/* Footer */}
      <footer className="bg-primary-800 text-white py-8 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Church className="h-6 w-6" />
              <span className="text-lg font-semibold">Igreja ADPR</span>
            </div>
            <p className="text-primary-200 text-sm">
              © 2025 Igreja ADPR. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;