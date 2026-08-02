# Rogue Domain Model

## Purpose

This document defines the main content and workspace objects used by Rogue.

It keeps the application, database, content, and user interface consistent.

## Core Rule

Different kinds of agile knowledge must remain separate.

For example:

- Scrum is a framework.
- Backlog refinement is a practice.
- Story mapping is a workshop or technique.
- A team charter is an artifact.
- Repeated sprint spillover is a challenge.
- Limiting work in progress may be an intervention.

These are related, but they are not the same type of thing.

---

# MVP Entities

The first version of Rogue uses five main entities:

1. Challenge
2. Intervention
3. Workshop
4. Team
5. Experiment

---

## Challenge

A Challenge describes an observable problem, difficulty, or pattern affecting a team.

Examples:

- Repeated sprint spillover
- Ineffective backlog refinement
- Unclear priorities
- Ineffective retrospectives
- Low psychological safety

A Challenge may include:

- Title
- Short summary
- Observable symptoms
- Possible causes
- Questions to investigate
- Risks of ignoring it
- Recommended interventions
- Related metrics
- Related challenges
- Sources

### Challenge Rules

- A challenge is not a guaranteed diagnosis.
- Symptoms must be observable.
- Causes must be described as possibilities.
- A challenge may have several possible causes.
- A challenge may connect to several interventions.
- Rogue should not assume that every challenge is caused by poor team performance.

---

## Intervention

An Intervention is a deliberate action intended to improve or better understand a team situation.

Examples:

- Reduce sprint scope
- Introduce work-in-progress limits
- Clarify sprint goal selection
- Run a psychological safety workshop
- Create a shared prioritization agreement

An Intervention may include:

- Title
- Purpose
- Appropriate situations
- Inappropriate situations
- Preparation
- Steps
- Participants
- Duration
- Expected outcome
- Success indicators
- Risks
- Follow-up actions
- Related workshops
- Related artifacts
- Sources

### Intervention Rules

- Interventions are experiments, not guaranteed solutions.
- Every intervention must explain when it may be inappropriate.
- An intervention may address several challenges.
- An intervention may use one or more workshops.
- An intervention should describe what evidence to review afterward.

---

## Workshop

A Workshop is a facilitated activity with participants, steps, and an expected output.

Examples:

- Team charter workshop
- Story mapping session
- Five Whys
- Sailboat retrospective
- Dependency mapping
- Prioritization workshop

A Workshop may include:

- Title
- Purpose
- Participants
- Duration
- Materials
- Preparation
- Facilitation steps
- Expected output
- Remote variation
- In-person variation
- Common failure modes
- Follow-up actions
- Related artifacts
- Related interventions
- Sources

### Workshop Rules

- A workshop must produce an outcome, decision, learning, or artifact.
- A meeting without a defined purpose is not automatically a workshop.
- Workshop instructions should be usable by someone with limited facilitation experience.
- Remote and in-person differences should be described when relevant.

---

## Team

A Team represents a group using Rogue to understand challenges and run experiments.

A Team may include:

- Name
- Description
- Team type
- Working method
- Product or service
- Active status
- Notes
- Created date
- Updated date

### Team Rules

- Rogue should not rank teams.
- Rogue should not compare velocity between teams.
- Rogue should not assign a simplistic maturity score.
- Team observations should describe capabilities and behaviors rather than label people.

---

## Experiment

An Experiment records a team trying an intervention and reviewing the outcome.

An Experiment may include:

- Team
- Challenge
- Intervention
- Hypothesis
- Expected outcome
- Start date
- Review date
- Status
- Evidence
- Result
- Learning
- Next action

### Experiment Statuses

An experiment may have one of these statuses:

- Planned
- In Progress
- Ready for Review
- Completed
- Cancelled

### Experiment Rules

- Every experiment belongs to one team.
- Every experiment uses one primary intervention.
- An experiment may relate to one primary challenge.
- The hypothesis must describe the expected change.
- The result must record what actually happened.
- An unsuccessful experiment is still useful when learning is recorded.
- Completed experiments should not be silently changed.

---

# Future Entities

These entities may be added after the MVP:

- Framework
- Practice
- Artifact
- Metric
- Dysfunction
- Assessment
- Coaching Engagement
- Stakeholder
- Transformation Initiative
- Resource
- Source

They are not required for the first working version.

---

# Important Relationships

The main MVP relationships are:

- A Challenge may recommend many Interventions.
- An Intervention may address many Challenges.
- An Intervention may use many Workshops.
- A Workshop may support many Interventions.
- A Team may run many Experiments.
- An Experiment belongs to one Team.
- An Experiment uses one primary Intervention.
- An Experiment may address one primary Challenge.

In simple form:

Challenge → recommends → Intervention

Intervention → may use → Workshop

Team → runs → Experiment

Experiment → tests → Intervention

Experiment → addresses → Challenge

---

# Naming Rules

Use singular names for entity types:

- Challenge
- Intervention
- Workshop
- Team
- Experiment

Use plural names for collections and database tables:

- challenges
- interventions
- workshops
- teams
- experiments

Use clear professional terminology in the database and code.

RPG-themed names belong mainly in navigation and presentation.

For example:

- Database table: `challenges`
- Interface label: `Quest Board — Team Challenges`

Do not name the database table `quests`.

---

# Domain Decisions

## Challenge Versus Dysfunction

For the MVP, Rogue will use Challenge.

Challenge is broader and less judgmental.

A future Dysfunction entity may describe recognized anti-patterns in the Bestiary.

## Intervention Versus Solution

Rogue will use Intervention.

Solution suggests certainty.

Intervention makes it clear that the action should be tested and evaluated.

## Experiment Versus Action Item

Rogue will use Experiment for a structured attempt to create change.

A future action-item feature may track smaller follow-up tasks.

## Workshop Versus Meeting

Rogue will use Workshop when an activity has:

- A defined purpose
- Participants
- Facilitation steps
- An expected output

Not every meeting qualifies as a workshop.

---

# MVP Boundary

The MVP domain must support this user journey:

1. A user views a Challenge.
2. The user reviews possible causes and investigation questions.
3. The user selects an Intervention.
4. The user reads any connected Workshop instructions.
5. The user creates an Experiment for a Team.
6. The user records the result and learning.

Do not add new domain entities unless the current entities cannot support this journey.
