import { Rank } from './rank.model';

export interface Pilot {
  id: string;
  userId: string;
  callsign: string;
  name: string;
  rank: Rank;
  totalHours: number;
  totalFlights: number;
  totalDistance: number;
  joinedDate: Date;
  lastFlightDate?: Date;
  location?: string;
  bio?: string;
  avatar?: string;
  status: PilotStatus;
}

export enum PilotStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ON_FLIGHT = 'ON_FLIGHT'
}

export interface PilotStats {
  totalHours: number;
  totalFlights: number;
  totalDistance: number;
  averageFlightTime: number;
  averageLandingRate: number;
  onTimePercentage: number;
  mostFlownAircraft: string;
  mostFlownRoute: string;
}
