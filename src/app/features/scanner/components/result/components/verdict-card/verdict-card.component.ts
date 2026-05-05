import { Component, input, computed } from '@angular/core';
import { AnalysisResponse } from '../../../../../../core/models/analysis-response.model';
import { Verdict } from '../../../../../../core/models/verdict.type';

@Component({
  selector: 'app-verdict-card',
  standalone: true,
  templateUrl: './verdict-card.component.html',
  styleUrl: './verdict-card.component.css',
  host: {
    '[class.result-ia]': 'verdict() === "IA"',
    '[class.result-real]': 'verdict() === "REAL"',
    '[class.result-warn]': 'verdict() === "INCIERTO"',
  },
})
export class VerdictCardComponent {
  result = input.required<AnalysisResponse>();

  verdict = computed<Verdict>(() => this.result().verdict ?? 'INCIERTO');
  probability = computed(() => this.result().probabilidad ?? 0);

  icon = computed(() => {
    switch (this.verdict()) {
      case 'IA': return 'fa-solid fa-triangle-exclamation';
      case 'REAL': return 'fa-solid fa-shield-halved';
      case 'INCIERTO': return 'fa-solid fa-circle-question';
    }
  });

  title = computed(() => {
    switch (this.verdict()) {
      case 'IA': return 'Contenido generado por IA';
      case 'REAL': return 'Contenido auténtico';
      case 'INCIERTO': return 'Resultado inconcluso';
    }
  });

  description = computed(() => {
    const reasons = this.result().reasons;
    if (reasons && reasons.length > 0) {
      return reasons.join('. ') + '.';
    }
    switch (this.verdict()) {
      case 'IA': return 'Se detectaron patrones consistentes con generación artificial.';
      case 'REAL': return 'No se encontraron indicios significativos de manipulación.';
      case 'INCIERTO': return 'Las señales son mixtas. Se recomienda revisión manual.';
    }
  });

  footerTag = computed(() => {
    return `${this.probability().toFixed(1)}% probabilidad de IA`;
  });
}
