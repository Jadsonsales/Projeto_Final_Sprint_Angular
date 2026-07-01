import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { VehicleSearchComponent } from './components/vehicle-search/vehicle-search.component';
import { StatsCardsComponent } from './components/stats-cards/stats-cards.component';
import { VehicleTableComponent } from './components/vehicle-table/vehicle-table.component';

@NgModule({
  declarations: [
    DashboardComponent,
    VehicleSearchComponent,
    StatsCardsComponent,
    VehicleTableComponent,
  ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, DashboardRoutingModule],
})
export class DashboardModule {}
