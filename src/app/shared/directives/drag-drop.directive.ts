import { Directive, output, HostListener, signal } from '@angular/core';

@Directive({
  selector: '[appDragDrop]',
  standalone: true,
  host: {
    '[class.drag-over]': 'isDragOver()',
  },
})
export class DragDropDirective {
  fileDropped = output<File>();
  isDragOver = signal(false);

  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(true);
  }

  @HostListener('dragleave', ['$event'])
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);
  }

  @HostListener('drop', ['$event'])
  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.fileDropped.emit(files[0]);
    }
  }
}
