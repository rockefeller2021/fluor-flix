import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TmdbApiService } from '../../../core/services/tmdb-api.service';
import { Genre } from '../../../core/interfaces/tmdb.interfaces';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, SpinnerComponent],
  templateUrl: './sidebar.html',
})
export class SidebarComponent implements OnInit {
  private tmdbApi = inject(TmdbApiService);

  public genres = signal<Genre[]>([]);
  public isLoading = signal(true);
  public isGenresOpen = signal(false);
  public isDashboardOpen = signal(false);
  public isCineOpen = signal(false); // <-- AÑADE ESTA SEÑAL


  ngOnInit(): void {
    this.tmdbApi.getGenres().subscribe({
      next: (response) => {
        this.genres.set(response.genres);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error cargando los géneros:', err);
        this.isLoading.set(false);
      }
    });

  }

  // Función para abrir/cerrar el menú
  toggleGenres(): void {
    this.isGenresOpen.update(value => !value);
  }

  // AÑADE ESTA FUNCIÓN
  toggleDashboard(): void {
    this.isDashboardOpen.update(value => !value);
  }

  // AÑADE ESTA FUNCIÓN
  toggleCine(): void {
    this.isCineOpen.update(value => !value);
  }
}
