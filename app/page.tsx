"use client";

import { useState } from "react";
import Flashcard from "./flashcard";

export default function Home() {
  const [topic, setTopic] = useState("");

  return (
    <main>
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
      <Flashcard
        question="What is React?"
        answer="A JavaScript library for building user interfaces."
      />
    </main>
  );
}
