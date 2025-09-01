import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Calendar, Users, DollarSign } from 'lucide-react';

const Bookings = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    eventType: '',
    location: '',
    date: '',
    expectedAttendees: '',
    budget: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16"
    >
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-yellow-600">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-black"
          >
            RÉSERVATIONS
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black/80"
          >
            Organisez un spectacle inoubliable avec Sidiki Diabaté
          </motion.p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-yellow-400 mb-8">
                Informations de Contact
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-yellow-400 mr-4" />
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <a href="mailto:team@koralover.fr" className="text-gray-300 hover:text-yellow-400 transition-colors">
                      team@koralover.fr
                    </a>
                  </div>
                </div>
                
                <div className="bg-gray-900 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-yellow-400 mb-4">
                    Types d'Événements
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Concerts et Festivals</li>
                    <li>• Événements Privés</li>
                    <li>• Mariages et Célébrations</li>
                    <li>• Événements Corporatifs</li>
                    <li>• Spectacles Culturels</li>
                  </ul>
                </div>

                <div className="bg-gray-900 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-yellow-400 mb-4">
                    Zones de Couverture
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Afrique</h4>
                      <ul className="space-y-1 text-sm">
                        <li>Mali</li>
                        <li>Sénégal</li>
                        <li>Côte d'Ivoire</li>
                        <li>Burkina Faso</li>
                        <li>Et plus...</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">International</h4>
                      <ul className="space-y-1 text-sm">
                        <li>France</li>
                        <li>Europe</li>
                        <li>Amérique du Nord</li>
                        <li>Autres continents</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-yellow-400 mb-8">
                Demande de Réservation
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Nom Complet *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Organisation
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="Nom de votre organisation"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Type d'Événement *
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500 transition-colors"
                  >
                    <option value="">Sélectionnez un type</option>
                    <option value="concert">Concert Public</option>
                    <option value="festival">Festival</option>
                    <option value="private">Événement Privé</option>
                    <option value="wedding">Mariage</option>
                    <option value="corporate">Événement Corporatif</option>
                    <option value="cultural">Spectacle Culturel</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Lieu *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="Ville, Pays"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Date Souhaitée *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Nombre d'Invités Attendus
                    </label>
                    <input
                      type="number"
                      name="expectedAttendees"
                      value={formData.expectedAttendees}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors"
                      placeholder="500"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Budget Estimé
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500 transition-colors"
                    >
                      <option value="">Sélectionnez une fourchette</option>
                      <option value="5k-10k">5 000€ - 10 000€</option>
                      <option value="10k-25k">10 000€ - 25 000€</option>
                      <option value="25k-50k">25 000€ - 50 000€</option>
                      <option value="50k+">50 000€+</option>
                      <option value="discuss">À discuter</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Message Détaillé
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors resize-none"
                    placeholder="Décrivez votre événement, vos attentes, et toute information importante..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-red-400 transition-all duration-300"
                >
                  Envoyer la Demande
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Bookings;