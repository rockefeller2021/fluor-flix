import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie } from '../../core/interfaces/tmdb.interfaces';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';
import { MediaCardComponent } from '../../shared/components/media-card/media-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SpinnerComponent, MediaCardComponent],
  templateUrl: './home.html',
})
export class HomeComponent implements OnInit {
  private tmdbApi = inject(TmdbApiService);

  public isLoading = signal<boolean>(true);
  public popularMovies = signal<Movie[]>([]);

  ngOnInit(): void {
    this.tmdbApi.getPopularMovies().subscribe({
      next: (response) => {
        this.popularMovies.set(response.results);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }
}
