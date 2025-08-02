import { useState } from "react";
import { Search, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

interface StockAnalyzerProps {
  title: string;
  description: string;
}

export default function StockAnalyzer({ title, description }: StockAnalyzerProps) {
  const [stockSymbol, setStockSymbol] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generateMockResult = (symbol: string) => {
    const mockResults: { [key: string]: any } = {
      AAPL: {
        symbol: "AAPL",
        name: "Apple Inc.",
        correlation: 0.73,
        recommendation: "buy",
        confidence: 87,
      },
      TSLA: {
        symbol: "TSLA",
        name: "Tesla Inc.",
        correlation: -0.42,
        recommendation: "sell",
        confidence: 64,
      },
      GOOGL: {
        symbol: "GOOGL",
        name: "Alphabet Inc.",
        correlation: 0.61,
        recommendation: "buy",
        confidence: 79,
      },
    };

    return (
      mockResults[symbol] || {
        symbol: symbol,
        name: `${symbol} Corp.`,
        correlation: Math.random() * 2 - 1,
        recommendation: Math.random() > 0.5 ? "buy" : "sell",
        confidence: Math.floor(Math.random() * 40) + 60,
      }
    );
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stockSymbol.trim()) return;

    setIsAnalyzing(true);
    setResult(null);

    // Simulate API call
    setTimeout(() => {
      const mockResult = generateMockResult(stockSymbol.toUpperCase());
      setResult(mockResult);
      setIsAnalyzing(false);
    }, 1500);
  };

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case "buy":
        return <TrendingUp className="text-green-400" size={20} />;
      case "sell":
        return <TrendingDown className="text-red-400" size={20} />;
      default:
        return <AlertTriangle className="text-yellow-400" size={20} />;
    }
  };

  const getCorrelationColor = (correlation: number) => {
    return correlation > 0 ? "text-green-400" : "text-red-400";
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case "buy":
        return "text-green-400";
      case "sell":
        return "text-red-400";
      default:
        return "text-yellow-400";
    }
  };

  const getCorrelationDescription = (correlation: number, symbol: string) => {
    if (correlation > 0.5) {
      return `Strong positive correlation suggests ${symbol} tends to move in the same direction as this indicator.`;
    } else if (correlation < -0.5) {
      return `Strong negative correlation suggests ${symbol} tends to move opposite to this indicator.`;
    } else {
      return `Weak correlation suggests ${symbol} has limited relationship with this indicator.`;
    }
  };

  return (
    <div className="glass rounded-lg p-6">
      <h2 className="text-xl font-light mb-4 text-teal">{title}</h2>
      <p className="text-warm-white/60 text-sm font-light mb-6">{description}</p>

      <form onSubmit={handleAnalyze} className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-teal" size={20} />
          <Input
            type="text"
            placeholder="Enter stock symbol (e.g., AAPL)"
            value={stockSymbol}
            onChange={(e) => setStockSymbol(e.target.value)}
            className="pl-12 bg-transparent border-teal/30 focus:border-teal text-warm-white placeholder:text-warm-white/40"
          />
        </div>
        <Button
          type="submit"
          disabled={isAnalyzing}
          className="w-full bg-teal/10 hover:bg-teal/20 border border-teal/50 hover:border-teal text-teal"
        >
          {isAnalyzing ? "Analyzing..." : "Analyze Stock"}
        </Button>
      </form>

      {/* Loading state */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-center py-8"
        >
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-warm-white/60 text-sm">
            Analyzing correlation with this indicator...
          </p>
        </motion.div>
      )}

      {/* Results */}
      <AnimatePresence>
        {result && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6"
          >
            <div className="glass rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-light text-warm-white">{result.symbol}</h3>
                  <p className="text-sm text-warm-white/60">{result.name}</p>
                </div>
                <div className={`flex items-center space-x-2 ${getRecommendationColor(result.recommendation)}`}>
                  {getRecommendationIcon(result.recommendation)}
                  <span className="text-lg font-light capitalize">{result.recommendation}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-warm-white/60 text-xs mb-1">Correlation</p>
                  <p className={`text-2xl font-light ${getCorrelationColor(result.correlation)}`}>
                    {result.correlation > 0 ? "+" : ""}
                    {result.correlation.toFixed(2)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-warm-white/60 text-xs mb-1">Confidence</p>
                  <p className="text-2xl font-light text-teal">{result.confidence}%</p>
                </div>
              </div>

              <div className="pt-4 border-t border-teal/10">
                <p className="text-warm-white/60 text-sm leading-relaxed">
                  {getCorrelationDescription(result.correlation, result.symbol)}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
