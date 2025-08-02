import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';
import StockChart from '../components/StockChart';
import StockSearch from '../components/StockSearch';

const MetricDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('6M');

  const metricData = {
    'underwear-index': {
      name: "Men's Underwear Index",
      definition: 'The Men\'s Underwear Index tracks underwear sales as an economic indicator. The theory suggests that underwear purchases are delayed during economic hardship since they\'re not visible to others.',
      trend: 'rising',
      explanation: 'Recent uptick in sales suggests improving consumer confidence and discretionary spending. When people feel financially secure, they replace basic necessities.',
      bullishStocks: ['Consumer discretionary', 'Retail chains', 'Apparel manufacturers'],
      bearishStocks: ['Discount retailers', 'Dollar stores', 'Thrift chains'],
      reasoning: 'Rising underwear sales historically correlate with broader consumer spending increases, benefiting discretionary retail while reducing demand for value alternatives.'
    }
  };

  const currentMetric = metricData[id as keyof typeof metricData] || metricData['underwear-index'];
  const periods = ['1M', '3M', '6M', '1Y', '2Y'];

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/metrics')}
            className="flex items-center text-[#4BE4C2] hover:text-[#FAFAF0] transition-colors duration-300 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Metrics
          </button>
          
          <h1 className="text-4xl md:text-5xl font-light mb-4 tracking-wide">
            {currentMetric.name}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Definition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#091D3B]/30 border border-[#4BE4C2]/10 rounded-lg p-6"
            >
              <h2 className="text-xl font-light mb-4 text-[#4BE4C2]">Definition</h2>
              <p className="text-[#FAFAF0]/80 font-light leading-relaxed">
                {currentMetric.definition}
              </p>
            </motion.div>

            {/* Trend Explanation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-[#091D3B]/30 border border-[#4BE4C2]/10 rounded-lg p-6"
            >
              <div className="flex items-center mb-4">
                <h2 className="text-xl font-light text-[#4BE4C2] mr-3">Current Trend</h2>
                {currentMetric.trend === 'rising' ? (
                  <TrendingUp size={24} className="text-green-400" />
                ) : (
                  <TrendingDown size={24} className="text-red-400" />
                )}
              </div>
              <p className="text-[#FAFAF0]/80 font-light leading-relaxed">
                {currentMetric.explanation}
              </p>
            </motion.div>

            {/* Stock Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-[#091D3B]/30 border border-[#4BE4C2]/10 rounded-lg p-6"
            >
              <h2 className="text-xl font-light mb-4 text-[#4BE4C2]">Investment Implications</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-light mb-3 text-green-400 flex items-center">
                    <TrendingUp size={20} className="mr-2" />
                    Bullish
                  </h3>
                  <ul className="space-y-2">
                    {currentMetric.bullishStocks.map((stock, index) => (
                      <li key={index} className="text-[#FAFAF0]/60 text-sm font-light">
                        • {stock}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-3 text-red-400 flex items-center">
                    <TrendingDown size={20} className="mr-2" />
                    Bearish
                  </h3>
                  <ul className="space-y-2">
                    {currentMetric.bearishStocks.map((stock, index) => (
                      <li key={index} className="text-[#FAFAF0]/60 text-sm font-light">
                        • {stock}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-[#4BE4C2]/10">
                <h3 className="text-lg font-light mb-3 text-[#4BE4C2]">Reasoning</h3>
                <p className="text-[#FAFAF0]/60 text-sm font-light leading-relaxed">
                  {currentMetric.reasoning}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-[#091D3B]/30 border border-[#4BE4C2]/10 rounded-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-light text-[#4BE4C2]">Live Trend Data</h2>
                <div className="flex space-x-2">
                  {periods.map((period) => (
                    <button
                      key={period}
                      onClick={() => setSelectedPeriod(period)}
                      className={`px-3 py-1 text-sm rounded transition-colors duration-300 ${
                        selectedPeriod === period
                          ? 'bg-[#4BE4C2]/20 text-[#4BE4C2] border border-[#4BE4C2]/50'
                          : 'text-[#FAFAF0]/60 hover:text-[#4BE4C2]'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              <StockChart period={selectedPeriod} />
            </motion.div>

            {/* Stock Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-[#091D3B]/30 border border-[#4BE4C2]/10 rounded-lg p-6"
            >
              <h2 className="text-xl font-light mb-4 text-[#4BE4C2]">Analyze Stock</h2>
              <p className="text-[#FAFAF0]/60 text-sm font-light mb-6">
                Search for a stock to see how it correlates with this metric
              </p>
              <StockSearch indicatorId={id || 'underwear-index'} />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricDetail;