import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie } from '../../core/interfaces/tmdb.interfaces';
import { MediaCardComponent } from '../../shared/components/media-card/media-card';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';

@Component({
  selector: 'app-upcoming',
  standalone: true,
  imports: [CommonModule, MediaCardComponent, SpinnerComponent],
  templateUrl: './upcoming.html',
})
export class UpcomingComponent implements OnInit {
  private tmdbApi = inject(TmdbApiService);
  public movies = signal<Movie[]>([]);
  public isLoading = signal(true);

  ngOnInit(): void {
    // La única diferencia con el otro componente es esta llamada
    this.tmdbApi.getUpcomingMovies().subscribe(res => {
      this.movies.set(res.results);
      this.isLoading.set(false);
    });
  }
}
