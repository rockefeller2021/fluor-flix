import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin, map, switchMap } from 'rxjs';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { CastMember, Movie } from '../../core/interfaces/tmdb.interfaces'; // Asegúrate de tener CastMember en tus interfaces
import { SpinnerComponent } from '../../shared/components/spinner/spinner';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, SpinnerComponent, RouterLink],
  templateUrl: './detail.html',
})
export class DetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private tmdbApi = inject(TmdbApiService);
  private sanitizer = inject(DomSanitizer);

  public movie = signal<Movie | null>(null);
  public cast = signal<CastMember[]>([]);
  public trailerUrl = signal<SafeResourceUrl | null>(null);
  public isTrailerModalOpen = signal(false); // <-- AÑADE ESTA LÍNEA
  public isLoading = signal(true);

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const movieId = Number(params.get('id'));

        // Usamos forkJoin para lanzar las dos peticiones a la vez
        return forkJoin({
          details: this.tmdbApi.getMovieDetails(movieId),
          credits: this.tmdbApi.getMovieCredits(movieId),
          videos: this.tmdbApi.getMovieVideos(movieId)
        });
      })
    ).subscribe({
      next: ({ details, credits, videos  }) => {
        this.movie.set(details);
        // Nos quedamos solo con los primeros 10 actores para no saturar
        this.cast.set(credits.cast.slice(0, 10));
        this.trailerUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videos.results[0].key}`));
        this.isLoading.set(false);
      },
      error: err => {
        console.error('Error cargando los detalles de la película:', err);
        this.isLoading.set(false);
      }
    });
  }

  getBackdropUrl(path: string | undefined): string {
    return path ? `https://image.tmdb.org/t/p/original${path}` : '';
  }

  // En: src/app/pages/detail/detail.component.ts

getPosterUrl(path: string | null | undefined): string {
  // Si el 'path' existe (no es null ni undefined), construye la URL.
  if (path) {
    return `https://image.tmdb.org/t/p/w500${path}`;
  }
  // Si no, devuelve la ruta a una imagen de reemplazo.
  // Es buena idea tener un placeholder diferente para actores sin foto.
  return 'assets/images/no-actor-photo.png';
}
}
