import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home as HomeIcon, Menu, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed w-full top-0 z-50 glass font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <HomeIcon className="h-8 w-8 text-cognac" />
            <span className="font-serif text-2xl font-bold text-earth">Gravity</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/properties" className="text-earth hover:text-cognac transition-colors font-medium">Properties</Link>
            <Link to="/about" className="text-earth hover:text-cognac transition-colors font-medium">About</Link>
            <Link to="/contact" className="text-earth hover:text-cognac transition-colors font-medium">Contact</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="flex items-center space-x-1 text-earth hover:text-cognac">
                  <User className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
                <button onClick={logout} className="text-red-500 hover:text-red-700 flex items-center">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-cognac hover:bg-earth text-white px-6 py-2 rounded-full transition-all duration-300 font-medium">
                Sign In
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button className="text-earth hover:text-cognac">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
