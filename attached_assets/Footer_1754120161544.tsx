import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms & Conditions', href: '#terms' }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="border-t border-[#4BE4C2]/10 py-12 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-2xl font-light tracking-wider">
            LucidQuant
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end space-x-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-light text-[#FAFAF0]/60 hover:text-[#4BE4C2] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-[#4BE4C2]/5 text-center">
          <p className="text-sm font-light text-[#FAFAF0]/40">
            © 2024 LucidQuant. Crafted for the unconventional.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;