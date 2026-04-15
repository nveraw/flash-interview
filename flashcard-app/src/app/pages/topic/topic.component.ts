// src/app/pages/topic/topic.component.ts
// Replaces: app/[topic]/page.tsx (Next.js dynamic route)

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlashdeckComponent } from '../../components/flashdeck/flashdeck.component';

@Component({
  selector: 'app-topic',
  standalone: true,
  imports: [FlashdeckComponent],
  template: `@if (encodedTopic) {
    <app-flashdeck [topic]="encodedTopic" />
  }`,
})
export class TopicComponent implements OnInit {
  encodedTopic = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const topicParam = this.route.snapshot.paramMap.get('topic') ?? '';
    const decoded = decodeURIComponent(topicParam).replace(/[<>]/g, '');

    if (!decoded || !decoded.trim()) {
      this.router.navigate(['/']);
      return;
    }

    this.encodedTopic = decoded;
  }
}
