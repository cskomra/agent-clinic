# Plan: Main Operational Flows

1. Dashboard foundation
   - Set up the main dashboard view for agents and staff
   - Display key metrics and navigation
2. Booking system
   - Implement appointment booking UI and backend
   - Ensure bookings are stored in SQLite and visible in the dashboard
3. Records management
   - Add basic CRUD for agent, staff, and appointment records
   - Ensure data is accessible and editable via the dashboard

(Ref: mission.md, tech-stack.md)

## TDD-Ready Checklist

### 0) Test and Quality Gate Setup

- [ ] Add test runner and coverage tooling for TypeScript (for example: Vitest + c8/istanbul support)
- [ ] Add scripts to package.json: `test`, `test:watch`, `test:coverage`
- [ ] Configure coverage thresholds to 100% for statements, branches, functions, and lines
- [ ] Add merge gate (CI or pre-merge check) that fails when tests fail or coverage drops below 100%
- [ ] Add minimal test database strategy (isolated SQLite file per test suite or in-memory DB)

Definition of done:
- [ ] Running tests locally is one command
- [ ] Coverage report is generated and enforced at 100%
- [ ] A failing test or low coverage blocks merge

### 1) Data Model and Persistence (SQLite)

Tests first:
- [ ] Write failing tests for SQLite schema creation/migration
- [ ] Write failing repository tests for `agents` CRUD
- [ ] Write failing repository tests for `staff` CRUD
- [ ] Write failing repository tests for `appointments` CRUD
- [ ] Write failing repository tests for appointment relationships and constraints (valid agent/staff references)

Implementation:
- [ ] Create SQLite schema/tables for agents, staff, appointments
- [ ] Implement repository/data-access layer for all three entities
- [ ] Implement validation for required fields and invalid references

Definition of done:
- [ ] All repository tests pass
- [ ] Data persists and can be queried/updated/deleted correctly
- [ ] Edge cases (missing fields, invalid IDs) are covered by tests

### 2) Booking System Backend

Tests first:
- [ ] Write failing API/service tests for creating a booking
- [ ] Write failing API/service tests for listing bookings
- [ ] Write failing API/service tests for editing bookings
- [ ] Write failing API/service tests for expected validation errors

Implementation:
- [ ] Add booking endpoints/services (create, list, update)
- [ ] Connect booking flow to SQLite repositories
- [ ] Return clear API responses for success and validation failures

Definition of done:
- [ ] Booking API/service tests pass
- [ ] Bookings are persisted and retrievable
- [ ] Error paths are fully tested

### 3) Records Management Backend (Agents, Staff, Appointments)

Tests first:
- [ ] Write failing API/service tests for agents CRUD
- [ ] Write failing API/service tests for staff CRUD
- [ ] Write failing API/service tests for appointments CRUD

Implementation:
- [ ] Implement API/service CRUD flows for all record types
- [ ] Ensure update and delete operations enforce expected behavior

Definition of done:
- [ ] All record CRUD tests pass
- [ ] API behavior is consistent across entities
- [ ] Validation and not-found scenarios are covered

### 4) Dashboard Foundation (UI Shell)

Tests first:
- [ ] Write failing UI tests for dashboard rendering (agents/staff landing)
- [ ] Write failing UI tests for primary navigation visibility and route changes
- [ ] Write failing accessibility checks for key dashboard sections

Implementation:
- [ ] Build dashboard shell/page structure for agents and staff
- [ ] Add primary navigation for dashboard, booking, and records views
- [ ] Ensure layout is usable on desktop and mobile modern browsers

Definition of done:
- [ ] Dashboard renders correctly for target roles
- [ ] Navigation works for all planned routes
- [ ] Core accessibility assertions pass

### 5) Dashboard Metrics and Booking Visibility

Tests first:
- [ ] Write failing UI/integration tests for key metrics display
- [ ] Write failing UI/integration tests for displaying stored bookings in dashboard

Implementation:
- [ ] Add key metrics cards/sections to dashboard
- [ ] Bind dashboard components to backend booking/records data

Definition of done:
- [ ] Metrics render with expected values from seeded/test data
- [ ] Newly created bookings appear in dashboard views

### 6) Records Management UI (Accessible + Editable)

Tests first:
- [ ] Write failing UI tests for record list views (agents, staff, appointments)
- [ ] Write failing UI tests for create/edit/delete interactions
- [ ] Write failing integration tests confirming UI edits persist to SQLite

Implementation:
- [ ] Build records list/detail/edit interfaces in dashboard
- [ ] Wire forms/actions to backend CRUD endpoints
- [ ] Add clear success and error states

Definition of done:
- [ ] Users can create, view, edit, and delete records from the dashboard
- [ ] UI reflects persisted data after reload
- [ ] Error handling is visible and tested

### 7) End-to-End Validation and Release Readiness

Tests first:
- [ ] Write failing end-to-end flow tests: dashboard load, booking create/edit, records CRUD

Implementation:
- [ ] Stabilize E2E fixtures/seeds for deterministic test runs
- [ ] Fix remaining defects and close coverage gaps

Definition of done:
- [ ] Automated tests pass across unit, integration, and E2E scopes
- [ ] Coverage report is 100% for project scope
- [ ] Manual validation confirms calm, clear, trustworthy UX in modern browsers

### 8) TDD Evidence in History

- [ ] Use small commits that show RED -> GREEN -> REFACTOR progression
- [ ] Ensure each feature commit includes tests introduced before implementation updates
- [ ] Keep commit messages explicit (for example: `test(booking): add failing create-booking cases` then `feat(booking): pass create-booking tests`)

## Sequenced Implementation Backlog (Commit Plan)

Use this as the execution order for this branch. Each step includes objective, TDD mode, likely files, and validation checkpoint.

### 1) Testing and coverage scaffold

- Objective: install test tooling and enforce 100% coverage gate
- TDD mode: N/A (infrastructure)
- Suggested commit: `chore(test): add vitest and 100% coverage gates`
- Likely files:
   - `package.json`
   - `vitest.config.ts`
   - `.github/workflows/ci.yml` (or existing CI file)
- Checkpoint:
   - `npm run test`
   - `npm run test:coverage`

### 2) RED: persistence contract tests

- Objective: define expected data behavior before implementation
- TDD mode: RED
- Suggested commit: `test(db): add failing schema and repository contracts`
- Likely files:
   - `tests/db/schema.test.ts`
   - `tests/repositories/agents.repository.test.ts`
   - `tests/repositories/staff.repository.test.ts`
   - `tests/repositories/appointments.repository.test.ts`
- Checkpoint:
   - `npm run test` should fail for missing implementations

### 3) GREEN: SQLite schema and repositories

- Objective: implement minimum data layer to pass contract tests
- TDD mode: GREEN
- Suggested commit: `feat(db): implement sqlite schema and repositories`
- Likely files:
   - `src/db/connection.ts`
   - `src/db/schema.ts`
   - `src/repositories/agents.repository.ts`
   - `src/repositories/staff.repository.ts`
   - `src/repositories/appointments.repository.ts`
- Checkpoint:
   - `npm run test`

### 4) REFACTOR: data layer cleanup

- Objective: remove duplication, tighten types, keep behavior unchanged
- TDD mode: REFACTOR
- Suggested commit: `refactor(db): improve repository types and shared helpers`
- Likely files:
   - `src/db/*.ts`
   - `src/repositories/*.ts`
   - `tests/repositories/*.test.ts` (only when needed)
- Checkpoint:
   - `npm run test:coverage`

### 5) RED: booking service/API tests

- Objective: specify create/list/update booking behavior and error paths
- TDD mode: RED
- Suggested commit: `test(booking): add failing service and route tests`
- Likely files:
   - `tests/booking/booking.service.test.ts`
   - `tests/booking/booking.routes.test.ts`
- Checkpoint:
   - `npm run test` should fail only in booking scope

### 6) GREEN: booking backend

- Objective: implement booking flows backed by SQLite
- TDD mode: GREEN
- Suggested commit: `feat(booking): implement create list update flows`
- Likely files:
   - `src/services/booking.service.ts`
   - `src/routes/booking.routes.ts`
   - `src/index.ts`
- Checkpoint:
   - `npm run test`

### 7) REFACTOR: booking backend polish

- Objective: standardize validation and response mapping
- TDD mode: REFACTOR
- Suggested commit: `refactor(booking): normalize validation and errors`
- Likely files:
   - `src/services/booking.service.ts`
   - `src/routes/booking.routes.ts`
   - `src/types/*.ts`
- Checkpoint:
   - `npm run test:coverage`

### 8) RED: records API tests (agents, staff, appointments)

- Objective: define CRUD behavior and not-found/validation cases
- TDD mode: RED
- Suggested commit: `test(records): add failing CRUD route and service tests`
- Likely files:
   - `tests/records/agents.test.ts`
   - `tests/records/staff.test.ts`
   - `tests/records/appointments.test.ts`
- Checkpoint:
   - `npm run test` should fail in records scope

### 9) GREEN: records backend CRUD

- Objective: implement CRUD endpoints/services for all entities
- TDD mode: GREEN
- Suggested commit: `feat(records): implement CRUD endpoints and services`
- Likely files:
   - `src/services/agents.service.ts`
   - `src/services/staff.service.ts`
   - `src/services/appointments.service.ts`
   - `src/routes/agents.routes.ts`
   - `src/routes/staff.routes.ts`
   - `src/routes/appointments.routes.ts`
   - `src/index.ts`
- Checkpoint:
   - `npm run test`

### 10) RED: dashboard UI shell and navigation tests

- Objective: lock expected layout and navigation behavior for agents/staff
- TDD mode: RED
- Suggested commit: `test(ui): add failing dashboard shell and navigation tests`
- Likely files:
   - `tests/ui/dashboard.shell.test.ts`
   - `tests/ui/navigation.test.ts`
- Checkpoint:
   - `npm run test` should fail in UI scope

### 11) GREEN: dashboard shell, metrics, and booking visibility

- Objective: deliver dashboard foundation and core operational visibility
- TDD mode: GREEN
- Suggested commit: `feat(ui): implement dashboard shell metrics and booking list`
- Likely files:
   - `src/ui/dashboard/*`
   - `src/ui/navigation/*`
   - `src/ui/shared/*`
   - `src/index.ts`
- Checkpoint:
   - `npm run test`

### 12) RED: records management UI interaction tests

- Objective: define create/edit/delete behavior from dashboard screens
- TDD mode: RED
- Suggested commit: `test(ui-records): add failing CRUD interaction tests`
- Likely files:
   - `tests/ui/records.agents.test.ts`
   - `tests/ui/records.staff.test.ts`
   - `tests/ui/records.appointments.test.ts`
- Checkpoint:
   - `npm run test` should fail in UI records scope

### 13) GREEN: records management UI implementation

- Objective: implement editable records workflows and persistence feedback
- TDD mode: GREEN
- Suggested commit: `feat(ui-records): implement dashboard record CRUD flows`
- Likely files:
   - `src/ui/records/*`
   - `src/ui/forms/*`
   - `src/ui/dashboard/*`
- Checkpoint:
   - `npm run test`

### 14) REFACTOR: UI accessibility and consistency

- Objective: improve semantics, labels, and reusable UI patterns
- TDD mode: REFACTOR
- Suggested commit: `refactor(ui): improve accessibility and component reuse`
- Likely files:
   - `src/ui/**/*`
   - `tests/ui/**/*`
- Checkpoint:
   - `npm run test:coverage`

### 15) RED: end-to-end operational flow tests

- Objective: codify complete behavior from dashboard through booking and records
- TDD mode: RED
- Suggested commit: `test(e2e): add failing main operational flow scenarios`
- Likely files:
   - `tests/e2e/main-operational-flows.test.ts`
   - `tests/e2e/fixtures/*`
- Checkpoint:
   - `npm run test` should fail in e2e scope

### 16) GREEN: end-to-end pass and release gate

- Objective: make all flows pass and enforce non-mergeable failure state
- TDD mode: GREEN
- Suggested commit: `feat(e2e): satisfy operational flows and enforce release gates`
- Likely files:
   - app files touched by failing scenarios
   - CI coverage gate file if needed
- Checkpoint:
   - `npm run test`
   - `npm run test:coverage`

### 17) REFACTOR: final cleanup and documentation

- Objective: finalize maintainability without behavior changes
- TDD mode: REFACTOR
- Suggested commit: `docs: finalize flow notes and quality checklist`
- Likely files:
   - `README.md`
   - `specs/2026-05-19-main-operational-flows/validation.md` (if updates needed)
   - small non-functional cleanup in `src/**/*`
- Checkpoint:
   - `npm run test:coverage`

## Execution Notes

- Keep commits small and single-purpose to preserve clear TDD evidence.
- If a RED step passes unexpectedly, add missing assertions before moving to GREEN.
- Do not combine RED and GREEN in one commit unless the change is extremely small and traceable.
- Coverage must remain at 100% after each GREEN or REFACTOR step.