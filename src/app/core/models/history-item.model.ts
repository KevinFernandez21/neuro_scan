import { AnalysisResponse } from './analysis-response.model';
import { Verdict } from './verdict.type';

export interface HistoryItem {
  name: string;
  verdict: Verdict;
  details: AnalysisResponse;
  date: string;
}
