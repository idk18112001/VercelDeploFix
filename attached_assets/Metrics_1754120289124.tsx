import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';

const metricsData = [
  {
    id: 'underwear-index',
    name: "Men's Underwear Index",
    description: 'Economic health indicator based on underwear sales patterns'
  },
  {
    id: 'skyscraper-index',
    name: 'Skyscraper Index',
    description: 'Economic bubble indicator through tallest building construction'
  },
  {
    id: 'lipstick-effect',
    name: 'Lipstick Effect Metric',
    description: 'Economic downturn indicator via small luxury goods sales'
  },
  {
    id: 'big-mac-index',
    name: 'Big Mac Currency Index',
    description: 'Purchasing power parity through McDonald\'s pricing'
  },
  {
    id: 'cardboard-box-index',
    name: 'Cardboard Box Demand',
    description: 'Economic activity through packaging material consumption'
  },
  {
    id: 'wine-consumption',
    name: 'Premium Wine Sales',
    description: 'Luxury consumption patterns and economic sentiment'
  }
];

const Metrics = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredMetrics = metricsData.filter(metric =>
    metric.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    metric.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleMetricClick = (id: string) => {
    navigate(`/metrics/${id}`);
  };

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-light mb-4 tracking-wide">Metrics</h1>
          <p className="text-[#FAFAF0]/60 text-lg font-light max-w-2xl">
            Alternative data points that traditional analysis overlooks, revealing hidden market dynamics.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12"
        >
          <div className="relative">
            <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4BE4C2]" />
            <input
              type="text"
              placeholder="Search metrics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border border-[#4BE4C2]/30 rounded-lg pl-12 pr-4 py-4 focus:border-[#4BE4C2] focus:outline-none transition-colors duration-300 placeholder-[#FAFAF0]/40 text-lg"
            />
          </div>
        </motion.div>

        {/* Metrics List */}
        <div className="space-y-4">
          {filteredMetrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              onClick={() => handleMetricClick(metric.id)}
              className="group cursor-pointer bg-[#091D3B]/30 hover:bg-[#091D3B]/50 border border-[#4BE4C2]/10 hover:border-[#4BE4C2]/30 rounded-lg p-6 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-light mb-2 group-hover:text-[#4BE4C2] transition-colors duration-300">
                    {metric.name}
                  </h3>
                  <p className="text-[#FAFAF0]/60 text-sm font-light">
                    {metric.description}
                  </p>
                </div>
                <motion.div
                  whileHover={{ x: 8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="ml-6"
                >
                  <ArrowRight 
                    size={24} 
                    className="text-[#4BE4C2] opacity-60 group-hover:opacity-100 transition-opacity duration-300" 
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredMetrics.length === 0 && searchTerm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-[#FAFAF0]/40 text-lg">
              No metrics found matching "{searchTerm}"
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Metrics;