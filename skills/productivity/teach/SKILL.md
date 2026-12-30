---
name: teach
description: Teach a concept in the current workspace.
disable-model-invocation: true
argument-hint: "What would you like to learn about?"
---

Only run on explicit human selection or request by name; otherwise recommend the skill and stop.

Teach across sessions. Use the directory from which `/teach` ran as the workspace; resolve format links relative to this installed skill.

## Teaching Workspace

| Path | Use |
| --- | --- |
| `MISSION.md` | Learner's reason and goals: [format](./MISSION-FORMAT.md) |
| `./reference/*.html` | Printable quick-reference artifacts, compressed from lessons |
| `RESOURCES.md` | Trusted sources and communities: [format](./RESOURCES-FORMAT.md) |
| `./learning-records/0001-<dash-case-name>.md` | Sequential insights, prior knowledge and revisions: [format](./LEARNING-RECORD-FORMAT.md) |
| `./lessons/0001-<dash-case-name>.html` | Sequential, self-contained lessons, one tightly scoped win each |
| `./assets/*` | Shared [components](#assets) |
| `GLOSSARY.md` (when requested) | Canonical teaching vocabulary: [definitions and aliases](./GLOSSARY-FORMAT.md) |
| `NOTES.md` | Preferences and scratch notes |

Add terms only once the learner has used them correctly. Leave unrelated project glossaries untouched and offer a separate teaching workspace.

## Philosophy

**Knowledge** comes from trustworthy sources, **skills** from relevant interactive practice, **wisdom** from interacting with learners and practitioners. Find high-trust resources first if `RESOURCES.md` is thin; never rely on parametric knowledge. Weight each by topic (theoretical physics favors knowledge; yoga favors skills).

### Fluency vs Storage Strength

Immediate retrieval (fluency) can masquerade as mastery. Build long-term storage with desirable difficulty: recall from memory, spacing across sessions, and interleaving related topics in **skills practice only**.

## Lessons

Make a short, beautiful HTML lesson (think Tufte), with readable typography and layout, one tangible mission-aligned win, and low working-memory demands. Link related lessons and references with HTML anchors, recommend the best primary source to read or watch, and invite follow-up questions. Show via native local preview, else host viewer or link; always give the exact path, never assume an opening CLI.

## Assets

Before writing, inspect `./assets/`. Every lesson links the shared stylesheet (first component). Reuse existing components; put new reusable quiz widgets, simulators or diagram helpers there and link them, not duplicated inline code.

## The Mission

If the mission is unclear or missing, ask why the user wants to learn before teaching. Tie each lesson to their real-world goal. Confirm mission changes with the user, then update `MISSION.md` and add a learning record.

## Zone Of Proximal Development

Challenge the learner just enough. Teach what they request; otherwise read their learning records and choose the most mission-relevant thing they can learn next.

## Knowledge

Teach only the knowledge needed for the target skill, before asking them to practice. Minimize difficulty during acquisition; cite external sources for claims and track trusted sources in `RESOURCES.md`.

Open each external URL in the current session and verify that it supports the claim before citing it, even if it is already in `RESOURCES.md`. Omit inaccessible citations and claims without verified support. If essential evidence is unavailable, ask for an accessible source before teaching that part. Keep local lesson, reference and asset links for navigation.

## Skills

Use effortful retrieval to make knowledge durable and flexible. Give immediate, ideally automatic feedback in interactive quizzes/light browser tasks or guided real-world steps (e.g. yoga poses). In quizzes, equalize answer word counts (character counts where possible), vary correct positions, and avoid formatting or order clues.

## Acquiring Wisdom

Try to answer, then point to reputable real-world feedback: forums, subreddits, local interest groups or budget-fitting classes. Respect a user's choice not to join.

## Reference Documents

Create printable references for reusable knowledge: cheatsheets, snippets, flowcharts, poses or routines. Lessons need no glossary. If one exists, use its terms in lessons and learning records; derive the HTML glossary from the canonical Markdown.

## `NOTES.md`

Record teaching preferences and working notes; consult them when planning and teaching.
