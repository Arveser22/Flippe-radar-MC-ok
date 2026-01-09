"use client";

import { useState, useMemo, useEffect } from "react";
import { INITIAL_DATA } from "./lib/data";
import { Service } from "./lib/types";
import { CleaningCard } from "./components/CleaningCard";
import { ScoreGauge } from "./components/ScoreGauge";
import { WasteCounter } from "./components/WasteCounter";
import { Vault } from "./components/Vault";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [services, setServices] = useState<Service[]>(INITIAL_DATA);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  // Filter for "The Feed" - only show Dirty items, or maybe all items one by one? 
  // Prompt says "Decision Engine (Feed): A vertical list of 'Cleaning Tasks' (Cards)."
  // Usually this means items that need attention.
  // I will show items with status 'Dirty' first, then maybe others or just 'Dirty'.
  // Let's show "Dirty" items as tasks.
  const cleaningTasks = useMemo(() => services.filter(s => s.status === 'Dirty'), [services]);

  // Calculate metrics
  const totalItems = services.length;
  const cleanItems = services.filter(s => s.status === 'Clean' || s.status === 'Optimized').length;
  // Cleanliness Score
  const score = totalItems > 0 ? Math.round((cleanItems / totalItems) * 100) : 100;

  // Potential Annual Savings (from Dirty items)
  const potentialSavings = useMemo(() => {
    return cleaningTasks.reduce((acc, curr) => acc + (curr.price * 12), 0);
  }, [cleaningTasks]);

  const handleSlash = (id: string) => {
    // Remove (cancel)
    setServices(prev => prev.filter(s => s.id !== id));
  };

  const handleKeep = (id: string) => {
    // Mark as Clean
    setServices(prev => prev.map(s => s.id === id ? { ...s, status: 'Clean', reason: undefined } : s));
  };

  const handleSwitch = (id: string) => {
    // Optimize (maybe lower price or just mark optimized)
    setServices(prev => prev.map(s => s.id === id ? { ...s, status: 'Optimized', reason: undefined } : s));
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#050505] pb-20">
      {/* Header */}
      <header className="px-6 py-6 flex justify-between items-center border-b border-[#1A1A1A] bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tighter text-[#D4AF37]">
          SubKleen
        </div>
        <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#333]"></div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-16">
        
        {/* Dashboard / Stream */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-center p-8 bg-[#121212]/50 border border-[#1A1A1A] rounded-3xl backdrop-blur-sm">
                <h2 className="text-gray-500 uppercase tracking-widest text-xs mb-6">Optimization Level</h2>
                <ScoreGauge score={score} />
            </div>
            <div className="flex flex-col items-center p-8 bg-[#121212]/50 border border-[#1A1A1A] rounded-3xl backdrop-blur-sm">
                <WasteCounter amount={potentialSavings} />
            </div>
        </section>

        {/* The Decision Engine */}
        <section>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl text-white font-medium tracking-wide">The Decision Engine</h2>
                <span className="text-[#D4AF37] text-sm bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/20">
                    {cleaningTasks.length} Issues Detected
                </span>
            </div>
            
            <div className="max-w-2xl mx-auto">
                <AnimatePresence mode="popLayout">
                    {cleaningTasks.map(service => (
                        <CleaningCard 
                            key={service.id} 
                            service={service} 
                            onSlash={handleSlash}
                            onKeep={handleKeep}
                            onSwitch={handleSwitch}
                        />
                    ))}
                </AnimatePresence>
                {cleaningTasks.length === 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        className="text-center py-20 text-gray-500"
                    >
                        <p className="text-lg">All clean. Finances optimized.</p>
                    </motion.div>
                )}
            </div>
        </section>

        {/* The Vault */}
        <section>
             <h2 className="text-xl text-white font-medium tracking-wide mb-8">The Vault</h2>
             <Vault services={services} />
        </section>

      </main>
    </div>
  );
}
