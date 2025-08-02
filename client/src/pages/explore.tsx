import { Link } from "wouter";
import { motion } from "framer-motion";
import { TrendingUp, BarChart3 } from "lucide-react";

export default function Explore() {
  return (
    <div className="min-h-screen pt-20">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-8"
      >
        <h1 className="text-3xl font-light tracking-wider">LucidQuant</h1>
      </motion.div>

      {/* Split View */}
      <div className="flex flex-col md:flex-row h-[calc(100vh-200px)]">
        {/* Left Half - Indicators */}
        <Link href="/indicators">
          <motion.div
            className="flex-1 cursor-pointer group relative overflow-hidden border-r border-teal/10 hover:bg-teal/5 transition-all duration-500"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="h-full flex items-center justify-center p-12 relative z-10">
              <div className="text-center">
                <motion.div
                  className="mb-6 text-teal text-6xl"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <TrendingUp size={64} />
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4 group-hover:text-teal transition-colors duration-500">
                  Indicators
                </h2>
                <p className="text-warm-white/60 font-light max-w-md">
                  Unconventional signals that reveal market opportunities before they become mainstream
                </p>
              </div>
            </div>
            
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute top-10 right-10 opacity-10"
              animate={{ y: [-20, 0, -20] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-32 h-32 border border-teal rounded-full"></div>
            </motion.div>
          </motion.div>
        </Link>

        {/* Right Half - Metrics */}
        <Link href="/metrics">
          <motion.div
            className="flex-1 cursor-pointer group relative overflow-hidden hover:bg-teal/5 transition-all duration-500"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="h-full flex items-center justify-center p-12 relative z-10">
              <div className="text-center">
                <motion.div
                  className="mb-6 text-teal text-6xl"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <BarChart3 size={64} />
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4 group-hover:text-teal transition-colors duration-500">
                  Metrics
                </h2>
                <p className="text-warm-white/60 font-light max-w-md">
                  Alternative data points that traditional analysis overlooks, giving you the edge
                </p>
              </div>
            </div>
            
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute bottom-10 left-10 opacity-10"
              animate={{ y: [-20, 0, -20] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            >
              <div className="w-24 h-24 border border-teal rounded-lg rotate-45"></div>
            </motion.div>
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
