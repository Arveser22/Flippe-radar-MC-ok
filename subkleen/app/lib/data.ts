import { Service } from './types';

const RAW_SERVICES: Omit<Service, 'status' | 'reason'>[] = [
  // Group 1: Necessary (Fixed)
  { id: '1', name: 'Fjordkraft', price: 1500, group: 'Necessary', category: 'Electricity', lastUsedDaysAgo: 1, marketPrice: 1200 }, // Overpriced
  { id: '2', name: 'Husleie (Rent)', price: 12000, group: 'Necessary', category: 'Rent', lastUsedDaysAgo: 0 },
  { id: '3', name: 'Gjensidige', price: 800, group: 'Necessary', category: 'Insurance', lastUsedDaysAgo: 0, marketPrice: 750 },
  { id: '4', name: 'Telenor Fiber', price: 999, group: 'Necessary', category: 'Internet', lastUsedDaysAgo: 0, marketPrice: 799 }, // Overpriced
  { id: '5', name: 'Telia Mobil', price: 499, group: 'Necessary', category: 'Mobile', lastUsedDaysAgo: 0, marketPrice: 399 }, // Overpriced
  { id: '6', name: 'Kommunale Avgifter', price: 2500, group: 'Necessary', category: 'Utilities', lastUsedDaysAgo: 30 },
  { id: '7', name: 'Lånekassen', price: 1500, group: 'Necessary', category: 'Loan', lastUsedDaysAgo: 0 },
  { id: '8', name: 'Ruter Månedskort', price: 853, group: 'Necessary', category: 'Transport', lastUsedDaysAgo: 2 },
  
  // Group 2: Lifestyle (Value-add)
  { id: '9', name: 'SATS', price: 700, group: 'Lifestyle', category: 'Gym', lastUsedDaysAgo: 2 },
  { id: '10', name: 'EVO Fitness', price: 399, group: 'Lifestyle', category: 'Gym', lastUsedDaysAgo: 45 }, // Inactive
  { id: '11', name: 'ChatGPT Plus', price: 240, group: 'Lifestyle', category: 'Tools', lastUsedDaysAgo: 1 },
  { id: '12', name: 'Adobe CC', price: 600, group: 'Lifestyle', category: 'Tools', lastUsedDaysAgo: 5 },
  { id: '13', name: 'Github Copilot', price: 110, group: 'Lifestyle', category: 'Tools', lastUsedDaysAgo: 1 },
  { id: '14', name: 'Helseforsikring', price: 400, group: 'Lifestyle', category: 'Insurance', lastUsedDaysAgo: 0 },
  { id: '15', name: 'Morgenlevering', price: 300, group: 'Lifestyle', category: 'Food', lastUsedDaysAgo: 14 },
  { id: '16', name: 'Vipps', price: 50, group: 'Lifestyle', category: 'Finance', lastUsedDaysAgo: 3 },
  
  // Group 3: Luxury (Non-essentials)
  { id: '17', name: 'Netflix Premium', price: 159, group: 'Luxury', category: 'Streaming', lastUsedDaysAgo: 2 },
  { id: '18', name: 'HBO Max', price: 99, group: 'Luxury', category: 'Streaming', lastUsedDaysAgo: 20 }, // Least used
  { id: '19', name: 'Disney+', price: 119, group: 'Luxury', category: 'Streaming', lastUsedDaysAgo: 25 }, // Least used
  { id: '20', name: 'Viaplay', price: 749, group: 'Luxury', category: 'Streaming', lastUsedDaysAgo: 35 }, // Inactive + Redundant
  { id: '21', name: 'Spotify Duo', price: 189, group: 'Luxury', category: 'Music', lastUsedDaysAgo: 0 },
  { id: '22', name: 'Foodora Pro', price: 99, group: 'Luxury', category: 'Food', lastUsedDaysAgo: 40 }, // Inactive
  { id: '23', name: 'Wolt+', price: 119, group: 'Luxury', category: 'Food', lastUsedDaysAgo: 2 },
  { id: '24', name: 'Storytel', price: 229, group: 'Luxury', category: 'Books', lastUsedDaysAgo: 60 }, // Inactive
  { id: '25', name: 'PlayStation Plus', price: 150, group: 'Luxury', category: 'Gaming', lastUsedDaysAgo: 10 },
  { id: '26', name: 'Xbox Game Pass', price: 149, group: 'Luxury', category: 'Gaming', lastUsedDaysAgo: 42 }, // Inactive
  { id: '27', name: 'Amazon Prime', price: 69, group: 'Luxury', category: 'Streaming', lastUsedDaysAgo: 15 },
  { id: '28', name: 'Apple One', price: 300, group: 'Luxury', category: 'Bundle', lastUsedDaysAgo: 1 },
  { id: '29', name: 'VG+', price: 99, group: 'Luxury', category: 'News', lastUsedDaysAgo: 5 },
  { id: '30', name: 'Aftenposten', price: 299, group: 'Luxury', category: 'News', lastUsedDaysAgo: 28 },
];

export function analyzeFinances(services: Omit<Service, 'status' | 'reason'>[] = RAW_SERVICES): Service[] {
  const analyzed = services.map(s => ({ ...s, status: 'Clean' as const, reason: undefined as string | undefined }));
  
  // 1. Inactivity Logic: > 30 days
  analyzed.forEach(service => {
    if (service.lastUsedDaysAgo > 30) {
      service.status = 'Dirty';
      service.reason = 'Unused for 30+ days';
    }
  });

  // 2. Market Price Alert: Group 1 > 10% above market
  analyzed.forEach(service => {
    if (service.group === 'Necessary' && service.marketPrice) {
      const threshold = service.marketPrice * 1.10;
      if (service.price > threshold) {
        service.status = 'Dirty';
        service.reason = `Price is ${(service.price / service.marketPrice * 100 - 100).toFixed(0)}% above market avg`;
      }
    }
  });

  // 3. Redundancy: Group 3 > 3 items (specifically streaming)
  const luxuryStreaming = analyzed.filter(s => s.group === 'Luxury' && s.category === 'Streaming');
  if (luxuryStreaming.length > 3) {
    // Flag the least used ones until only 3 are "Clean" (or fewer)
    // Actually, prompt says "flag the least used for Rotation"
    // Let's sort by usage
    const sortedByUsage = [...luxuryStreaming].sort((a, b) => b.lastUsedDaysAgo - a.lastUsedDaysAgo); // Descending days ago (least used first)
    
    // Flag all but top 3 as dirty if not already dirty
    for (let i = 0; i < sortedByUsage.length - 3; i++) {
      const s = sortedByUsage[i];
      if (s.status === 'Clean') {
        const target = analyzed.find(x => x.id === s.id);
        if (target) {
          target.status = 'Dirty';
          target.reason = 'Redundant service: Suggest Rotation';
        }
      }
    }
  }

  return analyzed as Service[];
}

export const INITIAL_DATA = analyzeFinances();
