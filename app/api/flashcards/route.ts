import { NextRequest, NextResponse } from "next/server";
import ollama from "ollama";
import {
  FlashCardSet,
  flashcardSet,
  flashcardSetJsonFormat,
} from "./output.schema";

export async function POST(req: NextRequest) {
  try {
    const { topic } = await req.json();

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    const prompt = `You are an expert educator. Generate exactly 8 flashcards for the topic: "${topic.trim()}".

Your output should be an instance of a JSON object following this schema: {{ json_schema }}

- Minimum of 8 cards
- Questions should test genuine understanding, not just recall
- Answers should be educational and complete
- Hints should progressively guide toward the answer
- Cover different aspects and difficulty levels of the topic`;

    const response = await ollama.chat({
      model: "llama3.1",
      messages: [{ role: "user", content: prompt }],
      format: flashcardSetJsonFormat,
    });

    const data: FlashCardSet = flashcardSet.parse(
      JSON.parse(response.message.content),
    );
    if (!data) {
      throw new Error("Invalid flashcard structure returned");
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Flashcard generation error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to generate flashcards";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
