export interface Rank {
  id: string;
  name: string;
  shortName: string;
  minHours: number;
  maxHours?: number;
  color: string;
  icon?: string;
  order: number;
}

export const DEFAULT_RANKS: Rank[] = [
  { id: '1', name: 'Cadet', shortName: 'CDT', minHours: 0, maxHours: 49, color: '#666666', order: 1 },
  { id: '2', name: 'Second Officer', shortName: 'SO', minHours: 50, maxHours: 149, color: '#00ff88', order: 2 },
  { id: '3', name: 'First Officer', shortName: 'FO', minHours: 150, maxHours: 499, color: '#00e5ff', order: 3 },
  { id: '4', name: 'Senior First Officer', shortName: 'SFO', minHours: 500, maxHours: 999, color: '#ff6b00', order: 4 },
  { id: '5', name: 'Captain', shortName: 'CPT', minHours: 1000, maxHours: 2499, color: '#ffd700', order: 5 },
  { id: '6', name: 'Senior Captain', shortName: 'SCPT', minHours: 2500, color: '#ff1493', order: 6 }
];
