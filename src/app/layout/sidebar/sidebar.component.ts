import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  isCollapsed = signal(false);
  isMobileOpen = signal(false);

  navItems = [
    { path: '/scanner',   icon: 'fa-solid fa-magnifying-glass',  label: 'Analizar archivo' },
    { path: '/history',   icon: 'fa-solid fa-clock-rotate-left', label: 'Historial' },
    { path: '/academy',   icon: 'fa-solid fa-book-open-reader',  label: 'Aprender' },
    { path: '/contact',   icon: 'fa-solid fa-life-ring',         label: 'Ayuda y contacto' },
  ];

  toggleCollapse(): void {
    this.isCollapsed.update(v => !v);
  }

  toggleMobile(): void {
    this.isMobileOpen.update(v => !v);
  }

  closeMobile(): void {
    this.isMobileOpen.set(false);
  }

  onNavClick(): void {
    if (window.innerWidth <= 991) {
      this.closeMobile();
    }
  }
}
