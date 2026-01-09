export type Group = 'Necessary' | 'Lifestyle' | 'Luxury';
export type Status = 'Clean' | 'Dirty' | 'Optimized';

export interface Service {
  id: string;
  name: string;
  price: number; // NOK
  group: Group;
  lastUsedDaysAgo: number;
  marketPrice?: number; // For Group 1 comparison
  category: string; // e.g., 'Streaming', 'Gym', 'Electricity'
  icon?: string;
  status?: Status; // Clean by default if undefined
  reason?: string; // Why it's dirty
}

export const GROUPS: Record<string, Group> = {
  NECESSARY: 'Necessary',
  LIFESTYLE: 'Lifestyle',
  LUXURY: 'Luxury',
};
