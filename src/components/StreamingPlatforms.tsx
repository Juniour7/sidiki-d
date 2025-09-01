import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Music, Play } from 'lucide-react';

const StreamingPlatforms = () => {
  const platforms = [
    {
      name: 'Spotify',
      url: 'https://open.spotify.com/artist/0oE0xuaxLIFsUlhHflXipU?si=vSuYSIknQ72Mi8ToZ0nzdA',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-400'
    },
    {
      name: 'Apple Music',
      url: 'https://music.apple.com/ie/artist/sidiki-diabat%C3%A9/590560423',
      color: 'bg-gray-800',
      hoverColor: 'hover:bg-gray-700'
    },
    {
      name: 'Deezer',
      url: 'https://www.deezer.com/en/album/665982541',
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-400'
    },
    {
      name: 'Amazon Music',
      url: 'https://music.amazon.fr/albums/B0DM2P6KV2?',
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-500'
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@sidikidiabateoff',
      color: 'bg-red-600',
      hoverColor: 'hover:bg-red-500'
    },
    {
      name: 'BoomPlay',
      url: '#',
      color: 'bg-purple-600',
      hoverColor: 'hover:bg-purple-500'
    }
  ];

  const socialMedia = [
    {
      name: 'Instagram',
      url: 'https://instagram.com/sidiki_diabate_officiel',
      followers: '2.1M'
    },
    {
      name: 'TikTok',
      url: 'https://tiktok.com/@sidikibadiabateba',
      followers: '850K'
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/sidikidiabateofficiel',
      followers: '1.5M'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-yellow-400">
          Écoutez Ma Musique
        </h2>
        <p className="text-xl text-gray-300">
          Disponible sur toutes les plateformes de streaming
        </p>
      </motion.div>

      {/* Streaming Platforms */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
        {platforms.map((platform, index) => (
          <motion.a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${platform.color} ${platform.hoverColor} rounded-2xl p-6 text-center transition-all duration-300 group`}
          >
            <Music className="w-8 h-8 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
            <p className="font-semibold text-white">{platform.name}</p>
          </motion.a>
        ))}
      </div>

      {/* Social Media */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h3 className="text-2xl font-bold mb-8 text-yellow-400">
          Suivez-moi sur les Réseaux Sociaux
        </h3>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          {socialMedia.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 hover:bg-gray-700 rounded-xl p-6 transition-all duration-300 border border-gray-700 hover:border-yellow-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{social.name}</p>
                  <p className="text-yellow-400 text-sm">{social.followers} followers</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default StreamingPlatforms;