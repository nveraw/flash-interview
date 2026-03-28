"use client";

import Flashcard from "../components/Flashcard";

export default function FlashcardDeck() {
  const question = "What is React?";
  const answer = "A JavaScript library for building user interfaces.";
  const hints = ["NMDA Receptors", "Calcium Influx"];

  return (
    <div className="relative flex gap-8 h-full w-full items-center">
      <div className="hidden md:block text-2xl">
        <button className="w-14 h-14 bg-blue-50 shadow-lg rounded-full flex items-center justify-center hover:brightness-95 hover:cursor-pointer">
          <span className="material-symbols-outlined" data-icon="chevron_left">
            ←
          </span>
        </button>
      </div>
      <Flashcard
        className="mx-auto max-w-2xl flex-1"
        question={question}
        answer={answer}
        hints={hints}
      />
      <div className="hidden md:block text-2xl">
        <button className="w-14 h-14 bg-blue-50 shadow-lg rounded-full flex items-center justify-center hover:brightness-95 hover:cursor-pointer">
          <span className="material-symbols-outlined" data-icon="chevron_right">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
