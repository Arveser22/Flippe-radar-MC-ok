"use client";

import { motion } from "framer-motion";

interface ScoreGaugeProps {
  score: number;
}

export const ScoreGauge = ({ score }: ScoreGaugeProps) => {
  const circumference = 2 * Math.PI * 40; // r=40
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  // Color interpolation based on score
  const getColor = (s: number) => {
      if (s > 80) return "#D4AF37"; // Gold
      if (s > 50) return "#B8962E"; // Dim Gold
      return "#555"; 
  };

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="#1A1A1A"
          strokeWidth="8"
          fill="transparent"
        />
        <motion.circle
          cx="64"
          cy="64"
          r="40"
          stroke={getColor(score)}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-white">{score}</span>
        <span className="text-[10px] text-gray-500 uppercase tracking-widest">Clean</span>
      </div>
    </div>
  );
};
