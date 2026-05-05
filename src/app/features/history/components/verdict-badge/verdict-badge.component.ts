import { Component, input } from '@angular/core';
import { Verdict } from '../../../../core/models/verdict.type';

@Component({
  selector: 'app-verdict-badge',
  standalone: true,
  template: `
    <span class="verdict-badge" [class.real]="verdict() === 'REAL'" [class.ia]="verdict() === 'IA'" [class.warn]="verdict() === 'INCIERTO'">
      <i [class]="iconClass()"></i>
      {{ label() }}
    </span>
  `,
  styles: [`
    .verdict-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: var(--radius-md);
      font-size: 0.75rem;
      font-weight: 600;
    }
    .verdict-badge.real { background: rgba(16, 185, 129, 0.1); color: var(--color-success); border: 1px solid rgba(16, 185, 129, 0.2); }
    .verdict-badge.ia { background: rgba(239, 68, 68, 0.1); color: var(--color-danger); border: 1px solid rgba(239, 68, 68, 0.2); }
    .verdict-badge.warn { background: rgba(245, 158, 11, 0.1); color: var(--color-warning); border: 1px solid rgba(245, 158, 11, 0.2); }
  `],
})
export class VerdictBadgeComponent {
  verdict = input.required<Verdict>();

  iconClass(): string {
    switch (this.verdict()) {
      case 'REAL': return 'fa-solid fa-shield-halved';
      case 'IA': return 'fa-solid fa-triangle-exclamation';
      case 'INCIERTO': return 'fa-solid fa-circle-question';
    }
  }

  label(): string {
    switch (this.verdict()) {
      case 'REAL': return 'REAL';
      case 'IA': return 'IA';
      case 'INCIERTO': return 'INCIERTO';
    }
  }
}
