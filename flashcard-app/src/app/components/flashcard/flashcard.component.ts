import { Component, HostListener, input } from '@angular/core';
import { FlashCardFooterComponent } from './flashcard-footer.component';

@Component({
  selector: 'app-flashcard',
  standalone: true,
  imports: [FlashCardFooterComponent],
  templateUrl: './flashcard.component.html',
})
export class FlashCardComponent {
  question = input<string>('');
  answer = input<string>('');
  hints = input<string[]>([]);
  className = input<string>('');

  flipped = false;

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Enter') {
      this.flipped = !this.flipped;
    }
  }

  toggleFlip(): void {
    this.flipped = !this.flipped;
  }
}
