import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  SUGGESTIONS = [
    'Quantum Physics',
    'The Roman Empire',
    'Machine Learning',
    'Jazz History',
    'Human Anatomy',
    'Climate Science',
  ];

  topic = '';

  constructor(private router: Router) {}

  handleSubmit(): void {
    if (this.topic && this.topic.trim()) {
      this.router.navigate([encodeURIComponent(this.topic)]);
    }
  }

  setTopic(topic: string) {
    this.topic = topic;
  }
}
