---
name: rogue-domain-model
description: Use this skill when designing Rogue entities, relationships, database tables, content types, validation rules, or feature behavior.
---

# Rogue Domain Model Skill

## Purpose

Use this skill to keep Rogue's data model and terminology consistent.

Before changing the domain model, review:

- `docs/PRODUCT_VISION.md`
- `docs/MVP_SCOPE.md`
- `docs/DOMAIN_MODEL.md`

## MVP Entities

The MVP includes:

- Challenge
- Intervention
- Workshop
- Team
- Experiment

Do not create additional entities unless the existing model cannot support the MVP user journey.

## Entity Separation

Keep different concepts separate.

- Framework: an organized system of principles, roles, events, or practices
- Practice: a repeatable way of working
- Challenge: an observable team problem or difficulty
- Intervention: an action intended to create or test improvement
- Workshop: a facilitated activity with steps and an expected output
- Artifact: a document, visual, agreement, or other output
- Team: a group using Rogue
- Experiment: a recorded attempt to test an intervention

Do not combine these into one generic content type without a strong reason.

## Language Rules

Use neutral and practical language.

Prefer:

- Possible cause
- Observable symptom
- Investigation question
- Intervention
- Experiment
- Evidence
- Learning

Avoid:

- Guaranteed diagnosis
- Best practice for every team
- Agile failure
- Bad team
- Low-performing people
- Universal solution

## Relationship Rules

The MVP relationships are:

- Challenges and Interventions have a many-to-many relationship.
- Interventions and Workshops may have a many-to-many relationship.
- A Team may have many Experiments.
- An Experiment belongs to one Team.
- An Experiment uses one primary Intervention.
- An Experiment may address one primary Challenge.

## Database Naming

Use plural snake_case names for database tables.

Examples:

- `challenges`
- `interventions`
- `workshops`
- `teams`
- `experiments`
- `challenge_interventions`
- `intervention_workshops`

Use professional names in code and data.

Do not use themed database names such as:

- `quests`
- `monsters`
- `weapons`
- `characters`

The RPG theme belongs in the interface layer.

## Validation Principles

Important records should have clear validation.

Examples:

- Titles must not be empty.
- Experiment review dates must not be earlier than start dates.
- Completed experiments should include a result.
- Challenge causes should not be presented as confirmed facts.
- Interventions should include expected outcomes.
- Workshops should include facilitation steps and expected outputs.

Exact field lengths and database constraints will be defined during database design.

## Feature Questions

Before adding or changing an entity, ask:

1. What real user concept does this represent?
2. Is it different from an existing entity?
3. What information belongs to it?
4. What other entities does it connect to?
5. Does the MVP require it?
6. Can the relationship preserve useful meaning and history?
7. Could the model encourage harmful team ranking or false certainty?

## Domain Safety Rules

- Do not create team maturity scores.
- Do not compare team velocity.
- Do not describe assumptions as diagnoses.
- Do not store sensitive coaching notes in public seed data.
- Do not turn human behavior into simplistic performance rankings.
- Do not make completed experiment history disappear.

## Definition of Done

A domain-model change is complete when:

- The entity or relationship has a clear purpose.
- Its naming matches Rogue terminology.
- Its rules and validation are documented.
- Its connection to the MVP journey is clear.
- Relevant documentation is updated.
- Future developers can distinguish it from similar concepts.
