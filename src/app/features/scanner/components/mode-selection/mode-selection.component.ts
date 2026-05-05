import { Component, output } from '@angular/core';

@Component({
  selector: 'app-mode-selection',
  standalone: true,
  template: `
    <p class="section-label">¿Qué quieres analizar?</p>
    <div class="mode-grid">
      <button class="flat-card" (click)="modeSelected.emit('file')">
        <div class="card-icon-box">
          <i class="fa-solid fa-upload"></i>
        </div>
        <h3 class="card-title">Subir archivo</h3>
        <p class="card-desc">Sube una imagen, video o audio desde tu dispositivo para analizarlo.</p>
        <div class="card-action-btn">Empezar <i class="fa-solid fa-arrow-right"></i></div>
      </button>
      <button class="flat-card" (click)="modeSelected.emit('url')">
        <div class="card-icon-box">
          <i class="fa-solid fa-link"></i>
        </div>
        <h3 class="card-title">Analizar por enlace</h3>
        <p class="card-desc">Pega un enlace de redes sociales (YouTube, TikTok, Instagram) para revisión.</p>
        <div class="card-action-btn">Empezar <i class="fa-solid fa-arrow-right"></i></div>
      </button>
    </div>
  `,
  styleUrl: './mode-selection.component.css',
})
export class ModeSelectionComponent {
  modeSelected = output<'file' | 'url'>();
}
