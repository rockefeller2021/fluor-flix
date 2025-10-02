import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, switchMap, tap } from 'rxjs/operators';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { ActorDetails } from '../../core/interfaces/tmdb.interfaces';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-actors',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent, RouterLink],
  templateUrl: './actors.html',
})
export class ActorsComponent {
  private tmdbApi = inject(TmdbApiService);

  public searchControl = new FormControl('');
  public foundActors = signal<ActorDetails[]>([]);
  public isLoading = signal(false);
  public hasSearched = signal(false); // Para saber si ya se hizo una búsqueda

  constructor() {
    this.searchControl.valueChanges.pipe(
      filter(query => !!query && query.trim().length > 2),
      debounceTime(400),
      distinctUntilChanged(),
      tap(() => {
        this.isLoading.set(true);
        this.hasSearched.set(true);
      }),
      switchMap(query => this.tmdbApi.searchActors(query!))
    ).subscribe(response => {
      this.foundActors.set(response.results.filter(a => a.profile_path));
      this.isLoading.set(false);
    });
  }

  getProfileUrl(path: string | null): string {
    return path ? `https://image.tmdb.org/t/p/w500${path}` : 'assets/images/no-actor-photo.png';
  }
}
