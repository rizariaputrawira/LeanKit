---
name: codebase-design
description: Deep modules, interfaces, seams, testability and design vocabulary.
---

# Codebase Design

Design deep modules for leverage, locality and testability. Use these terms precisely in design or restructuring.

## Glossary

| Term | Meaning |
| --- | --- |
| **Module** | Interface plus implementation at any scale: function, class, package or tier-spanning slice. Not unit, component or service. |
| **Interface** | Everything callers must know: types, invariants, ordering, errors, configuration, performance. Broader than API, signature, TypeScript `interface` or public methods. |
| **Implementation** | Module internals. “Adapter” is a role, not implementation size: a small Postgres adapter can hide large internals, a larger in-memory fake little code. |
| **Depth** | Capability per unit of interface learned, not implementation/interface line ratio (Ousterhout; rewards padding). |
| **Seam** _(Michael Feathers)_ | Where behavior can change without editing there; where an interface lives. Choose its location separately from what sits behind it; not “boundary” (DDD bounded context). |
| **Adapter** | Concrete implementation of an interface at a seam. |
| **Leverage** | Depth for callers: one implementation serves many callers and tests. |
| **Locality** | Depth for maintainers: change, bugs, knowledge and verification concentrate; fix once. |

## Deep vs shallow

Deep hides substantial behavior behind a small interface; shallow makes callers learn almost as much as the implementation does (e.g. complex pass-through). Reduce methods, simplify parameters and hide complexity.

## Principles

- Judge depth at the interface. Implementations can have swappable internals and private seams for tests without exposing them through the external seam.
- **Deletion test:** If deleting the module makes complexity vanish, it was a pass-through; if complexity reappears across callers, it earned its keep.
- **Interface is the test surface:** callers and tests cross the same seam; needing to test past it signals wrong shape.
- **One adapter is hypothetical; two make a real seam.** Introduce a seam only when behavior actually varies.

## Designing for testability

- Accept dependencies: `processOrder(order, paymentGateway)`, not `new StripeGateway()` inside `processOrder`.
- Return results: `calculateDiscount(cart): Discount`, not `applyDiscount(cart): void` mutating `cart.total`.
- Fewer methods to test, fewer params to set up.

## Relationships

A module has one interface shared by callers and tests at its seam. Adapters satisfy it. Depth, measured against that interface, yields leverage and locality.

## Rejected framings

Don't substitute line ratios for leverage, public/type signatures for the whole interface, or “boundary” for seam/interface.

## Going deeper

- Deepen a cluster given its dependencies: [DEEPENING.md](DEEPENING.md).
- Compare radically different interfaces on depth, locality and seam placement: [DESIGN-IT-TWICE.md](DESIGN-IT-TWICE.md).
