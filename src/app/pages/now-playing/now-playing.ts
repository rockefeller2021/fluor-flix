import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie } from '../../core/interfaces/tmdb.interfaces';
import { MediaCardComponent } from '../../shared/components/media-card/media-card';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';

@Component({
  selector: 'app-now-playing',
  standalone: true,
  imports: [CommonModule, MediaCardComponent, SpinnerComponent],
  templateUrl: './now-playing.html',
})
export class NowPlayingComponent implements OnInit {
  private tmdbApi = inject(TmdbApiService);
  public movies = signal<Movie[]>([]);
  public isLoading = signal(true);

  ngOnInit(): void {
    this.tmdbApi.getNowPlayingMovies().subscribe(res => {
      this.movies.set(res.results);
      this.isLoading.set(false);
    });
  }
}
