import { Component, inject, OnInit, signal } from '@angular/core';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie, Serie } from '../../core/interfaces/tmdb.interfaces';
import { MediaCardComponent } from "../../shared/components/media-card/media-card";
import { SpinnerComponent } from "../../shared/components/spinner/spinner";

@Component({
  selector: 'app-trending',
  imports: [MediaCardComponent, SpinnerComponent],
  templateUrl: './trending.html',
  styleUrl: './trending.css'
})
export class TrendingComponent implements OnInit {
  private tmdbApi = inject(TmdbApiService);
  public results = signal<(Movie | Serie)[]>([]);
  public isLoading = signal(true);
  public timeWindow = signal<'day' | 'week'>('week');

  ngOnInit(): void {
    this.fetchTrending();
  }

  fetchTrending(): void {
    this.isLoading.set(true);
    this.tmdbApi.getTrending(this.timeWindow()).subscribe(res => {
      this.results.set(res.results);
      this.isLoading.set(false);
    });
  }

  setTimeWindow(newWindow: 'day' | 'week'): void {
    this.timeWindow.set(newWindow);
    this.fetchTrending();
  }
}
