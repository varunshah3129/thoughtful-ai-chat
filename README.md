# Thoughtful AI Support Agent

A simple customer support chatbot that answers questions about Thoughtful AI's healthcare automation products.

## What it does

This is a React app that helps answer common questions about Thoughtful AI's automation agents (EVA, CAM, and PHIL). It uses a basic keyword matching system to find relevant answers from a hardcoded knowledge base.

## Quick Start

```bash
npm install
npm start
```

Open http://localhost:3000 and start chatting!

## Try these questions

- "What does EVA do?"
- "Tell me about CAM"
- "How does PHIL work?"
- "What are the benefits of using Thoughtful AI's agents?"

## How it works

The app has 5 hardcoded Q&A pairs about Thoughtful AI's products. When you ask a question, it:
1. Cleans up your input (lowercase, remove punctuation)
2. Looks for matching keywords
3. Returns the best match if it finds one
4. Otherwise, gives you a helpful fallback response

## Tech used

- React + TypeScript
- @chatscope/chat-ui-kit-react for the chat UI
- Custom similarity matching for questions

## Project structure

```
src/
  agent.ts      - Question matching logic
  data.ts       - The 5 Q&A pairs
  types.ts      - TypeScript types
  App.tsx       - Main chat interface
```

## Building for production

```bash
npm run build
```

## Notes

This was built as a coding challenge. The matching algorithm is pretty basic - it just looks for keyword overlaps. A real production system would probably use something more sophisticated, but this works well enough for the demo.

The chat UI library (@chatscope) does most of the heavy lifting for the interface, which saved a lot of time. I just had to wire up the message handling and agent logic.