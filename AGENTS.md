# AGENTS.md

## Project

Rogue is an open-source agile coaching decision-support dashboard.

It helps agile professionals identify team challenges, investigate possible causes, choose interventions, run workshops, and track outcomes as experiments.

## Required Reading

Before planning or changing the project, read:

- `docs/PRODUCT_VISION.md`
- `docs/MVP_SCOPE.md`
- `docs/DOMAIN_MODEL.md`
- `docs/CONTENT_SCHEMA.md`

Use the relevant skill files in `skills/` when working on a matching task.

## MVP Journey

The first working version must support this journey:

1. View a team challenge.
2. Review its symptoms and possible causes.
3. Review investigation questions.
4. Select a connected intervention.
5. Read connected workshop instructions when applicable.
6. Create an experiment for a team.
7. Record the expected outcome and review date.
8. Record the result and learning.

## Working Rules

- Keep changes small and focused.
- Do not add features outside the MVP without documenting them as future ideas.
- Do not rename domain concepts without updating all documentation.
- Do not mix frameworks, practices, challenges, interventions, workshops, and artifacts.
- Do not introduce complex architecture before the MVP requires it.
- Do not delete existing files or functionality unless the task explicitly requires it.
- Do not change unrelated files while completing a focused task.
- Preserve Git history and completed experiment records.
- Use professional names in code and data.
- Keep RPG language mainly in navigation and presentation.

## Agile Content Rules

- Treat symptoms as observations.
- Treat causes as possibilities rather than confirmed diagnoses.
- Do not blame individuals.
- Do not present interventions as guaranteed solutions.
- Explain when an intervention may be inappropriate.
- Do not compare team velocity.
- Do not create simplistic maturity scores.
- Do not place confidential real-world coaching information in public seed data.

## Implementation Rules

For every feature:

1. Identify the user problem.
2. Confirm that it supports the MVP journey.
3. Review the domain model.
4. Design the smallest useful version.
5. Define validation and permissions.
6. Implement loading, empty, success, and error states.
7. Add or update tests.
8. Update documentation.
9. Run the quality checks.
10. Summarize what changed.

## Safety

- Never commit secrets, passwords, tokens, or private keys.
- Use environment variables for secrets.
- Keep example data fictional and sanitized.
- Validate data at both the application and database layers when applicable.
- Do not weaken access controls merely to make a test pass.

## Completion Standard

A task is complete when:

- The requested behavior works.
- The implementation matches Rogue terminology.
- Validation and failure states are handled.
- Relevant tests pass.
- Documentation is current.
- No unrelated files were changed.
- The working tree contains only intentional changes.
