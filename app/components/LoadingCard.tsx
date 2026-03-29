import { useEffect, useState } from "react";

const QUOTES = [
  {
    text: "The more that you read, the more things you will know.",
    author: "Dr. Seuss",
  },
  {
    text: "Education is not the filling of a pail, but the lighting of a fire.",
    author: "W.B. Yeats",
  },
  {
    text: "An investment in knowledge pays the best interest.",
    author: "Benjamin Franklin",
  },
  {
    text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.",
    author: "Benjamin Franklin",
  },
  {
    text: "The beautiful thing about learning is that no one can take it away from you.",
    author: "B.B. King",
  },
  {
    text: "Curiosity is the wick in the candle of learning.",
    author: "William A. Ward",
  },
  {
    text: "In learning you will teach, and in teaching you will learn.",
    author: "Phil Collins",
  },
  {
    text: "The more I learn, the more I realize how much I don't know.",
    author: "Albert Einstein",
  },
  {
    text: "It is not that I'm so smart, it's just that I stay with problems longer.",
    author: "Albert Einstein",
  },
  {
    text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.",
    author: "Brian Herbert",
  },
  {
    text: "Study without desire spoils the memory, and it retains nothing that it takes in.",
    author: "Leonardo da Vinci",
  },
  {
    text: "Repetition is the mother of learning, the father of action, which makes it the architect of accomplishment.",
    author: "Zig Ziglar",
  },
];

export default function LoadingCard({ topic }: { topic: string }) {
  const [quoteIndex, setQuoteIndex] = useState(topic.length % QUOTES.length);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % QUOTES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="flex flex-col items-center mx-auto max-w-2xl w-full"
      data-testid="loading-card"
    >
      {topic && (
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
          {topic}
        </h1>
      )}
      <div className="loader h-2 w-full shadow-sm shadow-primary/20 bg-(--surface-secondary) bg-linear-to-r from-(--surface-primary) to-(--surface-secondary) bg-no-repeat bg-size-[0%] rounded-full animate-progress-loading"></div>
      <p className="mt-6 text-sm animate-pulse" data-testid="loading-message">
        ✦ Crafting your flashcards with AI…
      </p>
      <div className="mt-24 w-full max-w-xl h-[195px] p-8 flex flex-col rounded-2xl bg-(--surface-secondary)">
        <blockquote className="flex-1 text-xl leading-relaxed flex items-center">
          <span className="opacity-70 text-(--surface-primary) self-start text-[120px] leading-0 relative top-[55px] font-[math]">
            &quot;
          </span>
          {QUOTES[quoteIndex].text}
        </blockquote>
        <div className="border-t mt-5 pt-2">
          <p className="font-semibold text-base mb-1">
            — {QUOTES[quoteIndex].author}
          </p>
        </div>
      </div>
    </div>
  );
}
