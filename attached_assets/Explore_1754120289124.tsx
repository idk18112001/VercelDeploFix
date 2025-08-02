import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, BarChart3 } from 'lucide-react';

const Explore = () => {
  const navigate = useNavigate();

  const handleIndicatorClick = () => {
    navigate('/indicators');
  };

  const handleMetricClick = () => {
    navigate('/metrics');
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-8"
      >
        <h1 className="text-3xl font-light tracking-wider">LucidQuant</h1>
      </motion.div>

      {/* Split View */}
      <div className="flex flex-col md:flex-row h-[calc(100vh-200px)]">
        {/* Left Half - Indicators */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onClick={handleIndicatorClick}
          className="flex-1 cursor-pointer group relative overflow-hidden border-r border-[#4BE4C2]/10"
        >
          <div className="h-full flex items-center justify-center p-12 relative z-10">
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="mb-6 text-[#4BE4C2]"
              >
                <TrendingUp size={64} />
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4 group-hover:text-[#4BE4C2] transition-colors duration-500">
                Indicators
              </h2>
              <p className="text-[#FAFAF0]/60 font-light max-w-md">
                Unconventional signals that reveal market opportunities before they become mainstream
              </p>
            </div>
          </div>
          
          {/* Hover Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.05 }}
            className="absolute inset-0 bg-[#4BE4C2] transition-opacity duration-500"
          />
          
          {/* Animated Background Pattern */}
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="absolute top-10 right-10 opacity-10"
          >
            <div className="w-32 h-32 border border-[#4BE4C2] rounded-full"></div>
          </motion.div>
        </motion.div>

        {/* Right Half - Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onClick={handleMetricClick}
          className="flex-1 cursor-pointer group relative overflow-hidden"
        >
          <div className="h-full flex items-center justify-center p-12 relative z-10">
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="mb-6 text-[#4BE4C2]"
              >
                <BarChart3 size={64} />
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4 group-hover:text-[#4BE4C2] transition-colors duration-500">
                Metrics
              </h2>
              <p className="text-[#FAFAF0]/60 font-light max-w-md">
                Alternative data points that traditional analysis overlooks, giving you the edge
              </p>
            </div>
          </div>
          
          {/* Hover Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.05 }}
            className="absolute inset-0 bg-[#4BE4C2] transition-opacity duration-500"
          />
          
          {/* Animated Background Pattern */}
          <motion.div
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "loop",
              delay: 1.5
            }}
            className="absolute bottom-10 left-10 opacity-10"
          >
            <div className="w-24 h-24 border border-[#4BE4C2] rounded-lg rotate-45"></div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Explore;