import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading',
  standalone: true,
  templateUrl: './loading.component.html',
})
export class LoadingComponent {
  QUOTES = [
    { text: 'The more that you read, the more things you will know.', author: 'Dr. Seuss' },
    {
      text: 'Education is not the filling of a pail, but the lighting of a fire.',
      author: 'W.B. Yeats',
    },
    { text: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin' },
    {
      text: 'Tell me and I forget. Teach me and I remember. Involve me and I learn.',
      author: 'Benjamin Franklin',
    },
    {
      text: 'The beautiful thing about learning is that no one can take it away from you.',
      author: 'B.B. King',
    },
    { text: 'Curiosity is the wick in the candle of learning.', author: 'William A. Ward' },
    { text: 'In learning you will teach, and in teaching you will learn.', author: 'Phil Collins' },
    {
      text: "The more I learn, the more I realize how much I don't know.",
      author: 'Albert Einstein',
    },
    {
      text: "It is not that I'm so smart, it's just that I stay with problems longer.",
      author: 'Albert Einstein',
    },
    {
      text: 'The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.',
      author: 'Brian Herbert',
    },
    {
      text: 'Study without desire spoils the memory, and it retains nothing that it takes in.',
      author: 'Leonardo da Vinci',
    },
    {
      text: 'Repetition is the mother of learning, the father of action, which makes it the architect of accomplishment.',
      author: 'Zig Ziglar',
    },
  ];

  topic = input<string>('');
  quoteIndex = this.topic().length % this.QUOTES.length;

  private interval?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.interval = setInterval(() => {
      this.quoteIndex = (this.quoteIndex + 1) % this.QUOTES.length;
    }, 8000);
  }

  ngOnDestroy(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
