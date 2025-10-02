import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  private router = inject(Router);
  searchControl = new FormControl('');

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      // Espera 300ms después de que el usuario deja de teclear
      debounceTime(300),
      // Solo emite si el valor nuevo es diferente al anterior
      distinctUntilChanged(),
      // Filtra para que no busque con menos de 2 caracteres
      filter(query => (query ?? '').length > 1),
      // switchMap cancela la búsqueda anterior si llega una nueva
      switchMap(query => {
        // Navegamos a la página de resultados de búsqueda
        this.router.navigate(['/search'], { queryParams: { q: query } });
        return []; // No necesitamos el resultado aquí, solo la navegación
      })
    ).subscribe();
  }



}
