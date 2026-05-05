import { Component, signal, inject } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { ModeSelectionComponent } from '../components/mode-selection/mode-selection.component';
import { FileScanComponent } from '../components/file-scan/file-scan.component';
import { UrlScanComponent } from '../components/url-scan/url-scan.component';
import { ResultDisplayComponent } from '../components/result/result-display.component';
import { AnalysisService } from '../../../core/services/analysis.service';
import { HistoryService } from '../../../core/services/history.service';
import { AnalysisResponse } from '../../../core/models/analysis-response.model';

type ScanView = 'selection' | 'file' | 'url' | 'analyzing' | 'result';

@Component({
  selector: 'app-scanner-page',
  standalone: true,
  imports: [PageHeaderComponent, ModeSelectionComponent, FileScanComponent, UrlScanComponent, ResultDisplayComponent],
  templateUrl: './scanner-page.component.html',
  styleUrl: './scanner-page.component.css',
})
export class ScannerPageComponent {
  private analysisService = inject(AnalysisService);
  private historyService = inject(HistoryService);

  currentView = signal<ScanView>('selection');
  analysisResult = signal<AnalysisResponse | null>(null);
  isAnalyzing = signal(false);
  private lastFileName = '';

  onModeSelected(mode: 'file' | 'url'): void {
    this.currentView.set(mode);
  }

  onGoBack(): void {
    this.currentView.set('selection');
    this.analysisResult.set(null);
  }

  onAnalyzeFile(file: File): void {
    this.lastFileName = file.name;
    this.isAnalyzing.set(true);
    this.currentView.set('analyzing');

    this.analysisService.analyzeFile(file).subscribe({
      next: (response) => this.handleResult(response, file.name),
      error: () => this.handleError(),
    });
  }

  onAnalyzeUrl(url: string): void {
    this.lastFileName = url;
    this.isAnalyzing.set(true);
    this.currentView.set('analyzing');

    this.analysisService.analyzeUrl(url).subscribe({
      next: (response) => this.handleResult(response, url),
      error: () => this.handleError(),
    });
  }

  onScanAgain(): void {
    this.currentView.set('selection');
    this.analysisResult.set(null);
  }

  private handleResult(response: AnalysisResponse, name: string): void {
    this.analysisResult.set(response);
    this.isAnalyzing.set(false);
    this.currentView.set('result');

    if (response.verdict) {
      this.historyService.addEntry({
        name,
        verdict: response.verdict,
        details: response,
        date: new Date().toLocaleString('es-ES'),
      });
    }
  }

  private handleError(): void {
    this.isAnalyzing.set(false);
    this.currentView.set('selection');
  }
}
