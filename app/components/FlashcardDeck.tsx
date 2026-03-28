"use client";

import { useCallback, useEffect, useState } from "react";
import Flashcard from "../components/Flashcard";

export default function FlashcardDeck() {
  const [current, setCurrent] = useState(0);
  const question = "What is React?";
  const answer = "A JavaScript library for building user interfaces.";
  const hints = ["NMDA Receptors", "Calcium Influx"];
  const total = 1;

  const goNext = useCallback(() => {
    setCurrent((c) => Math.min(c + 1, total - 1));
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((c) => Math.max(c - 1, 0));
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  return (
    <div className="h-full">
      <div className="relative flex gap-8 h-full w-full items-center">
        <div className="hidden md:block text-2xl">
          <button className="w-14 h-14 bg-blue-50 shadow-lg rounded-full flex items-center justify-center hover:brightness-95 hover:cursor-pointer">
            <span
              className="material-symbols-outlined"
              data-icon="chevron_left"
            >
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
            <span
              className="material-symbols-outlined"
              data-icon="chevron_right"
            >
              →
            </span>
          </button>
        </div>
      </div>
      <p
        className="mt-5 text-xs text-center"
        style={{ color: "var(--ink-light)", opacity: 0.6 }}
      >
        Use ← → arrow keys to navigate
      </p>
    </div>
  );
}
