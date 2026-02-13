import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Pilot, PilotStats } from '../models/pilot.model';

@Injectable({
  providedIn: 'root'
})
export class PilotService {

  getPilotById(id: string): Observable<Pilot> {
    return of({} as Pilot).pipe(delay(500));
  }

  getPilotStats(pilotId: string): Observable<PilotStats> {
    return of({
      totalHours: 1240,
      totalFlights: 156,
      totalDistance: 89500,
      averageFlightTime: 475,
      averageLandingRate: -120,
      onTimePercentage: 94.5,
      mostFlownAircraft: 'B738',
      mostFlownRoute: 'SBGR-SBRJ'
    }).pipe(delay(500));
  }

  updatePilot(id: string, data: Partial<Pilot>): Observable<Pilot> {
    return of({} as Pilot).pipe(delay(500));
  }
}
