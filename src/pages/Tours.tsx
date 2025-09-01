import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Ticket } from 'lucide-react';

const Tours = () => {
  const upcomingShows = [
    {
      date: "15 Mars 2024",
      venue: "Palais de la Culture",
      city: "Bamako, Mali",
      time: "20:00",
      status: "available"
    },
    {
      date: "22 Mars 2024",
      venue: "Zénith",
      city: "Paris, France",
      time: "21:00",
      status: "sold-out"
    },
    {
      date: "5 Avril 2024",
      venue: "Royal Festival Hall",
      city: "Londres, UK",
      time: "19:30",
      status: "available"
    },
    {
      date: "12 Avril 2024",
      venue: "Apollo Theater",
      city: "New York, USA",
      time: "20:00",
      status: "available"
    },
    {
      date: "20 Avril 2024",
      venue: "Olympia",
      city: "Paris, France",
      time: "20:30",
      status: "few-left"
    },
    {
      date: "28 Avril 2024",
      venue: "Palais des Congrès",
      city: "Abidjan, Côte d'Ivoire",
      time: "19:00",
      status: "available"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sold-out':
        return 'bg-red-500 text-white';
      case 'few-left':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-green-500 text-white';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sold-out':
        return 'COMPLET';
      case 'few-left':
        return 'DERNIÈRES PLACES';
      default:
        return 'DISPONIBLE';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16"
    >
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-yellow-600">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-black"
          >
            DATES DE TOURNÉE
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black/80"
          >
            Retrouvez-moi en concert dans le monde entier
          </motion.p>
        </div>
      </section>

      {/* Tour Dates */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-6">
            {upcomingShows.map((show, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-900 rounded-2xl p-6 hover:bg-gray-800 transition-all duration-300 border border-gray-700 hover:border-yellow-500"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex items-center text-yellow-400">
                        <Calendar className="mr-2" size={20} />
                        <span className="font-semibold">{show.date}</span>
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Clock className="mr-2" size={16} />
                        <span>{show.time}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {show.venue}
                    </h3>
                    <div className="flex items-center text-gray-400">
                      <MapPin className="mr-2" size={16} />
                      <span>{show.city}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(show.status)}`}>
                      {getStatusText(show.status)}
                    </span>
                    {show.status !== 'sold-out' && (
                      <button className="flex items-center px-6 py-3 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105">
                        <Ticket className="mr-2" size={16} />
                        Billets
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-yellow-500 to-red-500 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-black mb-4">
                Vous voulez m'inviter pour un concert ?
              </h3>
              <p className="text-black/80 mb-6">
                Contactez mon équipe pour organiser un spectacle inoubliable
              </p>
              <a
                href="/bookings"
                className="inline-flex items-center px-8 py-4 bg-black text-yellow-400 font-semibold rounded-full hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
              >
                Demander un Devis
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Tours;