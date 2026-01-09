"use client";

import { Service } from "../lib/types";

interface VaultProps {
  services: Service[];
}

const VaultGroup = ({ title, services, color }: { title: string; services: Service[]; color: string }) => (
  <div className="flex-1 min-w-[300px] bg-[#121212] border border-[#1A1A1A] rounded-2xl p-6">
    <div className="flex items-center gap-2 mb-6 border-b border-[#1A1A1A] pb-4">
      <div className={`w-2 h-2 rounded-full ${color}`} />
      <h3 className="text-white font-medium tracking-wide uppercase text-sm">{title}</h3>
      <span className="ml-auto text-gray-500 text-xs">{services.length} Items</span>
    </div>
    <div className="space-y-3">
      {services.map((s) => (
        <div key={s.id} className="flex justify-between items-center py-2 group hover:bg-[#1A1A1A] px-2 rounded transition-colors cursor-default">
          <span className="text-gray-300 text-sm group-hover:text-white transition-colors">{s.name}</span>
          <span className="text-gray-500 text-sm font-mono">{s.price} kr</span>
        </div>
      ))}
      {services.length === 0 && (
          <div className="text-gray-700 text-sm italic py-4 text-center">Empty</div>
      )}
    </div>
  </div>
);

export const Vault = ({ services }: VaultProps) => {
  const necessary = services.filter(s => s.group === 'Necessary');
  const lifestyle = services.filter(s => s.group === 'Lifestyle');
  const luxury = services.filter(s => s.group === 'Luxury');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <VaultGroup title="Necessary (Fixed)" services={necessary} color="bg-blue-500" />
      <VaultGroup title="Lifestyle (Value)" services={lifestyle} color="bg-green-500" />
      <VaultGroup title="Luxury (Wants)" services={luxury} color="bg-[#D4AF37]" />
    </div>
  );
};
