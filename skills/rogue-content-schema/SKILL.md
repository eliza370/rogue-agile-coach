---
name: rogue-content-schema
description: Use this skill when creating, reviewing, importing, validating, or displaying Rogue challenges, interventions, workshops, teams, and experiments.
---

# Rogue Content Schema Skill

## Purpose

Use this skill to keep Rogue content complete, consistent, practical, and safe.

Before creating or changing content, review:

- `docs\PRODUCT_VISION.md`
- `docs\MVP_SCOPE.md`
- `docs\DOMAIN_MODEL.md`
- `docs\CONTENT_SCHEMA.md`

## Core Rule

Every content type must follow its documented schema.

Do not create incomplete content records simply because the interface can display them.

## Challenge Requirements

A Challenge must include:

- Title
- Slug
- Summary
- Observable symptoms
- Possible causes
- Investigation questions
- Risks of ignoring
- Recommended interventions
- Status

Challenge language must remain neutral.

Never present a possible cause as a confirmed diagnosis.

## Intervention Requirements

An Intervention must include:

- Title
- Slug
- Summary
- Purpose
- Appropriate situations
- Situations where it should be avoided
- Preparation
- Steps
- Expected outcomes
- Success indicators
- Follow-up
- Status

Every intervention must explain when it may not be appropriate.

## Workshop Requirements

A Workshop must include:

- Title
- Slug
- Summary
- Purpose
- Participants
- Duration
- Materials
- Preparation
- Facilitation steps
- Expected outputs
- Common failure modes
- Follow-up
- Status

A workshop must produce an outcome, learning, decision, agreement, or artifact.

## Experiment Requirements

An Experiment must include:

- Team
- Intervention
- Hypothesis
- Expected outcome
- Start date
- Review date
- Status

Completed experiments require a result.

Cancelled experiments should record the reason.

## Content Quality Checks

Before approving content, verify:

1. Is the content practical?
2. Is it understandable to a beginner?
3. Does it avoid blaming people?
4. Are symptoms observable?
5. Are causes presented as possibilities?
6. Does the intervention explain when not to use it?
7. Are the steps specific enough to follow?
8. Is the expected output clear?
9. Are factual claims supported when necessary?
10. Does the content connect knowledge to action?

## Slug Rules

Slugs must:

- Use lowercase letters.
- Use hyphens between words.
- Avoid spaces.
- Avoid punctuation.
- Remain stable after publication when possible.

Example:

`low-psychological-safety`

## Status Rules

Content statuses are:

- `draft`
- `reviewed`
- `published`
- `archived`

Draft content should not appear as published guidance.

Archived content should remain available for history but should not be recommended.

## Source Rules

- Use original summaries.
- Do not copy proprietary training materials.
- Do not reproduce certification exam content.
- Cite primary or authoritative sources when possible.
- Clearly separate sourced facts from Rogue recommendations.
- Do not invent sources.

## Public Repository Rules

Seed content must not include:

- Real confidential team information
- Personal coaching notes
- Company secrets
- Private stakeholder details
- Sensitive performance assessments
- Copied copyrighted templates

Use fictional teams and sanitized examples.
