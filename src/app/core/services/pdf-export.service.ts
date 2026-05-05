import { Injectable } from '@angular/core';
import { HistoryItem } from '../models/history-item.model';

@Injectable({ providedIn: 'root' })
export class PdfExportService {

  async generateReport(item: HistoryItem): Promise<void> {
    const html2pdf = (await import('html2pdf.js') as any).default;

    const verdictColor = item.verdict === 'IA' ? '#EF4444'
      : item.verdict === 'REAL' ? '#10B981' : '#F59E0B';

    const verdictLabel = item.verdict === 'IA' ? 'CONTENIDO GENERADO POR IA'
      : item.verdict === 'REAL' ? 'CONTENIDO AUTÉNTICO' : 'RESULTADO INCONCLUSO';

    const probability = item.details.probabilidad ?? 0;

    const reasons = (item.details.reasons || [])
      .map((r: string) => `<li style="margin-bottom:6px;color:#CBD5E1;">${r}</li>`)
      .join('');

    const htmlContent = `
      <div style="font-family:'Inter',sans-serif;background:#0A0B0E;color:#E2E8F0;padding:40px;border-radius:12px;max-width:700px;">
        <div style="text-align:center;margin-bottom:30px;">
          <h1 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:2rem;color:#FFFFFF;margin:0;">TALOS</h1>
          <p style="color:#94A3B8;font-size:0.9rem;margin:4px 0 0;">Informe de Análisis Forense</p>
        </div>
        <div style="border-top:3px solid ${verdictColor};background:#050505;padding:24px;border-radius:10px;margin-bottom:20px;">
          <h2 style="color:${verdictColor};margin:0 0 8px;font-size:1.3rem;">${verdictLabel}</h2>
          <p style="color:#94A3B8;margin:0;font-size:0.95rem;">Probabilidad de IA: <strong style="color:#FFFFFF;">${probability.toFixed(1)}%</strong></p>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:10px;color:#64748B;border-bottom:1px solid rgba(255,255,255,0.08);">Archivo</td><td style="padding:10px;color:#FFFFFF;border-bottom:1px solid rgba(255,255,255,0.08);">${item.name}</td></tr>
          <tr><td style="padding:10px;color:#64748B;border-bottom:1px solid rgba(255,255,255,0.08);">Fecha</td><td style="padding:10px;color:#FFFFFF;border-bottom:1px solid rgba(255,255,255,0.08);">${item.date}</td></tr>
          <tr><td style="padding:10px;color:#64748B;border-bottom:1px solid rgba(255,255,255,0.08);">Tipo</td><td style="padding:10px;color:#FFFFFF;border-bottom:1px solid rgba(255,255,255,0.08);">${item.details.tipo || 'Desconocido'}</td></tr>
        </table>
        ${reasons ? `<div style="margin-top:16px;"><h3 style="color:#FFFFFF;font-size:1rem;margin-bottom:10px;">Indicadores detectados</h3><ul style="padding-left:20px;margin:0;">${reasons}</ul></div>` : ''}
        <div style="margin-top:30px;text-align:center;color:#475569;font-size:0.75rem;">
          <p>Generado por TALOS Forensic &bull; ${new Date().toLocaleDateString('es-ES')}</p>
        </div>
      </div>`;

    const opt = {
      margin: 10,
      filename: `TALOS_Report_${item.name.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, backgroundColor: '#050505' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    };

    const container = document.createElement('div');
    container.innerHTML = htmlContent;
    document.body.appendChild(container);

    try {
      await html2pdf().set(opt).from(container).save();
    } finally {
      document.body.removeChild(container);
    }
  }
}
