"use client";

import { motion } from "framer-motion";
import { Service } from "../lib/types";
import { Trash2, RefreshCw, CheckCircle, AlertCircle } from "lucide-react";

interface CleaningCardProps {
  service: Service;
  onSlash: (id: string) => void;
  onKeep: (id: string) => void;
  onSwitch: (id: string) => void;
}

export const CleaningCard = ({ service, onSlash, onKeep, onSwitch }: CleaningCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
      className="bg-[#121212] border border-[#1A1A1A] rounded-xl p-5 mb-4 relative overflow-hidden group"
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-[#D4AF37] font-bold">
                {service.name.charAt(0)}
            </div>
            <div>
                <h3 className="text-white font-medium text-lg tracking-wide">{service.name}</h3>
                <p className="text-gray-500 text-sm">{service.category} • {service.group}</p>
            </div>
        </div>
        <div className="text-right">
            <div className="text-white font-semibold text-lg">{service.price} NOK</div>
            <div className="text-xs text-gray-600">per month</div>
        </div>
      </div>

      {service.reason && (
          <div className="mt-4 flex items-center gap-2 text-[#D4AF37] text-sm bg-[#D4AF37]/10 p-2 rounded border border-[#D4AF37]/20">
              <AlertCircle size={14} />
              <span>{service.reason}</span>
          </div>
      )}

      <div className="mt-6 flex gap-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
        <button 
            onClick={() => onSlash(service.id)}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 transition-colors text-sm font-medium"
        >
            <Trash2 size={16} /> Slash
        </button>
        {service.reason ? (
            <button 
                onClick={() => onSwitch(service.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/20 transition-colors text-sm font-medium"
            >
                <RefreshCw size={16} /> Optimize
            </button>
        ) : (
             <button 
                onClick={() => onKeep(service.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white border border-green-500/20 transition-colors text-sm font-medium"
            >
                <CheckCircle size={16} /> Keep
            </button>
        )}
      </div>
    </motion.div>
  );
};
