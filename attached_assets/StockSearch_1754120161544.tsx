import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

interface StockSearchProps {
  indicatorId: string;
}

interface StockResult {
  symbol: string;
  name: string;
  correlation: number;
  recommendation: 'buy' | 'sell' | 'hold';
  confidence: number;
}

const StockSearch: React.FC<StockSearchProps> = ({ indicatorId }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<StockResult | null>(null);

  const mockResults: { [key: string]: StockResult } = {
    'AAPL': {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      correlation: 0.73,
      recommendation: 'buy',
      confidence: 87
    },
    'TSLA': {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      correlation: -0.42,
      recommendation: 'sell',
      confidence: 64
    },
    'GOOGL': {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      correlation: 0.61,
      recommendation: 'buy',
      confidence: 79
    },
    'SPY': {
      symbol: 'SPY',
      name: 'SPDR S&P 500 ETF',
      correlation: 0.45,
      recommendation: 'hold',
      confidence: 72
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const searchResult = mockResults[query.toUpperCase()] || {
        symbol: query.toUpperCase(),
        name: `${query.toUpperCase()} Corp.`,
        correlation: Math.random() * 2 - 1, // Random correlation between -1 and 1
        recommendation: Math.random() > 0.5 ? 'buy' : 'sell',
        confidence: Math.floor(Math.random() * 40) + 60 // 60-100%
      } as StockResult;
      
      setResult(searchResult);
      setIsLoading(false);
    }, 1500);
  };

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case 'buy': return 'text-green-400';
      case 'sell': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getRecommendationIcon = (rec: string) => {
    switch (rec) {
      case 'buy': return <TrendingUp size={20} />;
      case 'sell': return <TrendingDown size={20} />;
      default: return <AlertTriangle size={20} />;
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="relative">
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4BE4C2]" />
          <input
            type="text"
            placeholder="Enter stock symbol (e.g., AAPL)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border border-[#4BE4C2]/30 rounded-lg pl-12 pr-4 py-3 focus:border-[#4BE4C2] focus:outline-none transition-colors duration-300 placeholder-[#FAFAF0]/40"
          />
        </div>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={isLoading || !query.trim()}
          className="w-full mt-4 bg-[#4BE4C2]/10 hover:bg-[#4BE4C2]/20 border border-[#4BE4C2]/50 hover:border-[#4BE4C2] text-[#4BE4C2] rounded-lg py-3 transition-all duration-300 font-light disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Stock'}
        </motion.button>
      </form>

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-[#4BE4C2]/30 border-t-[#4BE4C2] rounded-full mx-auto mb-4"
            />
            <p className="text-[#FAFAF0]/60 text-sm">
              Analyzing correlation with {indicatorId.replace('-', ' ')}...
            </p>
          </motion.div>
        )}

        {result && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#0A0F29]/50 border border-[#4BE4C2]/20 rounded-lg p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-light text-[#FAFAF0]">{result.symbol}</h3>
                <p className="text-sm text-[#FAFAF0]/60">{result.name}</p>
              </div>
              <div className={`flex items-center space-x-2 ${getRecommendationColor(result.recommendation)}`}>
                {getRecommendationIcon(result.recommendation)}
                <span className="text-lg font-light capitalize">{result.recommendation}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-[#FAFAF0]/60 text-xs mb-1">Correlation</p>
                <p className={`text-2xl font-light ${
                  result.correlation > 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {result.correlation > 0 ? '+' : ''}{result.correlation.toFixed(2)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-[#FAFAF0]/60 text-xs mb-1">Confidence</p>
                <p className="text-2xl font-light text-[#4BE4C2]">
                  {result.confidence}%
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#4BE4C2]/10">
              <p className="text-[#FAFAF0]/60 text-sm leading-relaxed">
                {result.correlation > 0.5 
                  ? `Strong positive correlation suggests ${result.symbol} tends to move in the same direction as this indicator.`
                  : result.correlation < -0.5
                  ? `Strong negative correlation suggests ${result.symbol} tends to move opposite to this indicator.`
                  : `Weak correlation suggests ${result.symbol} has limited relationship with this indicator.`
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StockSearch;