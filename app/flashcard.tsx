import { useState } from "react";

export default function Flashcard({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className={`group card${isFlipped ? " flipped rotate-y-180" : ""} shadow-lg rounded-lg p-6 cursor-pointer w-94 h-40 flex items-center justify-center text-center transform-3d transition-transform duration-700`}
    >
      <div className="inner backface-hidden group-[.flipped]:rotate-y-180">
        {isFlipped ? answer : question}
      </div>
    </div>
  );
}
