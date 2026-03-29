import { useCallback, useEffect, useState } from "react";
import Flashcard from "./Flashcard";

export default function FlashDeck({
  topic,
  data,
}: {
  topic: string;
  data: any;
}) {
  const [current, setCurrent] = useState(0);

  const cards = data?.cards || [];

  const goNext = useCallback(() => {
    setCurrent((c) => Math.min(c + 1, cards.length - 1));
  }, [cards.length]);

  const goPrev = useCallback(() => {
    setCurrent((c) => Math.max(0, c - 1));
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  const buttonStyle =
    "w-14 h-14 bg-(--primary) shadow-lg rounded-full flex items-center justify-center hover:brightness-95 hover:cursor-pointer disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-gray-400";

  return (
    <div className="relative flex gap-8 w-full h-full items-center">
      <div className="hidden md:block text-2xl">
        <button
          disabled={current <= 0}
          className={buttonStyle}
          onClick={goPrev}
        >
          ←
        </button>
      </div>

      <div className="w-full h-full flex flex-col justify-around mx-auto max-w-2xl flex-1 py-3">
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            {data.topic}
          </h1>
          <div className="w-full max-w-md bg-[#eaeff2] rounded-full h-2 mb-2">
            <div className="bg-linear-to-r from-[#366194] to-[#90b8f2] h-2 rounded-full w-2/3 shadow-sm shadow-primary/20"></div>
          </div>
          <span className="text-xs font-bold tracking-widest uppercase">
            {current + 1} of {cards.length} Cards
          </span>
        </div>
        <Flashcard
          className="flex-1"
          key={cards[current].id}
          question={cards[current].question}
          answer={cards[current].answer}
          hints={cards[current].hints}
        />
        <p className="mt-5 text-xs text-center opacity-60">
          Use ← → arrow keys to navigate
        </p>
      </div>
      <div className="hidden md:block text-2xl">
        <button
          disabled={current > cards.length - 1}
          className={buttonStyle}
          onClick={goNext}
        >
          →
        </button>
      </div>
    </div>
  );
}
