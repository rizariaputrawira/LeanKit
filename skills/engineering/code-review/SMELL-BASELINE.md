# Smell baseline

Fowler, *Refactoring*, ch. 3. See [sources](./SOURCES.md) and [upstream license](./LICENSE.matt).

| Smell | Symptom | Remedy |
| --- | --- | --- |
| Mysterious Name | Name hides intent or contents | Rename; clarify the design if needed |
| Duplicated Code | Same logic at multiple sites | Extract and reuse it |
| Feature Envy | Method mostly uses another object's data | Move it to that object |
| Data Clumps | Fields keep travelling together | Bundle them in a type |
| Primitive Obsession | Primitive hides a domain concept | Introduce a small domain type |
| Repeated Switches | Same type-based cascade recurs | Share dispatch or use polymorphism |
| Shotgun Surgery | One logical change scatters edits | Group what changes together |
| Divergent Change | One module changes for unrelated reasons | Split by reason for change |
| Speculative Generality | Hooks for absent requirements | Remove or inline them |
| Message Chains | Callers traverse a long object chain | Move traversal behind a method |
| Middle Man | Wrapper mostly delegates | Call the real target directly |
| Refused Bequest | Subtype rejects most inherited behavior | Prefer composition |
