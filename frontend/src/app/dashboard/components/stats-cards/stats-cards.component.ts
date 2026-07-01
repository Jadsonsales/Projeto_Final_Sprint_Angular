import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { VehicleService } from '../../../core/services/vehicle.service';
import { Veiculo } from '../../../core/models/veiculo.model';

@Component({
  selector: 'app-stats-cards',
  templateUrl: './stats-cards.component.html',
  styleUrls: ['./stats-cards.component.css'],
})
export class StatsCardsComponent implements OnInit, OnDestroy {
  vehicle: Veiculo | null = null;

  private destroy$ = new Subject<void>();

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    // Atualiza os 3 cards conforme o modelo selecionado no card de busca
    this.vehicleService.selectedVehicle$
      .pipe(
        takeUntil(this.destroy$),
        filter((vehicle): vehicle is Veiculo => !!vehicle)
      )
      .subscribe((vehicle) => (this.vehicle = vehicle));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
