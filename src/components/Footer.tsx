import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3,
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5
      }
    },
    hover: {
      scale: 1.05,
      color: "#40E0D0",
      transition: { duration: 0.2 }
    }
  };

  const socialIcons = [
    { name: "LinkedIn", icon: "M5 3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5zm2.5 5h2v7h-2V8zm1-1.13c-.67 0-1.13-.5-1.13-1.12S7.83 4.5 8.5 4.5s1.12.5 1.12 1.25-.45 1.12-1.12 1.12zM18 15h-2v-4c0-1.8-2-1.7-2 0v4h-2V8h2v.5c.7-.63 2-.8 2 0 .8-1.3 4-1.4 4 2.1V15z" },
    { name: "Twitter", icon: "M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" },
    { name: "GitHub", icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.17 15.41c-2.91-.55-5-3-5-6.41 0-4 3-7 7-7s7 3 7 7c0 3.5-2.09 5.86-5 6.41v-2.16c0-.8-.23-1.52-.94-1.87.61-.09 1.21-.22 1.68-.45.91-.38 1.38-1.22 1.38-2.53 0-1.12-.37-2.03-1.08-2.72.33-.74.16-1.49-.3-2.31-.48.21-1.13.53-1.94 1.07-.52-.15-1.08-.23-1.69-.23-.88 0-1.56.09-2.22.23-.81-.54-1.45-.87-1.94-1.07-.44.82-.59 1.57-.26 2.31-.71.69-1.08 1.6-1.08 2.72 0 1.31.47 2.15 1.38 2.53.45.19 1.05.35 1.75.45-.41.21-.62.62-.74 1.09-.43.19-.91.3-1.45.22-.49-.07-.84-.35-1.15-.76-.27-.36-.61-.54-1.04-.61l-.05-.01c-.11 0-.21.03-.28.09-.09.08-.11.2-.03.33.16.27.32.39.52.45.29.08.49.28.64.65.15.37.46.75.97.93.47.18.95.17 1.38.03v1.77z" }
  ];

  return (
    <motion.footer 
      className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 text-white py-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="mb-8 md:mb-0">
            <motion.h3 
              className="text-xl font-bold mb-4"
              variants={itemVariants}
            >
              SyncBridge
            </motion.h3>
            <motion.p 
              className="text-gray-300 mb-4"
              variants={itemVariants}
            >
              La solution intelligente pour synchroniser vos logiciels et centraliser vos données
            </motion.p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                  variants={itemVariants}
                  whileHover="hover"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                  >
                    <path d={social.icon} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <motion.h3 
              className="text-xl font-bold mb-4"
              variants={itemVariants}
            >
              Solutions
            </motion.h3>
            <ul className="space-y-2">
              {['Intégration API', 'Import/Export CSV', 'Connexions SQL', 'Synchronisation automatique'].map((item, index) => (
                <motion.li key={index} variants={itemVariants} whileHover="hover">
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <motion.h3 
              className="text-xl font-bold mb-4"
              variants={itemVariants}
            >
              Ressources
            </motion.h3>
            <ul className="space-y-2">
              {['Documentation', 'API Reference', 'Tutoriels', 'Études de cas'].map((item, index) => (
                <motion.li key={index} variants={itemVariants} whileHover="hover">
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <motion.h3 
              className="text-xl font-bold mb-4"
              variants={itemVariants}
            >
              Entreprise
            </motion.h3>
            <ul className="space-y-2">
              {['À propos', 'Équipe', 'Blog', 'Nous contacter'].map((item, index) => (
                <motion.li key={index} variants={itemVariants} whileHover="hover">
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
        
        <motion.hr 
          className="my-8 border-blue-600/50"
          variants={itemVariants}
        />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.p 
            className="text-sm text-gray-400 mb-4 md:mb-0"
            variants={itemVariants}
          >
            © {currentYear} SyncBridge. Tous droits réservés.
          </motion.p>
          
          <div className="flex flex-wrap gap-x-8 gap-y-2 justify-center">
            {['Confidentialité', 'Conditions d\'utilisation', 'Cookies', 'Mentions légales'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors"
                variants={itemVariants}
                whileHover="hover"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
