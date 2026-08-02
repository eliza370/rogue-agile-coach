# Rogue Content Schema

## Purpose

This document defines the required structure for Rogue's practical agile content.

It ensures that Challenges, Interventions, Workshops, Teams, and Experiments are written consistently and can later be stored in the database.

---

# Challenge Content Schema

A Challenge describes an observable team problem or difficulty.

## Required Fields

Every Challenge must include:

- `title`
- `slug`
- `summary`
- `observable_symptoms`
- `possible_causes`
- `investigation_questions`
- `risks_of_ignoring`
- `recommended_interventions`
- `status`

## Optional Fields

A Challenge may also include:

- `related_challenges`
- `related_metrics`
- `framework_context`
- `sources`
- `notes`

## Field Rules

### title

A short, clear professional name.

Example:

`Repeated Sprint Spillover`

### slug

A lowercase URL-safe identifier.

Example:

`repeated-sprint-spillover`

### summary

A short explanation of the challenge.

The summary should describe the situation without blaming people.

### observable_symptoms

A list of things someone could reasonably observe.

Good examples:

- Work repeatedly carries into the next sprint.
- Sprint goals are frequently missed.
- Team members regularly report unfinished work during sprint review.

Bad examples:

- The team is lazy.
- The developers do not care.
- The Product Owner is incompetent.

### possible_causes

A list of possible explanations.

Possible causes must not be presented as confirmed diagnoses.

Use language such as:

- May be caused by
- Could indicate
- May be influenced by
- One possibility is

### investigation_questions

Questions that help the user gather evidence before choosing an intervention.

### risks_of_ignoring

Possible consequences if the challenge continues.

### recommended_interventions

A list of connected Intervention slugs.

### status

Allowed values:

- `draft`
- `reviewed`
- `published`
- `archived`

---

# Intervention Content Schema

An Intervention is a deliberate action intended to improve or better understand a team situation.

## Required Fields

Every Intervention must include:

- `title`
- `slug`
- `summary`
- `purpose`
- `appropriate_when`
- `avoid_when`
- `preparation`
- `steps`
- `expected_outcomes`
- `success_indicators`
- `follow_up`
- `status`

## Optional Fields

An Intervention may also include:

- `participants`
- `duration_minutes`
- `related_challenges`
- `related_workshops`
- `related_artifacts`
- `risks`
- `remote_notes`
- `in_person_notes`
- `sources`

## Field Rules

### purpose

Explain what the intervention is intended to change, reveal, or test.

### appropriate_when

Describe situations where the intervention may be useful.

### avoid_when

Describe situations where the intervention may be harmful, premature, or ineffective.

This field is required.

### preparation

Describe what the facilitator must do before starting.

### steps

A numbered sequence that someone can follow.

### expected_outcomes

Describe what should exist, change, or become clearer after the intervention.

### success_indicators

Describe evidence that suggests the intervention helped.

### follow_up

Explain what should happen after the intervention.

### status

Allowed values:

- `draft`
- `reviewed`
- `published`
- `archived`

---

# Workshop Content Schema

A Workshop is a facilitated activity with participants, steps, and an expected output.

## Required Fields

Every Workshop must include:

- `title`
- `slug`
- `summary`
- `purpose`
- `participants`
- `duration_minutes`
- `materials`
- `preparation`
- `facilitation_steps`
- `expected_outputs`
- `common_failure_modes`
- `follow_up`
- `status`

## Optional Fields

A Workshop may also include:

- `minimum_participants`
- `maximum_participants`
- `remote_variation`
- `in_person_variation`
- `related_interventions`
- `related_artifacts`
- `sources`

## Field Rules

### participants

Describe who should attend.

Examples:

- Delivery team
- Product Owner
- Scrum Master
- Key stakeholders

### duration_minutes

Use a whole number.

Examples:

- `30`
- `60`
- `90`

### materials

List everything needed to run the workshop.

### facilitation_steps

Use numbered steps.

Each step should be understandable to someone with limited facilitation experience.

### expected_outputs

Every workshop must produce at least one:

- Decision
- Agreement
- Learning
- Prioritized list
- Map
- Plan
- Artifact
- Experiment

### common_failure_modes

Describe mistakes that may reduce the workshop's usefulness.

### status

Allowed values:

- `draft`
- `reviewed`
- `published`
- `archived`

---

# Team Workspace Schema

A Team record may include:

- `name`
- `description`
- `team_type`
- `working_method`
- `product_or_service`
- `is_active`
- `notes`
- `created_at`
- `updated_at`

## Team Content Rules

- Do not store insulting labels.
- Do not store simplistic maturity scores.
- Do not compare team velocity.
- Describe observable capabilities and working conditions.
- Sensitive coaching notes should not appear in public seed data.

---

# Experiment Content Schema

An Experiment records a team trying an intervention.

## Required Fields

Every Experiment must include:

- `team_id`
- `intervention_id`
- `hypothesis`
- `expected_outcome`
- `start_date`
- `review_date`
- `status`

## Optional Fields

An Experiment may also include:

- `challenge_id`
- `evidence`
- `result`
- `learning`
- `next_action`
- `completed_at`
- `cancelled_at`

## Status Values

Allowed values:

- `planned`
- `in_progress`
- `ready_for_review`
- `completed`
- `cancelled`

## Experiment Rules

- The review date cannot be earlier than the start date.
- Completed experiments must include a result.
- Cancelled experiments should record why they were cancelled.
- An unsuccessful experiment can still be valuable.
- Learning should describe what was discovered.
- Completed history should not be silently overwritten.

---

# Writing Standards

All Rogue content must:

- Use clear professional language.
- Avoid blaming individuals.
- Distinguish symptoms from possible causes.
- Avoid universal claims.
- Explain when advice may not apply.
- Connect knowledge to action.
- Use original wording.
- Include sources when factual claims require support.
- Be useful to someone with limited agile experience.

---

# Example Challenge Record

```yaml
title: Repeated Sprint Spillover
slug: repeated-sprint-spillover
summary: >
  Planned work repeatedly remains unfinished at the end of a sprint and moves
  into a later sprint.
observable_symptoms:
  - Sprint backlog items regularly remain incomplete.
  - Sprint goals are frequently missed.
  - Work is repeatedly carried into the next sprint.
possible_causes:
  - The team may be planning more work than its available capacity.
  - Work items may be too large or unclear.
  - Unplanned work may be interrupting delivery.
investigation_questions:
  - How much unplanned work enters during the sprint?
  - Are work items small enough to finish within the sprint?
  - Is the sprint goal used when selecting work?
risks_of_ignoring:
  - Forecasting may become less reliable.
  - Stakeholder confidence may decline.
recommended_interventions:
  - reduce-sprint-scope
  - split-work-items-smaller
status: draft
```
