import React from 'react';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import UserDetailsModal from './components/UserDetailsModal';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Tours from './pages/Tours';
import Merch from './pages/Merch';
import Bookings from './pages/Bookings';

interface UserData {
  name: string;
  email: string;
  phone: string;
  country: string;
}

function App() {
  const [showModal, setShowModal] = useState(false);
  const [userRegistered, setUserRegistered] = useState(false);

  useEffect(() => {
    // Check if user has already registered
    const hasRegistered = localStorage.getItem('sidiki_user_registered');
    if (!hasRegistered) {
      // Show modal after a short delay for better UX
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setUserRegistered(true);
    }
  }, []);

  const handleUserSubmit = (userData: UserData) => {
    // Store user data (in a real app, this would be sent to a backend)
    localStorage.setItem('sidiki_user_data', JSON.stringify(userData));
    localStorage.setItem('sidiki_user_registered', 'true');
    setUserRegistered(true);
    setShowModal(false);
    
    // You could also send this data to your backend/CRM here
    console.log('User registered:', userData);
  };

  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-black text-white">
          <Navbar />
          <UserDetailsModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onSubmit={handleUserSubmit}
          />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projets" element={<Projects />} />
              <Route path="/dates" element={<Tours />} />
              <Route path="/merch" element={<Merch />} />
              <Route path="/bookings" element={<Bookings />} />
            </Routes>
          </AnimatePresence>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;