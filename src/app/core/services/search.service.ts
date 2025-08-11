import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SearchService {
  // Signal per il termine di ricerca
  private _searchTerm = signal<string>('');
  
  // Getter per leggere il termine di ricerca
  get searchTerm(): string {
    return this._searchTerm();
  }
  
  // Setter per aggiornare il termine di ricerca
  set searchTerm(term: string) {
    this._searchTerm.set(term);
  }
  
  // Metodo per pulire la ricerca
  clearSearch() {
    this._searchTerm.set('');
  }
}
