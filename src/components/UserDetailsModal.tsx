import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Music, Star } from 'lucide-react';

interface UserDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UserData) => void;
}

interface UserData {
  name: string;
  email: string;
  phone: string;
  country: string;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    phone: '',
    country: ''
  });

  const countries = [
    'Mali', 'France', 'Sénégal', 'Côte d\'Ivoire', 'Burkina Faso', 'Niger', 'Guinée',
    'Canada', 'États-Unis', 'Belgique', 'Suisse', 'Allemagne', 'Royaume-Uni',
    'Espagne', 'Italie', 'Maroc', 'Algérie', 'Tunisie', 'Cameroun', 'Gabon',
    'République Démocratique du Congo', 'Autre'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-3xl p-8 max-w-md w-full relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-4 left-4">
              <Music className="w-16 h-16 text-yellow-400" />
            </div>
            <div className="absolute bottom-4 right-4">
              <Star className="w-12 h-12 text-yellow-400" />
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors duration-200"
          >
            <X size={24} />
          </button>

          {/* Header */}
          <div className="text-center mb-8 relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Music className="w-8 h-8 text-black" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Bienvenue dans l'Univers de
            </h2>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
              SIDIKI DIABATÉ
            </h3>
            <p className="text-gray-300 mt-3">
              Rejoignez la communauté et soyez les premiers informés des nouveautés !
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Votre nom complet"
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Votre adresse email"
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
              />
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Numéro de téléphone (optionnel)"
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
              />
            </div>

            <div>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
              >
                <option value="">Sélectionnez votre pays</option>
                {countries.map((country) => (
                  <option key={country} value={country} className="bg-gray-800">
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold rounded-xl hover:from-yellow-400 hover:to-red-400 transition-all duration-300 shadow-lg"
            >
              Rejoindre la Communauté
            </motion.button>
          </form>

          {/* Benefits */}
          <div className="mt-6 text-center relative z-10">
            <p className="text-xs text-gray-400 mb-3">En vous inscrivant, vous recevrez :</p>
            <div className="flex justify-center space-x-4 text-xs text-gray-300">
              <span>🎵 Nouveautés en avant-première</span>
              <span>🎫 Accès prioritaire aux billets</span>
              <span>🎁 Offres exclusives</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UserDetailsModal;