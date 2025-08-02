import { useParams } from "wouter";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import StockChart from "@/components/StockChart";
import StockAnalyzer from "@/components/StockAnalyzer";
import { getIndicatorById } from "@/lib/mock-data";

export default function IndicatorDetail() {
  const { id } = useParams<{ id: string }>();
  const indicator = getIndicatorById(id!);

  if (!indicator) {
    return (
      <div className="min-h-screen pt-24 px-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light mb-4">Indicator not found</h1>
          <Link href="/indicators">
            <Button variant="outline" className="border-teal text-teal hover:bg-teal/10">
              Back to Indicators
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const getTrendIcon = () => {
    switch (indicator.trend) {
      case "rising":
        return <TrendingUp className="text-green-400" size={24} />;
      case "declining":
        return <TrendingDown className="text-red-400" size={24} />;
      default:
        return <div className="w-6 h-6 bg-yellow-400 rounded-full"></div>;
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <Link href="/indicators">
            <Button
              variant="ghost"
              className="flex items-center text-teal hover:text-warm-white transition-colors duration-300 mb-6 p-0"
            >
              <ArrowLeft className="mr-2" size={20} />
              Back to Indicators
            </Button>
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-light mb-4 tracking-wide">
            {indicator.name}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Definition */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass rounded-lg p-6"
            >
              <h2 className="text-xl font-light mb-4 text-teal">Definition</h2>
              <p className="text-warm-white/80 font-light leading-relaxed">
                {indicator.definition}
              </p>
            </motion.div>

            {/* Trend Explanation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass rounded-lg p-6"
            >
              <div className="flex items-center mb-4">
                <h2 className="text-xl font-light text-teal mr-3">Current Trend</h2>
                {getTrendIcon()}
              </div>
              <p className="text-warm-white/80 font-light leading-relaxed">
                {indicator.explanation}
              </p>
            </motion.div>

            {/* Investment Implications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="glass rounded-lg p-6"
            >
              <h2 className="text-xl font-light mb-4 text-teal">Investment Implications</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-light mb-3 text-green-400 flex items-center">
                    <TrendingUp className="mr-2" size={20} />
                    Bullish
                  </h3>
                  <ul className="space-y-2">
                    {indicator.bullishStocks.map((stock, index) => (
                      <li key={index} className="text-warm-white/60 text-sm font-light">
                        • {stock}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-light mb-3 text-red-400 flex items-center">
                    <TrendingDown className="mr-2" size={20} />
                    Bearish
                  </h3>
                  <ul className="space-y-2">
                    {indicator.bearishStocks.map((stock, index) => (
                      <li key={index} className="text-warm-white/60 text-sm font-light">
                        • {stock}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-teal/10">
                <h3 className="text-lg font-light mb-3 text-teal">Reasoning</h3>
                <p className="text-warm-white/60 text-sm font-light leading-relaxed">
                  {indicator.reasoning}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Chart */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <StockChart title="Live Trend Data" />
            </motion.div>

            {/* Stock Search */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <StockAnalyzer
                title="Analyze Stock"
                description="Search for a stock to see how it correlates with this indicator"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
