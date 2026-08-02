-- Rogue local development seed data
-- All records are fictional, public reference content.

insert into public.challenges (
  id, title, slug, summary, category,
  observable_symptoms, possible_causes, investigation_questions,
  risks_of_ignoring, status
)
values
  (
    '10000000-0000-0000-0000-000000000001',
    'Repeated Sprint Spillover',
    'repeated-sprint-spillover',
    'Planned work repeatedly remains unfinished at the end of a sprint and moves into a later sprint.',
    'Delivery',
    array[
      'Sprint backlog items regularly remain unfinished.',
      'Sprint goals are frequently missed.',
      'Work repeatedly moves into the next sprint.'
    ],
    array[
      'The team may be planning more work than its available capacity.',
      'Work items may be too large or unclear.',
      'Unplanned work may be interrupting delivery.',
      'Dependencies may prevent work from finishing inside the sprint.'
    ],
    array[
      'How much unplanned work enters during the sprint?',
      'Are work items small enough to finish within the sprint?',
      'How often does the team depend on people outside the team?',
      'Is the sprint goal used when selecting and adjusting work?'
    ],
    array[
      'Forecasting may become less reliable.',
      'Stakeholder confidence may decline.',
      'The team may normalize rushed or unfinished work.'
    ],
    'published'
  ),
  (
    '10000000-0000-0000-0000-000000000002',
    'Ineffective Backlog Refinement',
    'ineffective-backlog-refinement',
    'Work enters delivery without enough clarity, shared understanding, or useful preparation.',
    'Planning',
    array[
      'Refinement conversations repeatedly exceed their planned time.',
      'Team members discover major unknowns after work begins.',
      'Items regularly return to refinement without becoming clearer.',
      'Only one or two people participate meaningfully.'
    ],
    array[
      'Items may be entering refinement before the product problem is understood.',
      'The team may lack shared preparation or participation expectations.',
      'Work items may be too large for a useful discussion.',
      'Refinement may be treated as approval rather than collaborative learning.'
    ],
    array[
      'What decisions should refinement make possible?',
      'Which unknowns repeatedly appear after work starts?',
      'Who currently prepares for refinement?',
      'Are items small enough for a focused conversation?'
    ],
    array[
      'Delivery may become slower and less predictable.',
      'Misunderstandings may create avoidable rework.',
      'Refinement may consume time without increasing readiness.'
    ],
    'published'
  ),
  (
    '10000000-0000-0000-0000-000000000003',
    'Unclear Priorities',
    'unclear-priorities',
    'The team receives competing signals about what matters most and struggles to focus.',
    'Product',
    array[
      'Several items are described as the highest priority.',
      'Work frequently changes direction before completion.',
      'Stakeholders bypass the agreed prioritization process.',
      'Team members cannot explain the current most important outcome.'
    ],
    array[
      'Decision ownership may be unclear.',
      'Stakeholders may be optimizing for different goals.',
      'The product strategy may not be translated into near-term choices.',
      'Urgency may be replacing explicit prioritization criteria.'
    ],
    array[
      'Who has authority to make the final priority decision?',
      'Which outcome should guide current trade-offs?',
      'How often do priorities change and why?',
      'What happens when stakeholders disagree?'
    ],
    array[
      'Work may remain unfinished as attention shifts.',
      'The team may lose confidence in planning.',
      'Important outcomes may be delayed by competing requests.'
    ],
    'published'
  ),
  (
    '10000000-0000-0000-0000-000000000004',
    'Ineffective Retrospectives',
    'ineffective-retrospectives',
    'Retrospectives repeat familiar conversations without producing meaningful learning or change.',
    'Improvement',
    array[
      'The same concerns appear in several retrospectives.',
      'Actions are recorded but rarely completed.',
      'Participation is low or dominated by a few voices.',
      'The event feels routine rather than useful.'
    ],
    array[
      'The team may be creating actions that are too vague or large.',
      'Psychological safety may be limiting honest discussion.',
      'The format may not fit the team''s current needs.',
      'No one may be responsible for reviewing previous experiments.'
    ],
    array[
      'Which previous actions were completed?',
      'What prevents people from speaking openly?',
      'Does each retrospective focus on a specific learning need?',
      'How does the team decide what to try next?'
    ],
    array[
      'Team problems may become normalized.',
      'People may disengage from improvement conversations.',
      'Trust in the retrospective process may decline.'
    ],
    'published'
  ),
  (
    '10000000-0000-0000-0000-000000000005',
    'Low Psychological Safety',
    'low-psychological-safety',
    'Team members may hesitate to raise concerns, admit mistakes, disagree, or ask for help.',
    'Team Health',
    array[
      'Concerns are raised privately rather than with the team.',
      'People avoid admitting uncertainty or mistakes.',
      'Meetings contain agreement but little constructive disagreement.',
      'Questions are delayed until problems become urgent.',
      'A small number of voices dominate discussions.'
    ],
    array[
      'Previous honesty may have been punished or dismissed.',
      'Power differences may make disagreement feel risky.',
      'Team norms may reward certainty and individual heroics.',
      'Conflict may be avoided rather than handled constructively.'
    ],
    array[
      'What happens when someone admits a mistake?',
      'Whose ideas are challenged safely and whose are not?',
      'Where do concerns surface outside formal meetings?',
      'How do leaders respond to disagreement or bad news?'
    ],
    array[
      'Risks and mistakes may remain hidden longer.',
      'Learning and experimentation may decline.',
      'Decision quality may suffer from missing perspectives.'
    ],
    'published'
  );

insert into public.interventions (
  id, title, slug, summary, purpose, appropriate_when, avoid_when,
  preparation, steps, expected_outcomes, success_indicators, follow_up, status
)
values
  (
    '20000000-0000-0000-0000-000000000001',
    'Reduce Sprint Scope',
    'reduce-sprint-scope',
    'Select less work, protect the sprint goal, and test whether a smaller commitment improves completion.',
    'Test whether the team is committing to more work than it can realistically finish.',
    array[
      'The team repeatedly carries work forward.',
      'Sprint goals are regularly missed.',
      'The sprint backlog contains several competing priorities.',
      'The team feels pressured to accept more work.'
    ],
    array[
      'Work is blocked mainly by unresolved external dependencies.',
      'Items are too large to complete within one sprint.',
      'Unplanned emergency work dominates team capacity.',
      'Leadership will punish the team for selecting less work.'
    ],
    array[
      'Bring recent evidence about spillover and interruptions.',
      'Identify known leave, support duties, and dependencies.',
      'Make sure the proposed sprint goal is understandable.',
      'Ask which work is genuinely essential.'
    ],
    array[
      'Review the sprint goal before discussing individual backlog items.',
      'Estimate realistic availability, including known interruptions.',
      'Select the smallest set of work needed to achieve the sprint goal.',
      'Remove lower-priority work before asking the team to commit.',
      'Agree on how unexpected work will be handled.',
      'Review the result and record what was learned.'
    ],
    array[
      'The team focuses on one understandable sprint goal.',
      'Selected work better reflects realistic capacity.'
    ],
    array[
      'The sprint goal is achieved more consistently.',
      'Less work carries into the following sprint.',
      'The team feels less pressure to rush unfinished work.'
    ],
    array[
      'Review completion and interruption evidence at the sprint retrospective.',
      'Decide whether to continue, adapt, or stop the experiment.'
    ],
    'published'
  ),
  (
    '20000000-0000-0000-0000-000000000002',
    'Split Work into Smaller Outcomes',
    'split-work-into-smaller-outcomes',
    'Break large work items into smaller pieces that can deliver useful value independently.',
    'Test whether smaller slices reduce uncertainty and make work easier to complete and review.',
    array[
      'Items regularly remain unfinished because they are too large.',
      'Testing and feedback happen late in the sprint.',
      'One item contains several independent outcomes.'
    ],
    array[
      'The main delay is an external dependency rather than item size.',
      'The proposed split creates technical tasks with no meaningful outcome.',
      'The team does not yet understand the user or business need.'
    ],
    array[
      'Choose one recent item that was too large to finish.',
      'Clarify the user or business outcome it was meant to create.'
    ],
    array[
      'Describe the complete desired outcome.',
      'Identify the smallest useful result that could be reviewed.',
      'Separate optional behavior from essential behavior.',
      'Check that each slice can be tested and demonstrated.',
      'Select one small slice to try first.'
    ],
    array[
      'The team begins and finishes smaller units of useful work.',
      'Feedback becomes available earlier.'
    ],
    array[
      'Items finish earlier within the sprint.',
      'Testing begins sooner.',
      'Less work remains partially complete.'
    ],
    array[
      'Review whether the smaller slices still delivered meaningful value.',
      'Refine the splitting approach using what the team learned.'
    ],
    'published'
  );

insert into public.challenge_interventions (
  challenge_id, intervention_id, recommendation_order, rationale
)
values
  (
    '10000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000001',
    1,
    'Useful when the team may be committing beyond its realistic capacity.'
  ),
  (
    '10000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000002',
    2,
    'Useful when large or unclear work items repeatedly remain unfinished.'
  );
