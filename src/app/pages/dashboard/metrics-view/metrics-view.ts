import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, of } from 'rxjs';
import { switchMap, map, startWith, debounceTime } from 'rxjs/operators';
import { TmdbApiService } from '../../../core/services/tmdb-api.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner';
import { Movie } from '../../../core/interfaces/tmdb.interfaces';
import { RouterLink } from '@angular/router';
// 1. Importa las herramientas para formularios reactivos
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-metrics-view',
  standalone: true,
  // 2. Añade ReactiveFormsModule a los imports
  imports: [CommonModule, SpinnerComponent, RouterLink, ReactiveFormsModule],
  templateUrl: './metrics-view.html',
})
export class MetricsViewComponent implements OnInit {
  private tmdbApi = inject(TmdbApiService);
  private fb = inject(FormBuilder); // 3. Inyecta el FormBuilder

  public topMovies = signal<Movie[]>([]);
  public isLoading = signal(true);

  // 4. Crea el formulario para el filtro
  public filterForm = this.fb.group({
    // Por defecto, muestra el año actual
    year: [new Date().getFullYear()]
  });

  ngOnInit(): void {
    // 5. Reemplaza la lógica de ngOnInit por esta versión reactiva
    this.filterForm.controls.year.valueChanges.pipe(
      startWith(this.filterForm.controls.year.value), // Para la carga inicial
      debounceTime(500), // Espera a que el usuario termine de teclear
      switchMap(year => {
        this.isLoading.set(true);
        if (!year) return of({ results: [] }); // Si el año está vacío, no busques nada

        const filters = {
          'sort_by': 'revenue.desc',
          'primary_release_year': year.toString()
        };
        return this.tmdbApi.discover('movie', filters);
      }),
      map(response => response.results.slice(0, 10)),
      switchMap(movies => {
        if (movies.length === 0) return of([]); // Usa 'of' para devolver un observable vacío
        const detailRequests = movies.map(movie => this.tmdbApi.getMovieDetails(movie.id));
        return forkJoin(detailRequests);
      }),
    ).subscribe({
      next: (detailedMovies) => {
        this.topMovies.set(detailedMovies);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar las películas más taquilleras:', err);
        this.isLoading.set(false);
      }
    });
  }

  getPosterUrl(path: string | null | undefined): string {
    return path ? `https://image.tmdb.org/t/p/w200${path}` : 'assets/placeholder.png';
  }
}
