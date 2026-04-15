import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DeckData } from '../models/flashcard.model';

@Injectable({
  providedIn: 'root',
})
export class DeckService {
  constructor(private http: HttpClient) {}

  getDeck(topic: string): Observable<DeckData> {
    return this.http.post<DeckData>('http://localhost:5091/api/flashcards', { topic });
  }
}
