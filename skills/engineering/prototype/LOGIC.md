# Logic Prototype

Use a standalone HTML demo to let non-developers drive business logic, state transitions, data shape or an API idea (e.g. can X then Y happen?). For appearance, use [UI.md](UI.md).

## Process

1. **Frame:** before coding, put the model and specific question in a visible demo intro, not just a comment.
2. **Isolate:** put the reusable logic in one small `<script>` module; the throwaway page calls it, never the reverse. No DOM, `document` or button handlers inside. Pick by question:

   | Question | Shape |
   | --- | --- |
   | Discrete events over one state value | Pure reducer `(state, action) => state` |
   | Which actions are legal now? | Explicit state machine |
   | Transformations without implicit current state | Pure functions over a plain data type |
   | Logic owns ongoing internal state | Class/module with clear methods |

3. **Build:** inline HTML/CSS/JS; opens by double-click without framework, bundler, server or installation. Use domain language, readable typography, spacing, one accent, no animations. Arrange:
   - Title and one-line question.
   - Full relevant state as labelled fields, not raw JSON; rerender after every click and highlight changes where helpful.
   - Free play: always-available action buttons dispatch and rerender in any order.
   - Guided tabs: explain each scenario and what to watch for; starting resets to known state. Each ordered step is a real action button and advances the walkthrough. Cover happy path, tricky edge case and illegal attempt.
4. **Hand over:** send/open the file; let people drive it and add actions/scenarios on request. Use surprises to diagnose the idea.
5. **Close:** record verdict and exact runnable locator; retain the demo in the agreed workspace per [SKILL](SKILL.md). The validated module informs later authorized work; don't ship the HTML shell.

Keep it to one question. No tests or database; use in-memory state unless testing persistence is the question.
