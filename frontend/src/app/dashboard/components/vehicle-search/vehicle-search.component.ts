import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  pluck,
  takeUntil,
} from 'rxjs/operators';
import { VehicleService } from '../../../core/services/vehicle.service';
import { Veiculo } from '../../../core/models/veiculo.model';

const VEHICLE_IMAGES: Record<string, string> = {
  Ranger: 'assets/img/ranger.png',
  Mustang: 'assets/img/mustang.png',
  Territory: 'assets/img/territory.png',
  'Bronco Sport': 'assets/img/broncoSport.png',
};

@Component({
  selector: 'app-vehicle-search',
  templateUrl: './vehicle-search.component.html',
  styleUrls: ['./vehicle-search.component.css'],
})
export class VehicleSearchComponent implements OnInit, OnDestroy {
  searchControl = new FormControl('', { nonNullable: true });

  allVehicles: Veiculo[] = [];
  filteredVehicles: Veiculo[] = [];
  showSuggestions = false;

  selectedVehicle: Veiculo | null = null;
  selectedImage = '';

  // Extrai apenas o nome do modelo (operador pluck) do veículo selecionado
  selectedVehicleName$: Observable<string>;

  private destroy$ = new Subject<void>();

  constructor(private vehicleService: VehicleService) {
    this.selectedVehicleName$ = this.vehicleService.selectedVehicle$.pipe(
      filter((vehicle): vehicle is Veiculo => !!vehicle),
      pluck('vehicle')
    );
  }

  ngOnInit(): void {
    // Busca as opções de preenchimento no back-end (GET /vehicle)
    this.vehicleService
      .getVehicles()
      .pipe(takeUntil(this.destroy$))
      .subscribe((vehicles) => {
        this.allVehicles = vehicles;
        this.filteredVehicles = vehicles;

        if (vehicles.length) {
          this.selectVehicle(vehicles[0]);
        }
      });

    // Filtro reativo do campo de busca por nome do modelo
    this.searchControl.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        distinctUntilChanged(),
        map((term) => term.trim().toLowerCase()),
        filter(() => this.allVehicles.length > 0)
      )
      .subscribe((term) => {
        this.filteredVehicles = term
          ? this.allVehicles.filter((v) => v.vehicle.toLowerCase().includes(term))
          : this.allVehicles;
        this.showSuggestions = true;
      });
  }

  selectVehicle(vehicle: Veiculo): void {
    this.selectedVehicle = vehicle;
    this.selectedImage = VEHICLE_IMAGES[vehicle.vehicle] ?? 'assets/img/ford.png';
    this.searchControl.setValue(vehicle.vehicle, { emitEvent: false });
    this.vehicleService.selectVehicle(vehicle);
    this.showSuggestions = false;
  }

  onFocus(): void {
    if (this.allVehicles.length) {
      this.showSuggestions = true;
    }
  }

  onBlur(): void {
    // pequeno delay para permitir o clique no item da lista antes de fechar
    setTimeout(() => (this.showSuggestions = false), 150);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
