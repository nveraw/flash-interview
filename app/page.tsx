"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const SUGGESTIONS = [
  "Quantum Physics",
  "The Roman Empire",
  "Machine Learning",
  "Jazz History",
  "Human Anatomy",
  "Climate Science",
];

export default function Home() {
  const router = useRouter();
  const [topic, setTopic] = useState("");

  const handleSubmit = () => {
    if (topic && topic.trim()) {
      router.push(`/${encodeURIComponent(topic)}`);
    }
  };

  return (
    <div className="max-w-[840px] p-4 w-full text-center">
      <div className="space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
          Flashcard <br />
          <span className="text-primary italic">Q & A</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Enter any topic. Get AI-generated study content instantly.
        </p>
      </div>
      <form
        className="flex items-center gap-2 mt-12"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <input
          type="text"
          className="flex-1 p-2 m-0 border border-gray-300 rounded-md focus:outline-none focus:brightness-70"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic"
        />
        <button
          type="submit"
          disabled={!topic}
          className="p-2 px-8 bg-(--surface-accent) rounded-md cursor-pointer hover:brightness-95 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Start <span className="hidden sm:inline ml-2">→</span>
        </button>
      </form>
      <div>
        <p className="text-xs text-left mt-6 mb-2 uppercase tracking-widest">
          Try these
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setTopic(suggestion)}
              className="text-xs px-3 py-1.5 bg-(--surface-accent)/30 border border-(--surface-accent) rounded-full transition-all hover:scale-105"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
