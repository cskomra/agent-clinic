# AgentClinic

AgentClinic is a TypeScript-first operational dashboard prototype for agents and staff. The repository is implemented with strict TDD sequencing (RED -> GREEN -> REFACTOR) and a hard 100% test coverage merge gate.

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.

## Implemented operational scope

- Dashboard shell for agent/staff roles with primary navigation and key metrics
- Booking domain create/list/update behavior with validation
- Records CRUD behavior for agents, staff, and appointments
- End-to-end operational flow harness covering dashboard, booking, and records interactions

## Tech stack

- TypeScript in strict mode
- SQLite with better-sqlite3
- Vitest + @vitest/coverage-v8
- GitHub Actions CI for build, tests, and coverage enforcement

## Quality gates

- `npm run build` compiles TypeScript
- `npm run test` runs all automated tests
- `npm run test:coverage` enforces 100% statements, branches, functions, and lines

Merges are blocked when any test fails or when coverage drops below 100%.

## Run the local UI

1. Install dependencies:
	- `npm install`
2. Start the UI server:
	- `npm run ui`
3. Open the app:
	- `http://localhost:3000`

Optional:

- `$env:PORT=4000; npm.cmd run ui` to run on another port in PowerShell
- `npm run ui:start` to run the compiled server without rebuilding

## Main operational flow harness

The app entrypoint exports a composable harness for end-to-end flow tests.

Location: `src/index.ts`

Key export:

- `createMainOperationalFlowHarness(seed)`

This harness composes:

- dashboard rendering
- booking create/update interactions
- records create/update/delete interactions
