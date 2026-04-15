using System.Text.Json;
using FlashcardInterview.Models;
using FlashcardInterview.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var ollamaBaseUrl = builder.Configuration["Ollama:BaseUrl"] ?? "http://localhost:11434/";

builder.Services.AddHttpClient<IFlashcardService, FlashcardService>(client =>
{
    client.BaseAddress = new Uri(ollamaBaseUrl);
    client.Timeout = TimeSpan.FromMinutes(5); // local models can be slow
});

// CORS — allow the React dev server and any production origin you configure
var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins")
    .Get<string[]>() ?? ["http://localhost:3000", "http://localhost:4200"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();
app.UseCors("Frontend");

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
else
{
    app.UseHttpsRedirection();
}

app.MapPost("/api/flashcards", async (FlashcardRequest req, IFlashcardService svc, ILogger<Program> logger) =>
{
    try
    {
        if (string.IsNullOrWhiteSpace(req.Topic))
        {
            return Results.BadRequest("Topic is required");
        }

        var deck = await svc.GenerateAsync(req.Topic.Trim());
        return Results.Ok(new ApiResponse<FlashcardSet>(true, Data: deck));
    }
    catch (OperationCanceledException)
    {
        return Results.StatusCode(499); // Client closed request
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "Flashcard generation failed for topic '{Topic}'", req.Topic);
        return Results.InternalServerError("Failed to generate flashcards. Please try again.");
    }
})
.WithName("GenerateFlashcards");

app.Run();
