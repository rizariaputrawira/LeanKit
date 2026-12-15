# UI Prototype

Compare radically different layouts in the browser, not variations in color or copy. For state or logic, use [LOGIC.md](LOGIC.md).

## Two sub-shapes: strongly prefer sub-shape A

### Sub-shape A: adjustment to an existing page (preferred)

Use the existing route, even for a new section, card or flow step that fits inside it. Keep real data fetching, params, auth and surrounding app; `?variant=` swaps only the rendered subtree.

### Sub-shape B: a new page (last resort)

Only if no existing page can host the design, use a clearly named throwaway route (e.g. `/prototype/<name>`) following project routing conventions. Use the same `?variant=` switcher.

## Process

1. **Frame:** record the question, route and variant count in the prototype location or a top-of-file comment. Default to three, cap at five.
2. **Draft:** use available data and project styling/components; export named components (`VariantA`, `VariantB`, etc.). Vary layout, information hierarchy or primary affordance; if two drafts repeat the same card grid, redo one without it. Share a header if useful, not a layout that constrains the comparison. Keep read-only; stub mutations.
3. **Wire:** default to `A`; render the selected subtree under the existing data fetching (A) or on the throwaway route (B). Mount one shared switcher where project UI components live.
4. **Switch:** fixed bottom-center, visually distinct. Previous/next arrows cycle with wraparound; center shows key and optional name (`B (Sidebar layout)`). Use the framework router (e.g. `router.replace` or `navigate`) to update `?variant=` for sharing/reloads. Bind `←`/`→` except in `<input>`, `<textarea>` and `[contenteditable]`. Hide the bar in production via `process.env.NODE_ENV !== 'production'` or equivalent.
5. **Smoke check:** open the running prototype; in OMP use `playwright-cli` through `bash` (no MCP), with a named session. Inspect relevant viewports, verify click/keyboard switching and reload persistence, capture useful screenshots, then close the session. If unavailable use another exposed browser/viewer or report what could not be checked. Share the runnable URL, variant keys and screenshots; the human chooses.
6. **Close:** record the winner and reason, preserve runnable variants/switcher at the agreed exact locator per [SKILL](SKILL.md), and use the verdict only for later authorized implementation. Don't promote a route, losing variants or the switcher to production, or commit by default; reimplement production work properly.
