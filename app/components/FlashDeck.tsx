import { useCallback, useEffect, useState } from "react";
import useTopic from "../hooks/useDeck";
import FlashCard from "./FlashCard";
import LoadingCard from "./LoadingCard";

export default function FlashDeck({ topic }: { topic: string }) {
  const { error, data } = useTopic(topic);
  const [current, setCurrent] = useState(0);

  useEffect(() => console.log("error", error), [error]);
  useEffect(() => console.log("data", data), [data]);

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
    "text-2xl w-14 h-14 bg-(--primary) shadow-lg rounded-full flex items-center justify-center hover:brightness-95 hover:cursor-pointer disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-gray-400";

  if (!data) {
    return (
      <>
        {error && (
          <div
            role="alert"
            className="flex gap-3 fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl text-sm font-medium bg-red-200 text-red-900"
            data-testid="error-message"
          >
            <div className="my-auto">⚠</div>
            {error.message}
          </div>
        )}
        <LoadingCard topic={data?.topic || topic} />
      </>
    );
  }

  return (
    <div className="relative flex gap-8 w-full h-full items-center">
      <button
        disabled={current <= 0}
        className={`hidden md:block ${buttonStyle}`}
        onClick={goPrev}
      >
        ←
      </button>
      <div className="h-full flex flex-col justify-around mx-auto max-w-2xl w-full flex-1 py-3">
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            {data.topic}
          </h1>
          <div className="w-full max-w-md bg-[#eaeff2] rounded-full h-2 mb-2">
            <div className="bg-linear-to-r from-(--surface-primary) to-(--surface-secondary) h-2 rounded-full w-2/3 shadow-sm shadow-primary/20"></div>
          </div>
          <span className="text-xs font-bold tracking-widest uppercase">
            {current + 1} of {cards.length} Cards
          </span>
        </div>
        <FlashCard
          className="aspect-4/3 md:aspect-auto md:flex-1"
          key={cards[current]?.id}
          question={cards[current]?.question}
          answer={cards[current]?.answer}
          hints={(cards[current]?.hints || []).filter(
            (hint?: string | null) => !!hint,
          )}
        />
        <div className="mt-5 flex md:hidden items-center justify-between">
          <button
            disabled={current <= 0}
            className={buttonStyle}
            onClick={goPrev}
          >
            ←
          </button>
          <button
            disabled={current > cards.length - 1}
            className={buttonStyle}
            onClick={goNext}
          >
            →
          </button>
        </div>
        <p className="mt-5 text-xs text-center opacity-60">
          Use ← → arrow keys to navigate
        </p>
      </div>
      <button
        disabled={current > cards.length - 1}
        className={`hidden md:block ${buttonStyle}`}
        onClick={goNext}
      >
        →
      </button>
    </div>
  );
}
