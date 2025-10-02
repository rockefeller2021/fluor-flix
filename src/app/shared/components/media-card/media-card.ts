import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie, Serie } from '../../../core/interfaces/tmdb.interfaces';
import { RouterLink } from '@angular/router'; // No te olvides de importar RouterLink

@Component({
  selector: 'app-media-card',
  standalone: true,
  imports: [CommonModule, RouterLink], // Agrégalo aquí también
  templateUrl: './media-card.html',
})
export class MediaCardComponent {
  @Input({ required: true }) media!: Movie | Serie;

  // ¡AQUÍ ESTÁ LA MAGIA!
  /**
   * Getter que devuelve el título correcto, ya sea de una película o una serie.
   */
  get displayTitle(): string {
    // Intenta acceder a .title (si es Movie), si no, usa .name (si es Serie)
    return (this.media as Movie).title || (this.media as Serie).name;
  }

  /**
   * Getter que devuelve la fecha correcta de lanzamiento.
   */
  get displayDate(): string {
    return (this.media as Movie).release_date || (this.media as Serie).first_air_date;
  }

  getPosterUrl(posterPath: string | null): string {
    return posterPath ? `https://image.tmdb.org/t/p/w500${posterPath}` : 'assets/placeholder.png';
  }
}
