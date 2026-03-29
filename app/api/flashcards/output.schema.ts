import { z } from "zod";

export const flashcardSet = z.object({
  topic: z.string().describe("the topic name"),
  cards: z
    .array(
      z.object({
        id: z.string().describe("incremental number"),
        question: z.string().describe("Clear, specific question"),
        answer: z
          .string()
          .describe("Comprehensive but concise answer (2-4 sentences)"),
        hints: z
          .array(z.string().describe("Short hint (2-3 words)"))
          .describe(
            "Start with hint that nudges without revealing, towards the hint that's more direct",
          )
          .min(0)
          .max(3),
      }),
    )
    .min(8),
});
export const flashcardSetJsonFormat = z.toJSONSchema(flashcardSet);
export type FlashCardSet = z.infer<typeof flashcardSet>;
