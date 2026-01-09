"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

interface WasteCounterProps {
  amount: number;
}

export const WasteCounter = ({ amount }: WasteCounterProps) => {
  const spring = useSpring(amount, { mass: 1, stiffness: 100, damping: 30 });
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString("no-NO"));

  useEffect(() => {
    spring.set(amount);
  }, [amount, spring]);

  return (
    <div className="flex flex-col items-center">
      <span className="text-sm text-[#D4AF37] uppercase tracking-widest mb-1">Potential Annual Savings</span>
      <div className="text-5xl font-light text-white tracking-tighter flex items-baseline">
        <span className="mr-2 text-2xl text-gray-500">kr</span>
        <motion.span>{display}</motion.span>
      </div>
    </div>
  );
};
