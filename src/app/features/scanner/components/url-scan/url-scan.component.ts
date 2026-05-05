import { Component, output, signal, computed, inject } from '@angular/core';
import { PlatformDetectService } from '../../../../core/services/platform-detect.service';

@Component({
  selector: 'app-url-scan',
  standalone: true,
  templateUrl: './url-scan.component.html',
  styleUrl: './url-scan.component.css',
})
export class UrlScanComponent {
  goBack = output<void>();
  analyzeRequested = output<string>();

  private platformDetect = inject(PlatformDetectService);

  urlValue = signal('');
  detectedPlatform = computed(() => this.platformDetect.identify(this.urlValue()));
  platformInfo = computed(() => this.platformDetect.getPlatformInfo(this.detectedPlatform()));
  hasUrl = computed(() => this.urlValue().trim().length > 0);
  showPreview = computed(() => {
    const url = this.urlValue().trim();
    return url.startsWith('http://') || url.startsWith('https://');
  });

  platforms = [
    { key: 'youtube',   icon: 'fa-brands fa-youtube',     label: 'YouTube' },
    { key: 'tiktok',    icon: 'fa-brands fa-tiktok',      label: 'TikTok' },
    { key: 'instagram', icon: 'fa-brands fa-instagram',   label: 'Instagram' },
    { key: 'twitter',   icon: 'fa-brands fa-x-twitter',   label: 'Twitter/X' },
  ];

  onInput(event: Event): void {
    this.urlValue.set((event.target as HTMLInputElement).value);
  }

  async pasteFromClipboard(event: Event): Promise<void> {
    event.stopPropagation();
    try {
      const text = await navigator.clipboard.readText();
      this.urlValue.set(text);
    } catch { /* clipboard not available */ }
  }

  clearUrl(event: Event): void {
    event.stopPropagation();
    this.urlValue.set('');
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.hasUrl()) {
      this.onAnalyze();
    }
  }

  onAnalyze(): void {
    const url = this.urlValue().trim();
    if (url) {
      this.analyzeRequested.emit(url);
    }
  }
}
