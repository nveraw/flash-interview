"use client";

import { useState } from "react";
import FlashcardDeck from "../components/FlashcardDeck";

export default function Home() {
  const [topic, setTopic] = useState("");

  return (
    <main className="max-w-5xl w-full mx-auto px-6">
      <form
        className="flex items-center p-4 gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          alert(`You entered: ${topic}`);
        }}
      >
        <input
          type="text"
          className="p-2 m-0 border border-gray-300 rounded-md focus:outline-none focus:brightness-70"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic"
        />
        <button
          type="submit"
          className="p-2 rounded-md cursor-pointer hover:brightness-90 transition"
        >
          Submit
        </button>
      </form>
      <FlashcardDeck />
    </main>
  );
}
