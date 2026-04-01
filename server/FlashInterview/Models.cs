namespace FlashcardInterview.Models;

public record FlashcardRequest(string Topic);

public record FlashcardItem(
    int Id,
    string Question,
    string Answer,
    List<string> Hints
);

public record FlashcardSet(
    string Topic,
    List<FlashcardItem> Cards
);

public record ApiResponse<T>(
    bool Success,
    T? Data = default,
    string? Error = null
);
