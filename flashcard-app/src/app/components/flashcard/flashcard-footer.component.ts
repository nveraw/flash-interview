// src/app/components/flash-card/flash-card-footer.component.ts
// Replaces: function FlashCardFooter() inside FlashCard.tsx
// In React this was a local function component. In Angular, it's a standalone component.

import { Component, HostListener, input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-flashcard-footer',
  standalone: true,
  templateUrl: './flashcard-footer.component.html',
})
export class FlashCardFooterComponent implements OnChanges {
  hints = input<string[]>([]);
  flipped = input<boolean>(false);

  revealedHints = 0;

  get hasHints(): boolean {
    return this.hints().length > 0;
  }

  get visibleHints(): string[] {
    return this.hints().slice(0, this.revealedHints);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['flipped'] && this.flipped()) {
      this.revealedHints = 0;
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (e.key === ' ') {
      this.showHint();
    }
  }

  showHint(): void {
    if (!this.flipped() && this.hasHints && this.revealedHints < this.hints().length) {
      this.revealedHints++;
    }
  }

  onHintClick(e: MouseEvent): void {
    e.stopPropagation();
    this.showHint();
  }
}
