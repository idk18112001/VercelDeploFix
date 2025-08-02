import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface StockChartProps {
  period: string;
}

const StockChart: React.FC<StockChartProps> = ({ period }) => {
  const [chartData, setChartData] = useState<number[]>([]);

  useEffect(() => {
    // Generate mock chart data based on period
    const generateData = () => {
      const baseValue = 25;
      const points = period === '1M' ? 30 : period === '3M' ? 90 : period === '6M' ? 180 : 365;
      const data = [];
      
      for (let i = 0; i < points; i++) {
        const randomVariation = (Math.random() - 0.5) * 10;
        const trendFactor = period.includes('M') ? i * 0.1 : i * 0.05;
        const value = baseValue + trendFactor + randomVariation;
        data.push(Math.max(0, value));
      }
      
      setChartData(data);
    };

    generateData();
  }, [period]);

  const maxValue = Math.max(...chartData);
  const minValue = Math.min(...chartData);

  return (
    <div className="h-64 w-full relative">
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full h-full"
        viewBox="0 0 400 200"
      >
        {/* Grid lines */}
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(75, 228, 194, 0.1)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#grid)" />

        {/* Chart line */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          d={`M ${chartData
            .map((value, index) => {
              const x = (index / (chartData.length - 1)) * 380 + 10;
              const y = 180 - ((value - minValue) / (maxValue - minValue)) * 160;
              return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
            })
            .join(' ')}`}
          fill="none"
          stroke="#4BE4C2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Glow effect */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          d={`M ${chartData
            .map((value, index) => {
              const x = (index / (chartData.length - 1)) * 380 + 10;
              const y = 180 - ((value - minValue) / (maxValue - minValue)) * 160;
              return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
            })
            .join(' ')}`}
          fill="none"
          stroke="#4BE4C2"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="blur(2px)"
          opacity="0.6"
        />
      </motion.svg>

      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between py-2 text-xs text-[#FAFAF0]/60">
        <span>{maxValue.toFixed(1)}</span>
        <span>{((maxValue + minValue) / 2).toFixed(1)}</span>
        <span>{minValue.toFixed(1)}</span>
      </div>

      {/* Loading state */}
      {chartData.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[#4BE4C2] text-sm"
          >
            Loading chart data...
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default StockChart;