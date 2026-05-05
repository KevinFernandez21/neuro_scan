import { Injectable, signal, computed } from '@angular/core';
import { HistoryItem } from '../models/history-item.model';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private readonly STORAGE_KEY = 'talos_history';
  private _history = signal<HistoryItem[]>(this.loadFromStorage());

  readonly history = this._history.asReadonly();
  readonly count = computed(() => this._history().length);

  addEntry(item: HistoryItem): void {
    this._history.update(h => [item, ...h]);
    this.persistToStorage();
  }

  clearAll(): void {
    this._history.set([]);
    this.persistToStorage();
  }

  getEntry(index: number): HistoryItem | undefined {
    return this._history()[index];
  }

  private loadFromStorage(): HistoryItem[] {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persistToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._history()));
  }
}
