import { useQuery } from "@tanstack/react-query";

export default function useTopic(topic: string) {
  return useQuery({
    queryKey: ["flashcard-topic"],
    queryFn: async () => {
      const response = await fetch("http://localhost:5091/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      return await response.json();
    },
  });
}
