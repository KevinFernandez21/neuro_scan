import { Component, inject } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { VerdictBadgeComponent } from '../components/verdict-badge/verdict-badge.component';
import { HistoryService } from '../../../core/services/history.service';
import { PdfExportService } from '../../../core/services/pdf-export.service';
import { TruncatePipe } from '../../../shared/pipes/truncate.pipe';
import { HistoryItem } from '../../../core/models/history-item.model';

@Component({
  selector: 'app-history-page',
  standalone: true,
  imports: [PageHeaderComponent, VerdictBadgeComponent, TruncatePipe],
  templateUrl: './history-page.component.html',
  styleUrl: './history-page.component.css',
})
export class HistoryPageComponent {
  historyService = inject(HistoryService);
  private pdfService = inject(PdfExportService);

  clearDatabase(): void {
    this.historyService.clearAll();
  }

  exportPdf(item: HistoryItem): void {
    this.pdfService.generateReport(item);
  }
}
