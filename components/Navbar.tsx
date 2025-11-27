import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';
import { loginUser } from '../services/mockBackend';
import { Menu, X, User as UserIcon, LogOut, Shield } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  setUser: (user: User | null) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, setUser }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('user@example.com');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const loggedInUser = await loginUser(email);
    if (loggedInUser) {
      setUser(loggedInUser);
      setShowLogin(false);
    } else {
      alert('User not found. Try "user@example.com" or "admin@example.com"');
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
               <span className="text-2xl font-bold text-blue-600">TravelGenie</span>
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link to="/flights" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Flights</Link>
              <Link to="/hotels" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Hotels</Link>
              <Link to="/tours" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Tours</Link>
            </div>
          </div>

          <div className="flex items-center">
            {user ? (
              <div className="hidden md:flex items-center space-x-4">
                 {user.role === UserRole.ADMIN && (
                   <Link to="/admin" className="text-gray-600 hover:text-blue-600 flex items-center">
                     <Shield className="w-4 h-4 mr-1"/> Admin
                   </Link>
                 )}
                 <Link to="/profile" className="text-gray-600 hover:text-blue-600 flex items-center">
                   <UserIcon className="w-4 h-4 mr-1"/> Profile
                 </Link>
                 <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 flex items-center">
                   <LogOut className="w-4 h-4 mr-1"/> Logout
                 </button>
                 <span className="text-sm font-semibold text-blue-600 ml-2">Hi, {user.name}</span>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <button onClick={() => setShowLogin(true)} className="text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-md text-sm font-medium">Log In</button>
                <button onClick={() => setShowLogin(true)} className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium">Sign Up</button>
              </div>
            )}

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-500 hover:text-gray-700 focus:outline-none">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/flights" className="block text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium">Flights</Link>
            <Link to="/hotels" className="block text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium">Hotels</Link>
            <Link to="/tours" className="block text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium">Tours</Link>
            {!user ? (
              <button onClick={() => { setShowLogin(true); setIsMenuOpen(false); }} className="w-full text-left text-blue-600 font-medium px-3 py-2">Log In</button>
            ) : (
              <>
                 <Link to="/profile" className="block text-gray-700 px-3 py-2">Profile</Link>
                 {user.role === UserRole.ADMIN && <Link to="/admin" className="block text-gray-700 px-3 py-2">Admin Dashboard</Link>}
                 <button onClick={handleLogout} className="w-full text-left text-red-600 px-3 py-2">Logout</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Log In</h2>
              <button onClick={() => setShowLogin(false)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                  placeholder="user@example.com"
                />
              </div>
              <p className="text-xs text-gray-500">
                Hint: Use <b>user@example.com</b> for User, <b>admin@example.com</b> for Admin.
              </p>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
                Log In
              </button>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
