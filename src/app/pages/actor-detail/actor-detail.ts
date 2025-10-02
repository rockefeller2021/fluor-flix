import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin, switchMap } from 'rxjs';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { ActorDetails, ActorCredit } from '../../core/interfaces/tmdb.interfaces';
import { SpinnerComponent } from '../../shared/components/spinner/spinner';
import { MediaCardComponent } from '../../shared/components/media-card/media-card';

@Component({
  selector: 'app-actor-detail',
  standalone: true,
  imports: [CommonModule, SpinnerComponent, MediaCardComponent, RouterLink],
  templateUrl: './actor-detail.html',
})
export class ActorDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private tmdbApi = inject(TmdbApiService);

  public actor = signal<ActorDetails | null>(null);
  public credits = signal<ActorCredit[]>([]);
  public isLoading = signal(true);

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const actorId = Number(params.get('id'));
        return forkJoin({
          details: this.tmdbApi.getActorDetails(actorId),
          credits: this.tmdbApi.getActorCredits(actorId),
        });
      })
    ).subscribe({
      next: ({ details, credits }) => {
        this.actor.set(details);
        // Filtramos créditos sin póster para que no se vea feo y ordenamos por fecha
        const sortedCredits = credits.cast
          .filter(c => c.poster_path)
          .sort((a, b) => {
            const dateA = new Date(a.release_date || a.first_air_date || 0).getTime();
            const dateB = new Date(b.release_date || b.first_air_date || 0).getTime();
            return dateB - dateA;
          });
        this.credits.set(sortedCredits);
        this.isLoading.set(false);
      },
      error: err => {
        console.error('Error cargando detalles del actor:', err);
        this.isLoading.set(false);
      }
    });
  }

  getProfileUrl(path: string | undefined): string {
    return path ? `https://image.tmdb.org/t/p/h632${path}` : 'assets/placeholder.png';
  }
}
