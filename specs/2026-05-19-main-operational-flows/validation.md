# Validation: Main Operational Flows

- [x] Dashboard loads and displays key information for agents and staff
- [x] Users can book, view, and edit appointments
- [x] Records for agents, staff, and appointments are created, read, updated, and deleted as expected
- [x] End-to-end main operational flow scenarios pass through a single app harness
- [x] Tests are written first for new behavior (RED -> GREEN -> REFACTOR evidence in commit history)
- [x] Automated tests pass for DB, repositories, services, routes, UI, and e2e flow scenarios
- [x] Coverage report shows 100% code coverage for project scope
- [x] CI gate blocks merge when tests fail or coverage drops below 100%

## Final verification checkpoint

- `npm run build` passes
- `npm run test` passes
- `npm run test:coverage` passes at 100% thresholds