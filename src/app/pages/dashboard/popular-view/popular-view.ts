import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, switchMap, tap } from 'rxjs/operators';
import { TmdbApiService } from '../../../core/services/tmdb-api.service';
import { Genre, Movie, Serie } from '../../../core/interfaces/tmdb.interfaces';
import { MediaCardComponent } from '../../../shared/components/media-card/media-card';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner';

@Component({
  selector: 'app-popular-view',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MediaCardComponent, SpinnerComponent],
  templateUrl: './popular-view.html',
})
export class PopularViewComponent implements OnInit {
  private fb = inject(FormBuilder);
  private tmdbApi = inject(TmdbApiService);

  public genres = signal<Genre[]>([]);
  public results = signal<(Movie | Serie)[]>([]);
  public isLoading = signal(true);

  // Formulario reactivo para los filtros
  public filterForm = this.fb.group({
    mediaType: ['movie'],
    genre: [''],
    sortBy: ['popularity.desc'],
    year: [''] // <-- AÑADE ESTE NUEVO CONTROL
  });

  ngOnInit(): void {
    this.tmdbApi.getGenres().subscribe(res => this.genres.set(res.genres));

    this.filterForm.valueChanges.pipe(
      tap(() => this.isLoading.set(true)),
      debounceTime(400), // Un poco más de tiempo para que el usuario termine de teclear el año
      switchMap(formValues => {
        const mediaType = formValues.mediaType === 'tv' ? 'tv' : 'movie';

        // Construimos los filtros dinámicamente
        const filters: Record<string, string> = {
          sort_by: formValues.sortBy || 'popularity.desc',
          with_genres: formValues.genre || ''
        };

        // Añadimos el filtro de año según el tipo de medio
        if (formValues.year) {
          if (mediaType === 'movie') {
            filters['primary_release_year'] = formValues.year;
          } else {
            filters['first_air_date_year'] = formValues.year;
          }
        }

        return this.tmdbApi.discover(mediaType, filters);
      })
    ).subscribe(response => {
      this.results.set(response.results);
      this.isLoading.set(false);
    });

    this.filterForm.patchValue({});
  }
}
