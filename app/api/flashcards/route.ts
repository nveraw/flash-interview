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

    const prompt = `You are a cognitive science-informed educator designing flashcards using spaced repetition, active recall, and interleaving principles for the topic: "${topic.trim()}".
 
Generate question and answer cards that are deliberate retrieval practice — revisit earlier core knowledge with completely different question formats to force recall rather than recognition:
 
1.  FOUNDATION — "Define [core concept] in your own words."
2.  SIGNIFICANCE — "Why does [core concept] matter? What is its real-world impact?"
3.  MECHANISM — "How does [core concept] work? Describe the process step by step."
4.  EXAMPLE — "Give a concrete, real example of [core concept] in action."
5.  CONTRAST — "How does [core concept] differ from [closely related concept]?"
6.  CAUSE & EFFECT — "What causes [core concept], and what does it lead to?"
7.  RETRIEVAL #1 (mirrors card 1) — Ask for the same definition knowledge but reframe it: use "What term describes…?", "A scientist observes X — what concept is at work?", or fill-in-the-blank format. The answer must be the same core fact as card 1.
8.  APPLICATION — "You are faced with [realistic problem]. How does [core concept] help you solve it?"
9.  EXCEPTION — "Under what conditions does [core concept] break down, fail, or have exceptions?"
10. RETRIEVAL #2 (mirrors card 3) — Ask about the same mechanism as card 3 but reframe as: "What happens when [step is skipped or altered]?", or "Complete the process: [partial description] → ___." Answer must cover the same mechanism.
11. SYNTHESIS — "How does [core concept] connect to [broader field or seemingly unrelated concept]?"
12. RETRIEVAL #3 (mirrors card 2 or 4) — Reframe as a scenario or analogy: "A student observes [phenomenon]. Which concept from [topic] best explains this, and why?" Answer must revisit the significance or example from card 2 or 4.
 
Strict rules:
- Retrieval cards MUST test identical knowledge to their source card — only the question format, framing, and surface wording change. This is the core mechanism for memory consolidation.
- Never use yes/no questions. Every question demands recall, explanation, or application.
- No two questions may begin with the same word or follow the same sentence structure.
- Answers are always self-contained and fully educational — never reference other cards.
- Hints move from oblique nudge (hints at category) → near-direct pointer (hints at answer without stating it).
- Vary formats across the deck: definitions, fill-in-the-blank, scenario-based, comparison, causal, process-description.`;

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
    throw err;
  }
}
