import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, forkJoin } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, takeUntil } from 'rxjs/operators';
import { VehicleService } from '../../../core/services/vehicle.service';
import { VehicleData } from '../../../core/models/vehicle-data.model';

// VINs disponíveis na API
const VINS = [
  '2FRHDUYS2Y63NHD22454',
  '2RFAASDY54E4HDU34874',
  '2FRHDUYS2Y63NHD22455',
  '2RFAASDY54E4HDU34875',
  '2FRHDUYS2Y63NHD22654',
  '2FRHDUYS2Y63NHD22854',
];

@Component({
  selector: 'app-vehicle-table',
  templateUrl: './vehicle-table.component.html',
  styleUrls: ['./vehicle-table.component.css'],
})
export class VehicleTableComponent implements OnInit, OnDestroy {
  allData: VehicleDataWithVin[] = [];
  filteredData: VehicleDataWithVin[] = [];
  vinSearch = '';

  private searchTerm$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    // Busca os dados de todos os VINs em paralelo
    forkJoin(VINS.map((vin) => this.vehicleService.getVehicleData(vin).pipe(
      map((data) => ({ ...data, vin }))
    )))
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.allData = data;
        this.filteredData = data;
      });

    // Busca por código (VIN) com debounce para não filtrar a cada tecla digitada
    this.searchTerm$
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        distinctUntilChanged(),
        map((term) => term.trim().toLowerCase())
      )
      .subscribe((term) => {
        this.filteredData = term
          ? this.allData.filter((item) => item.vin.toLowerCase().includes(term))
          : this.allData;
      });
  }

  onSearchChange(term: string): void {
    this.searchTerm$.next(term);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

interface VehicleDataWithVin extends VehicleData {
  vin: string;
}
