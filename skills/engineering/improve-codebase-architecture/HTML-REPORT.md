# HTML Report Format

One static, self-contained HTML file in OS temp; no external resources or JavaScript.

## Scaffold

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Architecture review for {{repo name}}</title>
<style>
  body { margin: 0; font: 16px system-ui, sans-serif; color: #172033; background: #fafaf9; }
  main { max-width: 960px; margin: auto; padding: 3rem 1.5rem; }
  article, .recommendation { background: white; border: 1px solid #cbd5e1; border-radius: .75rem; padding: 1.5rem; margin: 2rem 0; }
  .diagrams { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
  svg { width: 100%; height: auto; }
  .seam { stroke-dasharray: 4 4; } .leak { stroke: #dc2626; } .deep { fill: #1e293b; }
</style>
<main>
  <header>...</header>
  <section id="candidates">...</section>
  <section id="top-recommendation">...</section>
</main>
</html>
```

## Header

Repo, date, legend: solid box = module, dashed line = seam, red arrow = leak, thick dark box = deep module. Skip intro.

## Candidate card

One `<article>` per candidate: short title naming deepening; strength badge (`Strong` emerald, `Worth exploring` amber, `Speculative` slate); dependency tag (`in-process`, `local-substitutable`, `ports & adapters`, `mock`); small monospaced files list; custom two-column Before/After; one sentence each for problem and solution; wins ≤6 words each; optional one-line amber ADR warning. Redraw unclear diagrams instead of explaining them in paragraphs.

## Diagram patterns

Vary by candidate; all static HTML/inline SVG.

### Static dependency graph
Label rectangles and paths; dashed seams, red leakage, both revisions.

### Hand-built boxes-and-arrows
Bordered labelled `<div>`s with SVG `<line>`/`<path>` over relative container; after: thick deep module, faded internals.

### Cross-section (good for layered shallowness)
Horizontal bands: six thin pass-throughs → one thick band labelled with responsibility.

### Mass diagram (good for "interface as wide as implementation")
Two rectangles per module: near-equal height for shallow; short interface atop tall implementation for deep.

### Call-graph collapse
Nested calls → single module with faded internal calls.

## Style guidance

Editorial whitespace, readable type, one accent plus red leakage/amber warnings. Around 320px tall and small uppercase schematic labels. No remote assets.

## Top recommendation section

Larger card with name, one-sentence why and anchor to its candidate.

## Tone

Use loaded `codebase-design` terms; don't substitute layer or wrapper when you mean module. Plain, terse copy and concrete wins: “Tests hit one interface”, “Pricing stops leaking”, “Delete 4 shallow wrappers”; not “cleaner code.” Name locality/leverage rather than hedging.
