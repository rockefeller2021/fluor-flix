import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { switchMap, tap } from 'rxjs/operators';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie, Serie, ActorCredit } from '../../core/interfaces/tmdb.interfaces';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';
import { MediaCardComponent } from '../../shared/components/media-card/media-card';

// Un tipo para manejar los resultados mezclados de la API
type SearchResult = Movie | Serie | ActorCredit;

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, SpinnerComponent, MediaCardComponent],
  templateUrl: './search.html',
})
export class SearchComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private tmdbApi = inject(TmdbApiService);

  public results = signal<SearchResult[]>([]);
  public query = signal('');
  public isLoading = signal(true);

  ngOnInit(): void {
    this.route.queryParamMap.pipe(
      tap(params => {
        this.query.set(params.get('q') ?? '');
        this.isLoading.set(true);
        this.results.set([]); // Limpiamos resultados anteriores
      }),
      switchMap(params => this.tmdbApi.searchByTitle(params.get('q') ?? ''))
    ).subscribe({
      next: (response) => {
        // La API de búsqueda a veces incluye personas, los filtramos si no tienen foto
        // y nos aseguramos de que sean películas o series para nuestra MediaCard.
        const filteredResults = response.results.filter(
          item => (item.media_type === 'movie' || item.media_type === 'tv') && item.poster_path
        );
        this.results.set(filteredResults);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error en la búsqueda:', err);
        this.isLoading.set(false);
      }
    });
  }
}
