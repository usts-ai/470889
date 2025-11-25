import React from 'react';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: 'Boutique Cosmetiques Premium',
      category: 'E-commerce Beaute',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop',
      description: 'Site e-commerce elegant pour une marque de cosmetiques haut de gamme',
    },
    {
      title: 'Plateforme Bien-etre',
      category: 'Bien-etre & Sante',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop',
      description: 'Boutique en ligne dediee aux produits de bien-etre et de relaxation',
    },
    {
      title: 'Marque de Parfums',
      category: 'Luxe & Parfumerie',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=600&fit=crop',
      description: 'Experience shopping immersive pour une marque de parfums exclusifs',
    },
    {
      title: 'Boutique Soins Naturels',
      category: 'Cosmetiques Bio',
      image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&h=600&fit=crop',
      description: 'Site e-commerce pour une marque de cosmetiques naturels et bio',
    },
  ];

  return (
    <section id="portfolio" className="py-20 sm:py-32 bg-gradient-to-br from-[#F5F5F5] to-[#E6E6FA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Notre <span className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Decouvrez quelques-unes de nos realisations pour des professionnelles de la beaute
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 transform translate-y-0 group-hover:translate-y-0 transition-transform">
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-[#98FF98] text-sm font-semibold mb-2 block"
                >
                  {project.category}
                </motion.span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-white/90 text-sm sm:text-base">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
