import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, TrendingUp, TrendingDown } from 'lucide-react';
import StockChart from '../components/StockChart';
import StockSearch from '../components/StockSearch';

const IndicatorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('6M');

  const indicatorData = {
    'vix-fear': {
      name: 'VIX Fear Index',
      definition: 'The VIX, or Volatility Index, measures the market\'s expectation of 30-day volatility. Often called the "fear gauge," it spikes during market uncertainty and drops during calm periods.',
      trend: 'declining',
      explanation: 'Currently showing decreased volatility expectations, suggesting market complacency. Historically, extremely low VIX readings can precede sudden market corrections.',
      bullishStocks: ['Technology stocks', 'Growth companies', 'High-beta stocks'],
      bearishStocks: ['Defensive stocks', 'Utilities', 'Consumer staples'],
      reasoning: 'Low volatility periods typically favor risk-on assets and growth stocks, while defensive plays become less attractive.'
    }
  };

  const currentIndicator = indicatorData[id as keyof typeof indicatorData] || indicatorData['vix-fear'];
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
            onClick={() => navigate('/indicators')}
            className="flex items-center text-[#4BE4C2] hover:text-[#FAFAF0] transition-colors duration-300 mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Indicators
          </button>
          
          <h1 className="text-4xl md:text-5xl font-light mb-4 tracking-wide">
            {currentIndicator.name}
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
                {currentIndicator.definition}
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
                {currentIndicator.trend === 'declining' ? (
                  <TrendingDown size={24} className="text-red-400" />
                ) : (
                  <TrendingUp size={24} className="text-green-400" />
                )}
              </div>
              <p className="text-[#FAFAF0]/80 font-light leading-relaxed">
                {currentIndicator.explanation}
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
                    {currentIndicator.bullishStocks.map((stock, index) => (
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
                    {currentIndicator.bearishStocks.map((stock, index) => (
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
                  {currentIndicator.reasoning}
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
                Search for a stock to see how it correlates with this indicator
              </p>
              <StockSearch indicatorId={id || 'vix-fear'} />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndicatorDetail;