---
name: wait-what
description: Rephrase the last unclear message.
disable-model-invocation: true
---

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Wait, I don't understand where you've got to here. Re-pitch that: give me a little context and use ASD-STE100 Simplified Technical English. If a relevant `GLOSSARY.md` exists, use its terms (follow `GLOSSARY-MAP.md` for the context); otherwise explain without setup.
