import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const [showCTA, setShowCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      if (scrollPosition > viewportHeight * 0.3) {
        setShowCTA(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-8 tracking-wider leading-tight">
          Crafted for the
          <br />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-[#4BE4C2] relative"
          >
            Unconventional
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4BE4C2] to-transparent opacity-60"
            />
          </motion.span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ 
          opacity: showCTA ? 1 : 0, 
          y: showCTA ? 0 : 30 
        }}
        transition={{ duration: 0.8 }}
        className="mt-16 md:mt-24"
      >
        <button
          onClick={onExploreClick}
          className="group text-2xl md:text-3xl font-light tracking-wide hover:text-[#4BE4C2] transition-all duration-500 flex items-center"
        >
          Explore Now
          <motion.div
            whileHover={{ x: 8 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ArrowRight 
              size={32} 
              className="ml-4 group-hover:drop-shadow-[0_0_8px_rgba(75,228,194,0.6)]" 
            />
          </motion.div>
        </button>
      </motion.div>

      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "loop"
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-px h-16 bg-gradient-to-b from-[#4BE4C2] to-transparent opacity-60"></div>
      </motion.div>
    </section>
  );
};

export default HeroSection;