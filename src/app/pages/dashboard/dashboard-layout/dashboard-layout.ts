import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ],
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayoutComponent {
  // Señales para controlar los menús. Empezamos con Populares abierto.
  public isPopularOpen = signal(true);
  public isMetricsOpen = signal(false);

  // Funciones para abrir/cerrar cada menú
  togglePopular(): void {
    this.isPopularOpen.update(value => !value);
  }

  toggleMetrics(): void {
    this.isMetricsOpen.update(value => !value);
  }
}
