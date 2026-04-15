import { Component, HostListener, input, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Card, DeckData } from '../../models/flashcard.model';
import { DeckService } from '../../services/deck.service';
import { FlashCardComponent } from '../flashcard/flashcard.component';
import { LoadingComponent } from '../loading/loading.component';

@Component({
  selector: 'app-flashdeck',
  standalone: true,
  imports: [FlashCardComponent, FlashdeckComponent, LoadingComponent],
  templateUrl: './flashdeck.component.html',
})
export class FlashdeckComponent implements OnInit, OnDestroy {
  topic = input<string>('');

  data: DeckData | null = null;
  error: Error | null = null;
  current = 0;

  private sub?: Subscription;

  readonly buttonStyle =
    'text-2xl w-14 h-14 bg-primary shadow-lg rounded-full flex items-center justify-center hover:brightness-95 hover:cursor-pointer disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-gray-400';

  get cards(): Card[] {
    return this.data?.cards ?? [];
  }

  get currentCard(): Card {
    return this.cards[this.current];
  }

  get currentHints(): string[] {
    if (!this.currentCard?.hints) return [];
    return this.currentCard.hints.filter((hint): hint is string => !!hint);
  }

  constructor(private deckService: DeckService) {}

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') {
      this.goNext();
    }
    if (e.key === 'ArrowLeft') {
      this.goPrev();
    }
  }

  ngOnInit(): void {
    this.sub = this.deckService.getDeck(this.topic()).subscribe({
      next: (data) => {
        this.data = data;
        console.log('data', data);
      },
      error: (err) => {
        this.error = err;
        console.log('error', err);
      },
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  goNext(): void {
    this.current = Math.min(this.current + 1, this.cards.length - 1);
  }

  goPrev(): void {
    this.current = Math.max(0, this.current - 1);
  }
}
