import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
    <div class="modal-overlay" [class.active]="isOpen()" (click)="onBackdropClick($event)">
      <div class="modal-box">
        <div class="modal-box-header">
          <h2>{{ title() }}</h2>
          <button class="modal-close" (click)="closed.emit()">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-box-body">
          <ng-content />
        </div>
      </div>
    </div>
  `,
  styleUrl: './modal.component.css',
})
export class ModalComponent {
  isOpen = input(false);
  title = input('');
  closed = output<void>();

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.closed.emit();
    }
  }
}
