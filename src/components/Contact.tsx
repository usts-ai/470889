import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-32 bg-white/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Rejoignez-nous en tant que <span className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">Partenaire</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nous recherchons un developpeur freelance passionne pour collaborer sur des projets Shopify
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Pourquoi nous rejoindre ?</h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#98FF98] text-xl mr-3">✓</span>
                    <span>Collaboration reguliere sur des projets variés</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#98FF98] text-xl mr-3">✓</span>
                    <span>Projets premium dans l'univers de la beaute et du bien-etre</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#98FF98] text-xl mr-3">✓</span>
                    <span>Liberte creatrice et autonomie dans le developpement</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#98FF98] text-xl mr-3">✓</span>
                    <span>Formation et accompagnement des clientes inclus</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Competences recherchees</h4>
                <div className="flex flex-wrap gap-2">
                  {['Shopify Liquid', 'HTML/CSS', 'JavaScript', 'React', 'API Integration'].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
            >
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent outline-none transition-all"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent outline-none transition-all"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Parlez-nous de votre experience et de votre motivation..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(152, 255, 152, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Envoyer la candidature
                </motion.button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
