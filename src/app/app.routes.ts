import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    // Cargamos el componente de Layout que va a envolver a las demás rutas
    loadComponent: () => import('./layout/layout/layout').then(c => c.LayoutComponent),
    children: [
      {
         path: 'home',
         // Carga perezosa (lazy loading) del HomeComponent. ¡Rendimiento puro!
         loadComponent: () => import('./pages/home/home').then(c => c.HomeComponent)
      },
      {
        path: 'search',
        loadComponent: () => import('./pages/search/search').then(c => c.SearchComponent)
      },
      {
        path: 'movie/:id',
        loadComponent: () => import('./pages/detail/detail').then(c => c.DetailComponent)
      },
      {
        path: 'actor/:id',
        loadComponent: () => import('./pages/actor-detail/actor-detail').then(c => c.ActorDetailComponent)
      },
      {
        path: 'genre/:id', // La ruta con el parámetro ID del género
        loadComponent: () => import('./pages/genre/genre').then(c => c.GenreComponent)
      },
      {
        path: 'actors',
        loadComponent: () => import('./pages/actors/actors').then(c => c.ActorsComponent)
      },
      { // <-- NUEVA RUTA
        path: 'now-playing',
        loadComponent: () => import('./pages/now-playing/now-playing').then(c => c.NowPlayingComponent)
      },
      { // <-- NUEVA RUTA
        path: 'upcoming',
        loadComponent: () => import('./pages/upcoming/upcoming').then(c => c.UpcomingComponent)
      },
      // ...
      { // <-- NUEVA RUTA
        path: 'trending',
        loadComponent: () => import('./pages/trending/trending').then(c => c.TrendingComponent)
      },
// ...
      // -- NUEVA SECCIÓN DEL DASHBOARD --
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard-layout/dashboard-layout').then(c => c.DashboardLayoutComponent),
        children: [
          {
            path: 'popular', // Ruta hija -> /dashboard/popular
            loadComponent: () => import('./pages/dashboard/popular-view/popular-view').then(c => c.PopularViewComponent)
          },
          {
            path: 'metrics', // Ruta hija -> /dashboard/metrics
            loadComponent: () => import('./pages/dashboard/metrics-view/metrics-view').then(c => c.MetricsViewComponent)
          },
          {
            path: '',
            redirectTo: 'popular',
            pathMatch: 'full'
          }
        ]
      },
      // ... aquí irán las otras rutas: /movie/:id, /actor/:id, /search
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**', // Si no encuentra la ruta, que vaya pa'l home
    redirectTo: 'home'
  }
];
