import { Verdict } from './verdict.type';

export interface AnalysisResponse {
  status: 'ok' | 'error';
  verdict?: Verdict;
  probabilidad?: number;
  tipo?: string;
  details?: Record<string, unknown>;
  module_scores?: Record<string, number>;
  forensic_report?: string;
  reasons?: string[];
  error?: string;
}
