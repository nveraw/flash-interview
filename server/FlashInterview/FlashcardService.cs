using System.Text.Json;
using System.Text.Json.Serialization;
using FlashcardInterview.Models;

namespace FlashcardInterview.Services;

public interface IFlashcardService
{
    Task<FlashcardSet> GenerateAsync(string topic);
}


public class FlashcardService(HttpClient http, IConfiguration config, ILogger<FlashcardService> logger) : IFlashcardService
{
    private readonly string _model = config["Ollama:Model"] ?? "llama3.1";
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNameCaseInsensitive = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
    };

    public async Task<FlashcardSet> GenerateAsync(string topic)
    {
        var prompt = $"""
            You are a cognitive science-informed educator designing flashcards using spaced repetition, active recall, and interleaving principles for the topic: "{topic}".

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
            - Vary formats across the deck: definitions, fill-in-the-blank, scenario-based, comparison, causal, process-description.
            """;

        var ollamaRequest = new OllamaChatRequest(
            Model: _model,
            Messages: [new OllamaMessage("user", prompt)],
            Stream: false
        );
        logger.LogInformation("Sending ollama request: {ollamaRequest}", ollamaRequest);

        var response = await http.PostAsJsonAsync(
            "api/chat",
            ollamaRequest,
            JsonOpts
        );
        logger.LogInformation("Received ollama response: {response}", response);

        response.EnsureSuccessStatusCode();

        var ollamaResponse = await response.Content.ReadFromJsonAsync<OllamaChatResponse>(JsonOpts)
            ?? throw new InvalidOperationException("Empty response from Ollama.");

        var message = ollamaResponse.Message?.Content
            ?? throw new InvalidOperationException("Ollama response contained no message content.");

        var result = JsonSerializer.Deserialize<FlashcardSet>(message, JsonOpts)
            ?? throw new InvalidOperationException("Could not parse flashcard JSON from model response.");

        if (result.Cards is not { Count: > 0 })
            throw new InvalidOperationException("No cards were returned in the response.");

        logger.LogInformation(
            "Generated {Count} cards for topic '{Topic}' using model '{Model}'",
            result.Cards.Count, topic, _model);

        return result;
    }
}

internal record OllamaChatRequest(
    [property: JsonPropertyName("model")] string Model,
    [property: JsonPropertyName("messages")] List<OllamaMessage> Messages,
    [property: JsonPropertyName("stream")] bool Stream
);

internal record OllamaMessage(
    [property: JsonPropertyName("role")] string Role,
    [property: JsonPropertyName("content")] string Content
);

internal record OllamaChatResponse(
    [property: JsonPropertyName("message")] OllamaMessage? Message
);