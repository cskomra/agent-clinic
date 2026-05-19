# Tech Stack

AgentClinit uses server-side TypeScript with Node.js and SQLite.

## Core Choices

- TypeScript for shared structure, strict typing, and maintainability
- Node.js for the server runtime
- SQLite for lightweight, file-based relational data around agents, ailments, therapies, and appointments
- A modern web framework should be used to keep routing, rendering, and server concerns organized

## Stack Principles

- Prefer widely adopted tools with a strong ecosystem
- Keep the backend simple enough to support small, fast phases of implementation
- Favor predictable data modeling over bespoke abstractions
- Keep the UI compatible with modern browsers and accessible across desktop and mobile

## Engineering Practices

- Use test-driven development for all new behavior and bug fixes
- Keep code coverage at 100% for the project scope
- Block merges when tests fail or coverage drops below target
