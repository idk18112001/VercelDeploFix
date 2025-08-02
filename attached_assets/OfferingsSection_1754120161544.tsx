import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const offerings = [
  {
    title: "Act before it's everywhere",
    description: "LucidQuant analyzes the data points everyone else overlooks. We find correlations in unexpected places and surface patterns before they become market consensus. Get early signals from sources others don't track."
  },
  {
    title: "Go beyond the usual checks",
    description: "While others focus on earnings and price charts, we explore alternative indicators that might tell a different story. Discover unconventional metrics that could reveal new investment angles you hadn't considered."
  },
  {
    title: "Take the boldest risk reason allows",
    description: "Smart risk isn't about gambling—it's about having better information. LucidQuant gives you the conviction to act on opportunities that appear risky to others. Make calculated moves with uncommon insight."
  }
];

const OfferingsSection = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [isScrollHijacked, setIsScrollHijacked] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isScrolling = false;

    const handleWheel = (e: WheelEvent) => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const isInSection = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      
      if (isInSection && currentCard < offerings.length - 1) {
        e.preventDefault();
        
        if (!isScrolling && e.deltaY > 0) {
          isScrolling = true;
          setCurrentCard(prev => Math.min(prev + 1, offerings.length - 1));
          
          setTimeout(() => {
            isScrolling = false;
          }, 800);
        }
      }
    };

    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const isInSection = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      
      setIsScrollHijacked(isInSection && currentCard < offerings.length - 1);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentCard]);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 relative"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          key={currentCard}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.h2 
            className="text-4xl md:text-6xl font-light tracking-wide mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {offerings[currentCard].title}
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl font-light leading-relaxed text-[#FAFAF0]/80 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {offerings[currentCard].description}
          </motion.p>
        </motion.div>

        {/* Progress Indicators */}
        <div className="flex justify-center space-x-3 mt-16">
          {offerings.map((_, index) => (
            <motion.div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${
                index <= currentCard ? 'bg-[#4BE4C2] w-12' : 'bg-[#4BE4C2]/20 w-6'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            />
          ))}
        </div>

        {currentCard < offerings.length - 1 && (
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#4BE4C2]/60 text-sm font-light"
          >
            Scroll to continue
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default OfferingsSection;