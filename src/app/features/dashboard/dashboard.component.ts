import { Component, AfterViewInit, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements AfterViewInit {
  @HostBinding('style.flex') flex = '1';
  @HostBinding('style.display') display = 'flex';
  private map!: L.Map;
  private markers: L.Marker[] = [];

  // Controle de rede ativa
  activeNetwork: 'vatsim' | 'ivao' | 'truewings' | 'all' = 'all';

  // Dados simulados de voos por rede
  vatsimFlights = [
    { callsign: 'BAW123', lat: -23.5505, lng: -46.6333, route: 'SBGR - EGLL', alt: '38,000ft' },
    { callsign: 'TAM456', lat: -22.9068, lng: -43.1729, route: 'SBRJ - SBSP', alt: '12,000ft' }
  ];

  ivaoFlights = [
    { callsign: 'AFR789', lat: -15.7975, lng: -47.8919, route: 'SBBR - LFPG', alt: '35,000ft' },
    { callsign: 'GLO321', lat: -19.6244, lng: -43.9714, route: 'SBCF - SBGL', alt: '28,000ft' }
  ];

  truewingsFlights = [
    { callsign: 'TWG101', lat: -23.4275, lng: -51.9375, route: 'SBLO - SBGR', alt: '15,000ft' },
    { callsign: 'TWG455', lat: -25.5284, lng: -49.1732, route: 'SBCT - SBBR', alt: '32,000ft' }
  ];

  ngAfterViewInit(): void {
    this.initMap();
    this.updateMapMarkers();
  }

  private initMap(): void {
    this.map = L.map('map', {
      zoomControl: false,
      attributionControl: false
    }).setView([-23.5505, -46.6333], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(this.map);
  }

  // Método para alternar entre redes
  selectNetwork(network: 'vatsim' | 'ivao' | 'truewings' | 'all'): void {
    this.activeNetwork = network;
    this.updateMapMarkers();
  }

  // Atualiza os marcadores no mapa baseado na rede selecionada
  private updateMapMarkers(): void {
    // Remove marcadores antigos
    this.markers.forEach(marker => marker.remove());
    this.markers = [];

    let flightsToShow: any[] = [];

    // Seleciona quais voos mostrar
    switch (this.activeNetwork) {
      case 'vatsim':
        flightsToShow = this.vatsimFlights;
        break;
      case 'ivao':
        flightsToShow = this.ivaoFlights;
        break;
      case 'truewings':
        flightsToShow = this.truewingsFlights;
        break;
      case 'all':
        flightsToShow = [...this.vatsimFlights, ...this.ivaoFlights, ...this.truewingsFlights];
        break;
    }

    // Adiciona os marcadores ao mapa
    flightsToShow.forEach(flight => {
      const color = this.getNetworkColor(flight.callsign);
      const planeIcon = L.divIcon({
        className: 'custom-plane-icon',
        html: `<svg viewBox="0 0 24 24" fill="${color}" style="filter: drop-shadow(0 0 8px ${color}); transform: rotate(45deg); width: 24px; height: 24px;">
                <path d="M21,16V14L13,9V3.5A1.5,1.5 0 0,0 11.5,2A1.5,1.5 0 0,0 10,3.5V9L2,14V16L10,13.5V19L8,20.5V22L11.5,21L15,22V20.5L13,19V13.5L21,16Z"/>
               </svg>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker([flight.lat, flight.lng], { icon: planeIcon })
        .bindPopup(`
          <strong>${flight.callsign}</strong><br>
          ${flight.route}<br>
          ${flight.alt}
        `)
        .addTo(this.map);

      this.markers.push(marker);
    });
  }

  // Define a cor do marcador baseado na rede
  private getNetworkColor(callsign: string): string {
    if (callsign.startsWith('TWG')) return '#00e5ff'; // True Wings - Cyan
    if (callsign.startsWith('BAW') || callsign.startsWith('TAM')) return '#00ff88'; // VATSIM - Verde
    return '#ff6b00'; // IVAO - Laranja
  }

  // Retorna o número total de pilotos online
  getTotalPilots(): number {
    switch (this.activeNetwork) {
      case 'vatsim': return this.vatsimFlights.length;
      case 'ivao': return this.ivaoFlights.length;
      case 'truewings': return this.truewingsFlights.length;
      case 'all': return this.vatsimFlights.length + this.ivaoFlights.length + this.truewingsFlights.length;
    }
  }

  // Retorna o status da rede
  getNetworkStatus(): string {
    switch (this.activeNetwork) {
      case 'vatsim': return 'VATSIM CONNECTED';
      case 'ivao': return 'IVAO CONNECTED';
      case 'truewings': return 'TRUE WINGS ONLINE';
      case 'all': return 'ALL NETWORKS';
    }
  }
}
