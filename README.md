# Vibe Coder – AI-Powered Code Generator

Vibe Coder is a browser-based app that lets you “vibe code” by talking to an AI instead of manually writing all your JavaScript.  
You describe what you want (e.g. “make a Calculator”), the app sends your prompt and conversation history to the OpenAI API, and then:

1. Displays the AI reply in a chat.
2. Extracts JavaScript code from the reply.
3. Lets you run that code inside a dedicated output area on the page.
4. Optionally asks the AI to analyze the generated code for potential issues.

This project is built as a single-page HTML + JavaScript app and runs entirely in the browser (no Node backend).

---

## Features

- **Chat-driven interface**  
  - Conversation history stored in `conversationHistory`.
  - Messages rendered in a scrollable chat box.
  - AI replies are shown in a different style.

- **Code generation and execution**  
  - Uses OpenAI’s Chat Completions API to generate JavaScript code.
  - Extracts code from ```javascript``` blocks in the response.
  - Stores the latest code in `generatedCode`.
  - Executes generated code inside a dedicated `outputArea` container using `new Function('container', generatedCode)`.

- **Dark Mode toggle**  
  - Button toggles a `dark-mode` class on `<body>`.
  - CSS variables (`--bg-primary`, `--text-primary`, etc.) switch palettes.

- **Debug Mode & code analysis**  
  - Debug Mode: extra chat messages prefixed with `[DEBUG]`, plus timing information.
  - Code analysis: sends the generated code back to the OpenAI API with a “code critic” system prompt and displays the analysis in a debug panel.

- **Export & copy utilities**  
  - Copy generated code to clipboard.
  - Export a standalone `html` file that wraps the generated code in a simple HTML skeleton with a `#container` div.

---

## Tech Stack

- **Language:** JavaScript (ES6+)
- **Runtime:** Browser (DOM APIs, `fetch`, `performance`, `navigator.clipboard`)
- **Styling:** Plain CSS injected via a `<style>` tag in JavaScript (using CSS variables)
- **Backend/API:** OpenAI Chat Completions API (`https://api.openai.com/v1/chat/completions`)
- **Static serving (local dev):** `python3 -m http.server` or any static file server

---

## File Structure

Typical structure:

```text
Vibe Code/
├─ index.html      # Minimal HTML shell that loads the JS
├─ vibe.js         # Main JavaScript file (the code in this assignment)
└─ README.md       # This documentation
