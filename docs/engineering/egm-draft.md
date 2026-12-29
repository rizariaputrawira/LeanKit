> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask for a design draft through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm-draft` turns a brief, notes, or sufficient current discussion into a design draft. It reconciles the design with decisions already made instead of silently picking a previous brief from disk.

## When to reach for it

You invoke `/egm-draft` yourself once there is enough context to write. See the [top-level README](../../README.md) for installation and Oh My Pi command syntax. If the problem still needs exploration, use [egm-brainstorm](./egm-brainstorm.md); if a draft already exists, use [egm-review](./egm-review.md).

## Prerequisites

Install `egm-protocol` alongside this skill and supply a readable brief or notes, or enough detail in the current conversation. The draft normally goes under `.scratch/egm/`; active OMP plan mode uses session scratch.

## The design draft

The draft connects problem and constraints to design, alternatives, risks, ordered implementation steps, and verification. The agent presents the whole draft at once, and asks you to resolve contradictions with prior decisions. It does not change production files.

## Common questions

**Can I keep the design outside scratch?**

Yes. Explicitly ask to save it to `docs/designs/<slug>.md` or another allowed destination. In plan mode the host's write restrictions still apply. Tracker publication is a separate action.

## It's working if

- The draft names the interfaces, ordered edits, tests, and unknowns needed to evaluate the design.
- A changed earlier decision is brought to you rather than silently overwritten.
- You receive the exact path to pass into review.

## Where it fits

This is the authoring step between [egm-brainstorm](./egm-brainstorm.md) and [egm-review](./egm-review.md), though either neighbour is optional. [ask-leankit](./ask-leankit.md) maps the broader workflow.
