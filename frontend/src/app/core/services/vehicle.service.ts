import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Veiculo } from '../models/veiculo.model';
import { VehicleData } from '../models/vehicle-data.model';

const API_URL = 'http://localhost:3001';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  // Estado compartilhado: veículo selecionado no card de busca 
  // é consumido pelos cards de estatísticas (Passo 9) e pela imagem central
  private selectedVehicleSubject = new BehaviorSubject<Veiculo | null>(null);
  selectedVehicle$ = this.selectedVehicleSubject.asObservable();

  private vehicles$?: Observable<Veiculo[]>;

  constructor(private http: HttpClient) {}

  getVehicles(): Observable<Veiculo[]> {
    if (!this.vehicles$) {
      this.vehicles$ = this.http
        .get<{ vehicles: Veiculo[] }>(`${API_URL}/vehicles`)
        .pipe(
          map((response) => response.vehicles),
          shareReplay(1)
        );
    }
    return this.vehicles$;
  }

  getVehicleData(vin: string): Observable<VehicleData> {
    return this.http.post<VehicleData>(`${API_URL}/vehicleData`, { vin });
  }

  selectVehicle(vehicle: Veiculo): void {
    this.selectedVehicleSubject.next(vehicle);
  }
}
