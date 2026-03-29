"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [topic, setTopic] = useState("");

  const handleSubmit = () => {
    if (topic && topic.trim()) {
      router.push(`/${encodeURIComponent(topic)}`);
    }
  };

  return (
    <form
      className="flex items-center p-4 gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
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
        className="p-2 bg-(--button) rounded-md cursor-pointer hover:brightness-90 transition"
      >
        Submit
      </button>
    </form>
  );
}
