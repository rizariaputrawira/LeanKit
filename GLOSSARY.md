# leankit

A collection of agent skills for Oh My Pi and other harnesses. Tracker-backed workflows use project configuration. Local planning and draft review do not require a tracker.

## Language

**Issue tracker**:
The tool that hosts a repo's issues: GitHub Issues, Linear, a local `.scratch/` markdown convention, or similar. Skills like `to-tickets`, `to-spec`, and `triage` read from and write to it.
_Avoid_: backlog manager, backlog backend, issue host

**Issue**:
A single tracked unit of work inside an **Issue tracker**: a bug, task, spec, or slice produced by `to-tickets`.

**Implementation ticket**:
An **Issue** that describes a verifiable slice of work, not a parent spec or a **Decision ticket**.

**Decision ticket**:
A `wayfinder` unit: a child **Issue** of a `wayfinder:map` holding a *question* whose resolution is a decision, not a slice of a build to execute. The **decision** qualifier is what keeps it distinct from an implementation ticket; `wayfinder` introduces the term, then uses "ticket".

**Triage category**:
The kind of incoming item, such as a bug report or feature request.

**Triage state**:
The item's status in the triage state machine, such as `needs-triage` or `ready-for-agent`. Each canonical state maps to a real label in the **Issue tracker** via [`docs/agents/triage-labels.md`](./docs/agents/triage-labels.md).

## Relationships

- An **Issue tracker** holds many **Issues**
- A triaged item has one **Triage category** and one **Triage state** at a time
- A **Decision ticket** is an **Issue** (a child of a `wayfinder:map`)

## Flagged ambiguities

- "backlog" was previously used to mean both the *tool* hosting issues and the *body of work* inside it. Resolved: the tool is the **Issue tracker**; "backlog" is no longer used as a domain term.
- "backlog backend" / "backlog manager". Resolved: collapsed into **Issue tracker**.
