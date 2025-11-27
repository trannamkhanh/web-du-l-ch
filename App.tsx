import React, { useState, createContext } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Listing from './pages/Listing';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import HotelDetails from './pages/HotelDetails';
import TourDetails from './pages/TourDetails';
import ChatWidget from './components/ChatWidget';
import { User, ProductType } from './types';

// Create Auth Context
interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
});

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-900">
          <Navbar user={user} setUser={setUser} />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/flights" element={<Listing type={ProductType.FLIGHT} />} />
              <Route path="/hotels" element={<Listing type={ProductType.HOTEL} />} />
              <Route path="/tours" element={<Listing type={ProductType.TOUR} />} />
              
              <Route path="/hotels/:id" element={<HotelDetails />} />
              <Route path="/tours/:id" element={<TourDetails />} />

              <Route path="/checkout/:type/:id" element={<Checkout />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          <ChatWidget />
          <Footer />
        </div>
      </HashRouter>
    </AuthContext.Provider>
  );
};

export default App;
