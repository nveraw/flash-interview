# Q&A Flashcard

A study tool for testing any knowledge with interactive flashcards.
An AI-powered flashcard generator built with Next.js. Enter any topic, get study cards with full keyboard navigation.

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/)
- [Ollama](https://ollama.com/) running locally

## Installation

**1. Start Ollama with a model**

```bash
ollama pull llama3.1
ollama serve
```

**2. Start the backend**

```bash
cd server/FlashInterview
dotnet run
# Listening on http://localhost:5000
```

**3a. Start the frontend REACT**

```bash
npm install
npm run dev
# Listening on http://localhost:5173
```

**3b. Start the frontend ANGULAR**

```bash
cd flashcard-app
npm install
npm run start
# Listening on http://localhost:4200
```

## Getting Started

1. Fill in topic to study
2. Let AI generate the question and answer
3. Use quiz to practice
