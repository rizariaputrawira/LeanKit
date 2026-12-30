---
name: grilling
description: Grill the user to stress-test a plan, decision or idea.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work in **rounds**. The **frontier** is every decision with settled prerequisites. Ask that frontier in one round, then wait for answers.

When the host exposes native interactive `ask` forms, one form may hold independent bounded decisions in the same frontier. Escape decision text as HTML. A timeout or cancellation is not confirmation and does not advance the round. Keep dependent questions for later rounds.

For open-ended questions, or when interactive forms are unavailable, number each question and give your recommended answer:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Recompute the frontier after each round of answers. Questions depending on decisions still open belong to later rounds.

Before presenting any questions in a round, settle its required lookups. Delegate separable investigations to fresh subagents with inherited chat off where supported; otherwise look up facts locally. Wait for pending results even if another question is independent. Mark inaccessible facts and dependent decisions explicitly unresolved, then recompute the frontier from verified facts. Ask the resulting decisions, not questions the tools could answer.

Finish only when every required fact is verified, every branch visited and no decision remains unresolved. Do not act until the human confirms shared understanding.
