import { Component, input, output } from '@angular/core';
import { AnalysisResponse } from '../../../../core/models/analysis-response.model';
import { VerdictCardComponent } from './components/verdict-card/verdict-card.component';

@Component({
  selector: 'app-result-display',
  standalone: true,
  imports: [VerdictCardComponent],
  templateUrl: './result-display.component.html',
  styleUrl: './result-display.component.css',
})
export class ResultDisplayComponent {
  result = input.required<AnalysisResponse>();
  scanAgain = output<void>();
}
