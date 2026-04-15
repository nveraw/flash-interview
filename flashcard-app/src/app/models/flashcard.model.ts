export interface Card {
  id: string;
  question: string;
  answer: string;
  hints?: (string | null)[];
}

export interface DeckData {
  topic: string;
  cards: Card[];
}
