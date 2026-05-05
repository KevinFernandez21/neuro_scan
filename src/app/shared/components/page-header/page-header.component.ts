import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  template: `
    <div class="page-header">
      <h1 class="brand-title">TALOS</h1>
      <p class="brand-tagline">{{ tagline() }}</p>
    </div>
  `,
  styles: [`
    .page-header {
      text-align: center;
      margin-bottom: 50px;
    }
  `],
})
export class PageHeaderComponent {
  tagline = input('Revisa si un archivo es confiable');
}
