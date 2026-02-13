import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '../models/user.model';
import { Pilot, PilotStatus } from '../models/pilot.model';
import { StorageService } from './storage.service';
import { DEFAULT_RANKS } from '../models/rank.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  private readonly PILOT_KEY = 'current_pilot';

  private currentUserSignal = signal<User | null>(null);
  private currentPilotSignal = signal<Pilot | null>(null);

  currentUser = this.currentUserSignal.asReadonly();
  currentPilot = this.currentPilotSignal.asReadonly();
  isAuthenticated = computed(() => this.currentUserSignal() !== null);

  constructor(
    private router: Router,
    private storage: StorageService
  ) {
    this.loadStoredAuth();
  }

  private loadStoredAuth(): void {
    const token = this.storage.getItem<string>(this.TOKEN_KEY);
    const user = this.storage.getItem<User>(this.USER_KEY);
    const pilot = this.storage.getItem<Pilot>(this.PILOT_KEY);

    if (token && user) {
      this.currentUserSignal.set(user);
      this.currentPilotSignal.set(pilot);
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return of({
      user: {
        id: '1',
        email: credentials.email,
        name: 'Matheus Pietro',
        pilotId: 'TWG001',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      token: 'mock_jwt_token_' + Date.now(),
      pilot: {
        id: 'TWG001',
        userId: '1',
        callsign: 'TWG001',
        name: 'Matheus Pietro',
        rank: DEFAULT_RANKS[4],
        totalHours: 1240,
        totalFlights: 156,
        totalDistance: 89500,
        joinedDate: new Date('2024-01-15'),
        lastFlightDate: new Date(),
        status: PilotStatus.ACTIVE
      }
    }).pipe(
      delay(800),
      tap(response => this.setAuth(response)),
      catchError(() => throwError(() => new Error('Login failed')))
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    if (data.password !== data.confirmPassword) {
      return throwError(() => new Error('Passwords do not match'));
    }

    return of({
      user: {
        id: '1',
        email: data.email,
        name: data.name,
        pilotId: 'TWG001',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      token: 'mock_jwt_token_' + Date.now(),
      pilot: {
        id: 'TWG001',
        userId: '1',
        callsign: 'TWG001',
        name: data.name,
        rank: DEFAULT_RANKS[0],
        totalHours: 0,
        totalFlights: 0,
        totalDistance: 0,
        joinedDate: new Date(),
        status: PilotStatus.ACTIVE
      }
    }).pipe(
      delay(800),
      tap(response => this.setAuth(response))
    );
  }

  logout(): void {
    this.currentUserSignal.set(null);
    this.currentPilotSignal.set(null);
    this.storage.removeItem(this.TOKEN_KEY);
    this.storage.removeItem(this.USER_KEY);
    this.storage.removeItem(this.PILOT_KEY);
    this.router.navigate(['/login']);
  }

  private setAuth(response: AuthResponse): void {
    this.storage.setItem(this.TOKEN_KEY, response.token);
    this.storage.setItem(this.USER_KEY, response.user);
    if (response.pilot) {
      this.storage.setItem(this.PILOT_KEY, response.pilot);
      this.currentPilotSignal.set(response.pilot);
    }
    this.currentUserSignal.set(response.user);
  }

  getToken(): string | null {
    return this.storage.getItem<string>(this.TOKEN_KEY);
  }
}
