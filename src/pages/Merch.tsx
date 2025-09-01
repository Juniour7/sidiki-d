import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Plus } from 'lucide-react';
import { useCart, Product } from '../context/CartContext';

const Merch = () => {
  const { dispatch } = useCart();

  const products: Product[] = [
    {
      id: '1',
      name: "T-Shirt Signature Kora",
      price: 35,
      image: "https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg",
      rating: 5,
      reviews: 24
    },
    {
      id: '2',
      name: "Hoodie Tour 2024",
      price: 65,
      image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg",
      rating: 5,
      reviews: 18
    },
    {
      id: '3',
      name: "Casquette Brodée",
      price: 25,
      image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg",
      rating: 4,
      reviews: 12
    },
    {
      id: '4',
      name: "Poster Dédicacé",
      price: 20,
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
      rating: 5,
      reviews: 31
    },
    {
      id: '5',
      name: "Album Vinyle Collector",
      price: 45,
      image: "https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg",
      rating: 5,
      reviews: 42
    },
    {
      id: '6',
      name: "Tote Bag Kora Design",
      price: 15,
      image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
      rating: 4,
      reviews: 8
    }
  ];

  const addToCart = (product: Product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16"
    >
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-yellow-600">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-black"
          >
            BOUTIQUE OFFICIELLE
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black/80"
          >
            Produits exclusifs et articles de collection
          </motion.p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-900 rounded-2xl overflow-hidden hover:bg-gray-800 transition-all duration-300 border border-gray-700 hover:border-yellow-500"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm">{product.rating}</span>
                      <span className="text-gray-400 text-sm">({product.reviews})</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-yellow-400">
                      {product.price}€
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addToCart(product)}
                      className="flex items-center px-4 py-2 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-all duration-300"
                    >
                      <Plus className="mr-2" size={16} />
                      Ajouter
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 bg-gradient-to-r from-yellow-500 to-red-500 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-black mb-4">
              Restez Informé des Nouveautés
            </h3>
            <p className="text-black/80 mb-6">
              Soyez les premiers à découvrir nos nouveaux produits et offres exclusives
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 rounded-full text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button className="px-6 py-3 bg-black text-yellow-400 font-semibold rounded-full hover:bg-gray-900 transition-all duration-300">
                S'inscrire
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Merch;