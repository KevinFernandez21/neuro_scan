import { Component, output, signal, viewChild, ElementRef } from '@angular/core';
import { DragDropDirective } from '../../../../shared/directives/drag-drop.directive';
import { AudioPlayerComponent } from './components/audio-player/audio-player.component';
import { FileSizePipe } from '../../../../shared/pipes/file-size.pipe';

@Component({
  selector: 'app-file-scan',
  standalone: true,
  imports: [DragDropDirective, AudioPlayerComponent, FileSizePipe],
  templateUrl: './file-scan.component.html',
  styleUrl: './file-scan.component.css',
})
export class FileScanComponent {
  goBack = output<void>();
  analyzeRequested = output<File>();

  selectedFile = signal<File | null>(null);
  previewUrl = signal<string | null>(null);
  fileType = signal<'image' | 'video' | 'audio' | null>(null);

  private fileInputRef = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  onZoneClick(): void {
    if (!this.selectedFile()) {
      this.fileInputRef()?.nativeElement.click();
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  onFileDrop(file: File): void {
    this.handleFile(file);
  }

  private handleFile(file: File): void {
    this.selectedFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));

    if (file.type.startsWith('image/')) {
      this.fileType.set('image');
    } else if (file.type.startsWith('video/')) {
      this.fileType.set('video');
    } else if (file.type.startsWith('audio/')) {
      this.fileType.set('audio');
    }
  }

  clearFile(event: Event): void {
    event.stopPropagation();
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
    }
    this.selectedFile.set(null);
    this.previewUrl.set(null);
    this.fileType.set(null);
    const input = this.fileInputRef()?.nativeElement;
    if (input) input.value = '';
  }

  onAnalyze(): void {
    const file = this.selectedFile();
    if (file) {
      this.analyzeRequested.emit(file);
    }
  }
}
