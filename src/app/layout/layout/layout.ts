import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Header } from '../components/header/header';
import { SidebarComponent } from '../components/sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Header, SidebarComponent],
  templateUrl: './layout.html',
})
export class LayoutComponent {}
