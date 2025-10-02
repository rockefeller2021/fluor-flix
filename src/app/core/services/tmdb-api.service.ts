import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Movie, Genre, ActorDetails, ActorCredit, Serie, CastMember, Video } from '../interfaces/tmdb.interfaces';

@Injectable({
  providedIn: 'root'
})
export class TmdbApiService {
  private http = inject(HttpClient);
  private apiUrl = environment.tmdb.apiUrl;
  private apiKey = environment.tmdb.apiKey;

  private getCommonParams(): HttpParams {
    return new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', 'es-ES');
  }

  getPopularMovies(): Observable<ApiResponse<Movie>> {
    const params = this.getCommonParams();
    return this.http.get<ApiResponse<Movie>>(`${this.apiUrl}/movie/popular`, { params });
  }

  getGenres(): Observable<{ genres: Genre[] }> {
    const params = this.getCommonParams();
    return this.http.get<{ genres: Genre[] }>(`${this.apiUrl}/genre/movie/list`, { params });
  }

  searchByTitle(query: string): Observable<ApiResponse<Movie | Serie>> {
    const params = this.getCommonParams().set('query', query);
    return this.http.get<ApiResponse<Movie | Serie>>(`${this.apiUrl}/search/multi`, { params });
  }

  getActorDetails(id: number): Observable<ActorDetails> {
    const params = this.getCommonParams();
    return this.http.get<ActorDetails>(`${this.apiUrl}/person/${id}`, { params });
  }

  getActorCredits(id: number): Observable<{cast: ActorCredit[]}> {
    const params = this.getCommonParams();
    return this.http.get<{cast: ActorCredit[]}>(`${this.apiUrl}/person/${id}/combined_credits`, { params });
  }

  /**
   * Obtiene los detalles completos de una película específica por su ID.
   */
  getMovieDetails(id: number): Observable<Movie> {
    const params = this.getCommonParams();
    return this.http.get<Movie>(`${this.apiUrl}/movie/${id}`, { params });
  }

  /**
   * Obtiene el reparto (actores) de una película específica por su ID.
   */
  getMovieCredits(id: number): Observable<{ cast: CastMember[] }> {
    const params = this.getCommonParams();
    return this.http.get<{ cast: CastMember[] }>(`${this.apiUrl}/movie/${id}/credits`, { params });
  }

  /**
   * Obtiene películas filtradas por un género específico.
   */
  getMoviesByGenre(genreId: number): Observable<ApiResponse<Movie>> {
    const params = this.getCommonParams()
      .set('with_genres', genreId.toString());
    return this.http.get<ApiResponse<Movie>>(`${this.apiUrl}/discover/movie`, { params });
  }

  searchActors(query: string): Observable<ApiResponse<ActorDetails>> {
    const params = this.getCommonParams()
      .set('query', query);
    return this.http.get<ApiResponse<ActorDetails>>(`${this.apiUrl}/search/person`, { params });
  }

  getMovieVideos(movieId: number): Observable<{ results: Video[] }> {
    const params = this.getCommonParams();
    return this.http.get<{ results: Video[] }>(`${this.apiUrl}/movie/${movieId}/videos`, { params });
  }

  /**
   * Método flexible para descubrir películas o series con varios filtros.
   * @param mediaType 'movie' o 'tv'
   * @param filters Objeto con filtros como sort_by, with_genres, with_companies
   */
  discover(mediaType: 'movie' | 'tv', filters: Record<string, string>): Observable<ApiResponse<any>> {
    let params = this.getCommonParams();
    for (const key in filters) {
      if (filters[key]) {
        params = params.append(key, filters[key]);
      }
    }
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/discover/${mediaType}`, { params });
  }

  /**
   * Obtiene las películas que están actualmente en cartelera.
   */
  getNowPlayingMovies(): Observable<ApiResponse<Movie>> {
    const params = this.getCommonParams();
    return this.http.get<ApiResponse<Movie>>(`${this.apiUrl}/movie/now_playing`, { params });
  }

  /**
   * Obtiene las películas que se estrenarán próximamente.
   */
  getUpcomingMovies(): Observable<ApiResponse<Movie>> {
    const params = this.getCommonParams();
    return this.http.get<ApiResponse<Movie>>(`${this.apiUrl}/movie/upcoming`, { params });
  }

  /**
   * Obtiene las tendencias del día o de la semana.
   */
  getTrending(timeWindow: 'day' | 'week'): Observable<ApiResponse<Movie | Serie>> {
    const params = this.getCommonParams();
    return this.http.get<ApiResponse<Movie | Serie>>(`${this.apiUrl}/trending/all/${timeWindow}`, { params });
  }

  // ¡No te olvides de agregar HttpClientModule a los providers en app.config.ts!
}
