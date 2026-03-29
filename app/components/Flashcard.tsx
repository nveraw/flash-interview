import { useCallback, useEffect, useState } from "react";

export default function Flashcard({
  question,
  answer,
  hints = [],
  className = "",
}: {
  question: string;
  answer: string;
  hints?: string[];
  className?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") setFlipped((f) => !f);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className={`group card ${flipped ? "flipped rotate-y-180 bg-(--secondary)" : "bg-(--primary)"} shadow-xl rounded-4xl p-6 cursor-pointer transform-3d transition-transform duration-700 ${className}`}
      data-testid="flashcard"
      role="button"
      aria-label={flipped ? "Click to see question" : "Click to reveal answer"}
    >
      <div className="inner backface-hidden group-[.flipped]:rotate-y-180 flex flex-col h-full">
        <div className="text-2xl md:text-3xl font-bold flex flex-1 items-center justify-center">
          {flipped ? answer : question}
        </div>
        <FlashcardFooter hints={hints} flipped={flipped} />
      </div>
    </div>
  );
}

function FlashcardFooter({
  hints = [],
  flipped,
}: {
  hints: string[];
  flipped: boolean;
}) {
  const [revealedHints, setRevealedHints] = useState(0);

  const hasHints = hints.length > 0;
  const buttonStyle = "flex gap-2 p-[10px] scale-75";

  const showHint = useCallback(() => {
    if (!flipped && hasHints && revealedHints < hints.length) {
      setRevealedHints((prev) => prev + 1);
    }
  }, [flipped, hasHints, hints.length, revealedHints]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === " ") showHint();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showHint]);

  return (
    <div className="mt-8 flex flex-col gap-2">
      {!flipped && hasHints ? (
        <div className="flex flex-wrap gap-2">
          {hints.slice(0, revealedHints).map((hint, i) => (
            <div
              key={hint}
              className="bg-(--secondary) px-4 py-2 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-bottom-2"
            >
              Hint {i + 1}: {hint}
            </div>
          ))}
        </div>
      ) : (
        <div className="h-[36px]" />
      )}
      <div className="flex justify-between">
        {!flipped && hasHints ? (
          <button
            role="button"
            disabled={revealedHints === hints.length}
            className={`${buttonStyle} self-start -ml-[30px] tracking-tight hover:underline hover:cursor-pointer text-sky-800 font-bold disabled:text-gray-400 disabled:cursor-not-allowed`}
            onClick={(e) => {
              e.stopPropagation();
              showHint();
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="currentColor"
            >
              <path d="M400-240q-33 0-56.5-23.5T320-320v-50q-57-39-88.5-100T200-600q0-117 81.5-198.5T480-880q117 0 198.5 81.5T760-600q0 69-31.5 129.5T640-370v50q0 33-23.5 56.5T560-240H400Zm0-80h160v-92l34-24q41-28 63.5-71.5T680-600q0-83-58.5-141.5T480-800q-83 0-141.5 58.5T280-600q0 49 22.5 92.5T366-436l34 24v92Zm0 240q-17 0-28.5-11.5T360-120v-40h240v40q0 17-11.5 28.5T560-80H400Zm80-520Z" />
            </svg>
            <span>[Space] Reveal Next Hint</span>
          </button>
        ) : (
          <div className="h-[33px]" />
        )}
        <div className={`${buttonStyle} -mr-[30px] ml-auto self-end`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="currentColor"
          >
            <path d="M419-80q-28 0-52.5-12T325-126L107-403l19-20q20-21 48-25t52 11l74 45v-328q0-17 11.5-28.5T340-760q17 0 29 11.5t12 28.5v472l-97-60 104 133q6 7 14 11t17 4h221q33 0 56.5-23.5T720-240v-160q0-17-11.5-28.5T680-440H461v-80h219q50 0 85 35t35 85v160q0 66-47 113T640-80H419ZM167-620q-13-22-20-47.5t-7-52.5q0-83 58.5-141.5T340-920q83 0 141.5 58.5T540-720q0 27-7 52.5T513-620l-69-40q8-14 12-28.5t4-31.5q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 17 4 31.5t12 28.5l-69 40Zm335 280Z" />
          </svg>
          Click/[Enter] to flip for {flipped ? "question" : "answer"}
        </div>
      </div>
    </div>
  );
}
