> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask to generate subtree contracts through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm-bootstrap` creates source-backed contracts for a repository subtree, working from leaves toward parents. It defaults to `EGM.md`, preserving existing human `README.md` files.

## When to reach for it

Run `/egm-bootstrap <subtree>` yourself when a code area needs a navigable interface and invariants map. Use [egm-drift-report](./egm-drift-report.md) instead when contracts already exist and you want to check them against code. The [top-level README](../../README.md) covers installation and Oh My Pi command syntax. Install `egm-protocol` alongside this skill when selecting skills individually.

## Contracts, not code changes

Leaf contracts describe interfaces, invariants, side effects and verification with source evidence. Parent contracts index their documented children. You approve the exact destination files before writing starts, and the skill warns when the scope exceeds 15 subdirectories. Inaccessible source is reported as incomplete instead of guessed.

## Common questions

**Can I use `README.md` instead?**

Yes. Supply it explicitly as the contract basename and approve the preview. Existing human text outside generated or explicitly agreed sections is preserved.

**Does it configure the project or initialize OMP?**

No. It writes subtree documentation only; it does not replace `/init` or [setup-leankit](./setup-leankit.md).

## It's working if

- You see the proposed list of contract files before any are written.
- Each contract cites source for its claims or says `None found` where evidence is absent.
- Parent links lead to actual child contracts, and existing README prose stays intact by default.

## Where it fits

This is periodic subtree documentation. Follow it with a separately requested [egm-drift-report](./egm-drift-report.md) when you want to check those contracts against code. [ask-leankit](./ask-leankit.md) maps the wider set.
