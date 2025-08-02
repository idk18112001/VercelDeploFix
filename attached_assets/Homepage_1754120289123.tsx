import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, X } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import OfferingsSection from '../components/OfferingsSection';
import SignUpModal from '../components/SignUpModal';
import Footer from '../components/Footer';

const Homepage = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate('/explore');
  };

  return (
    <div className="relative">
      <HeroSection onExploreClick={handleExploreClick} />
      <OfferingsSection />
      
      {/* Sign Up Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen flex items-center justify-center px-6"
      >
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-light mb-12 tracking-wider"
          >
            Start Today
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={() => setShowModal(true)}
            className="group text-2xl md:text-3xl font-light tracking-wide hover:text-[#4BE4C2] transition-all duration-500 flex items-center mx-auto"
          >
            <motion.span
              animate={{ 
                textShadow: [
                  '0 0 0px rgba(75, 228, 194, 0)',
                  '0 0 20px rgba(75, 228, 194, 0.3)',
                  '0 0 0px rgba(75, 228, 194, 0)'
                ]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: 'loop'
              }}
            >
              Sign Up
            </motion.span>
            <ArrowRight 
              size={32} 
              className="ml-4 group-hover:translate-x-2 transition-transform duration-300" 
            />
          </motion.button>
        </div>
      </motion.section>

      <Footer />

      <SignUpModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Homepage;