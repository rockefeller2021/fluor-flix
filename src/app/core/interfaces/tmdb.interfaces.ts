export interface ApiResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
  backdrop_path: string;
  genres: Genre[];
  runtime: number;
  media_type?: 'movie';
  budget?: number;      // <-- AÑADE ESTA LÍNEA
  revenue?: number;
  production_companies?: ProductionCompany[];
  production_countries?: ProductionCountry[];
  spoken_languages?: SpokenLanguage[]; // <-- AÑADE ESTA LÍNEA// Añade esta propiedad
}

export interface Serie {
  id: number;
  name: string;
  poster_path: string;
  first_air_date: string;
  vote_average: number;
  media_type?: 'tv';
}

export interface Genre {
  id: number;
  name: string;
}

export interface ActorDetails {
    id: number;
    name: string;
    biography: string;
    profile_path: string;
    birthday: string;
    place_of_birth: string;
}

// En el archivo: src/app/core/interfaces/tmdb.interfaces.ts

// En el archivo: src/app/core/interfaces/tmdb.interfaces.ts

export interface ActorCredit {
  id: number;
  title?: string;
  name?: string;
  poster_path: string;
  media_type: 'movie' | 'tv';
  release_date?: string;
  first_air_date?: string;
  vote_average: number; // <-- AÑADE ESTA LÍNEA
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  iso_639_1: string;
  name: string;
}

// ... puedes agregar más interfaces según necesites
export interface Video {
  id: string;
  key: string;
  name: string;
  site: 'YouTube';
  type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette';
}
