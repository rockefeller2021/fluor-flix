import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie } from '../../core/interfaces/tmdb.interfaces';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';
import { MediaCardComponent } from '../../shared/components/media-card/media-card';

@Component({
  selector: 'app-genre',
  standalone: true,
  imports: [CommonModule, SpinnerComponent, MediaCardComponent],
  templateUrl: './genre.html',
})
export class GenreComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private tmdbApi = inject(TmdbApiService);

  public movies = signal<Movie[]>([]);
  public isLoading = signal(true);
  public genreTitle = signal(''); // Para guardar el nombre del género

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        this.isLoading.set(true);
        const genreId = Number(params.get('id'));
        // Aquí podrías también buscar el nombre del género para mostrarlo en el título
        return this.tmdbApi.getMoviesByGenre(genreId);
      })
    ).subscribe(response => {
      this.movies.set(response.results);
      this.isLoading.set(false);
    });
  }
}
