import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Music, Video } from 'lucide-react';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('music');

  const musicProjects = [
    {
      title: "Nouveau Single 2024",
      description: "Le dernier hit qui fait danser toute l'Afrique",
      image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
      link: "https://youtu.be/OnVG5nwy7Pg?si=2vyOtJyeiTz0_0L5"
    },
    {
      title: "Album Kora Moderne",
      description: "Fusion traditionnelle et moderne",
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
      link: "#"
    },
    {
      title: "Collaborations Internationales",
      description: "Projets avec des artistes du monde entier",
      image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
      link: "#"
    }
  ];

  const videos = [
    {
      title: "Hit Single 2024",
      views: "2.5M vues",
      url: "https://youtu.be/OnVG5nwy7Pg?si=2vyOtJyeiTz0_0L5",
      thumbnail: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg"
    },
    {
      title: "Clip Populaire #1",
      views: "1.8M vues",
      url: "https://youtu.be/Az0-gkBzRyU?si=a2nWvVQLSPmklNkT",
      thumbnail: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg"
    },
    {
      title: "Clip Populaire #2",
      views: "1.2M vues",
      url: "https://youtu.be/Kmmi6AEoTho?si=EFgqnEw7BwW0l5SU",
      thumbnail: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg"
    },
    {
      title: "Clip Populaire #3",
      views: "950K vues",
      url: "https://youtu.be/zqNa9hVOFnQ?si=OqwK_N8Ljt5XHcze",
      thumbnail: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg"
    },
    {
      title: "Clip Populaire #4",
      views: "800K vues",
      url: "https://youtu.be/S8iBxcdp7R4?si=1KhC8NerCbrWZq-c",
      thumbnail: "https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16"
    >
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-yellow-600 to-red-600">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-black"
          >
            MES PROJETS
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black/80"
          >
            Découvrez ma musique et mes vidéos
          </motion.p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center space-x-8">
            <button
              onClick={() => setActiveTab('music')}
              className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'music'
                  ? 'bg-yellow-500 text-black'
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              <Music className="mr-2" size={20} />
              Musique
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'videos'
                  ? 'bg-yellow-500 text-black'
                  : 'text-white hover:text-yellow-400'
              }`}
            >
              <Video className="mr-2" size={20} />
              Vidéos
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          {activeTab === 'music' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {musicProjects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-gray-800 hover:bg-gray-700 transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-yellow-400">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
                    >
                      <Play className="mr-2" size={16} />
                      Écouter
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'videos' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {videos.map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-gray-800 hover:bg-gray-700 transition-all duration-300"
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2 text-yellow-400">
                      {video.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">{video.views}</p>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
                    >
                      <Play className="mr-2" size={16} />
                      Regarder
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Projects;