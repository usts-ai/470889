import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Integration de Themes Shopify',
      description: 'Themes personnalises adaptes a l\'identite visuelle de vos clientes, crees avec soin pour mettre en valeur leurs produits.',
      icon: '🎨',
      color: 'from-[#98FF98] to-[#ADD8E6]',
    },
    {
      title: 'Gestion de Catalogues',
      description: 'Mise en place et optimisation de catalogues produits (20 a 100 produits) avec descriptions productives et images haute qualite.',
      icon: '📦',
      color: 'from-[#ADD8E6] to-[#E6E6FA]',
    },
    {
      title: 'Formation & Accompagnement',
      description: 'Formation complete a l\'utilisation de la plateforme Shopify pour permettre a vos clientes de gerer leur boutique en toute autonomie.',
      icon: '🎓',
      color: 'from-[#E6E6FA] to-[#98FF98]',
    },
    {
      title: 'Optimisation SEO',
      description: 'Integration de fonctionnalites SEO avancees pour optimiser la visibilite des sites sur les moteurs de recherche.',
      icon: '🚀',
      color: 'from-[#98FF98] to-[#E6E6FA]',
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-32 bg-white/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Nos <span className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des solutions completes pour creer des boutiques en ligne exceptionnelles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-3xl mb-4 group-hover:shadow-lg`}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
