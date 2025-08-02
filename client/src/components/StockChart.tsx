import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface StockChartProps {
  title: string;
  data?: any[];
}

export default function StockChart({ title }: StockChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("6M");
  
  const periods = ["1M", "3M", "6M", "1Y", "2Y"];
  
  // Mock chart visualization
  const generateMockChartPath = () => {
    const points = 50;
    let path = "";
    for (let i = 0; i < points; i++) {
      const x = (i / (points - 1)) * 100;
      const y = 20 + Math.sin(i * 0.3) * 10 + Math.random() * 20;
      if (i === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    }
    return path;
  };

  return (
    <div className="glass rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-light text-teal">{title}</h2>
        <div className="flex space-x-2">
          {periods.map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedPeriod(period)}
              className={
                selectedPeriod === period
                  ? "bg-teal/20 text-teal border border-teal/50"
                  : "text-warm-white/60 hover:text-teal"
              }
            >
              {period}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="chart-container relative">
        <svg
          viewBox="0 0 100 80"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(75, 228, 194, 0.3)" />
              <stop offset="100%" stopColor="rgba(75, 228, 194, 0.05)" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[...Array(5)].map((_, i) => (
            <line
              key={i}
              x1="0"
              y1={i * 20}
              x2="100"
              y2={i * 20}
              stroke="rgba(75, 228, 194, 0.1)"
              strokeWidth="0.5"
            />
          ))}
          
          {/* Chart line */}
          <motion.path
            d={generateMockChartPath()}
            fill="none"
            stroke="var(--teal)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          
          {/* Fill area */}
          <motion.path
            d={`${generateMockChartPath()} L 100 80 L 0 80 Z`}
            fill="url(#chartGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </svg>
        
        {/* Loading overlay for demo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-warm-white/40 text-sm">
            Chart visualization would display real financial data
          </div>
        </div>
      </div>
    </div>
  );
}
