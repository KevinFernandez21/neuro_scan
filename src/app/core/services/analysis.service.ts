import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AnalysisResponse } from '../models/analysis-response.model';

@Injectable({ providedIn: 'root' })
export class AnalysisService {
  private http = inject(HttpClient);

  analyzeFile(file: File): Observable<AnalysisResponse> {
    if (environment.useMockData) {
      return this.getMockResponse(file.name);
    }
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<AnalysisResponse>('/analizar', formData);
  }

  analyzeUrl(url: string): Observable<AnalysisResponse> {
    if (environment.useMockData) {
      return this.getMockResponse(url);
    }
    return this.http.post<AnalysisResponse>('/analizar-url', { url });
  }

  private getMockResponse(name: string): Observable<AnalysisResponse> {
    const verdicts = ['IA', 'REAL', 'INCIERTO'] as const;
    const verdict = verdicts[Math.floor(Math.random() * 3)];
    const probabilidad = verdict === 'IA' ? 75 + Math.random() * 20
      : verdict === 'REAL' ? 5 + Math.random() * 30
      : 41 + Math.random() * 18;

    return of({
      status: 'ok' as const,
      verdict,
      probabilidad: Math.round(probabilidad * 10) / 10,
      tipo: name.includes('.mp3') || name.includes('.wav') ? 'audio'
        : name.includes('.mp4') ? 'video' : 'imagen',
      reasons: verdict === 'IA'
        ? ['Patrones de generación detectados', 'Resolución nativa de modelo IA', 'Metadatos inconsistentes']
        : verdict === 'REAL'
        ? ['Metadatos EXIF válidos', 'Patrón de ruido natural', 'Resolución no nativa de IA']
        : ['Señales mixtas detectadas', 'Requiere análisis manual adicional'],
    } satisfies AnalysisResponse).pipe(delay(2000));
  }
}
