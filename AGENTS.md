# MizuUI Development Instructions

These instructions guide AI coding agents **working on the MizuUI library repository itself**. They are not instructions for applications that consume MizuUI.

## Purpose

MizuUI is a lightweight, AI-first Vue 3 component library, initially developed for business applications built with Karu and potentially Sora. Its purpose is to provide familiar, consistent controls that AI coding assistants can use easily and human developers can maintain.

**Guiding principle: As simple as possible, but no simpler.**

Do not attempt to recreate PrimeVue, Vuetify, or another comprehensive UI framework. Add components and features only when they solve a demonstrated everyday need.

## Architecture

- Vue 3 Single-File Components using JavaScript and `<script setup>`.
- Vite library mode, with Vue declared as a peer dependency and external to the bundle.
- Plain CSS and CSS custom properties. No SCSS or Tailwind requirement inside the library.
- No PrimeVue, Vue Router, Pinia, or other UI framework dependencies.
- Prefer native HTML elements and behaviours wherever practical.
- Keep component APIs small, predictable, and close to HTML conventions.
- Use familiar public component names such as `Button`, `Input`, `Textarea`, `Checkbox`, and `Dialog`.

## Repository boundaries

- `src/components/`: published Vue components.
- `src/styles/tokens.css`: colours, theme tokens, and design values.
- `src/styles/glass.css`: shared frosted-glass surface treatment.
- `src/styles/components.css`: genuinely shared component rules.
- `src/index.js`: public exports and stylesheet imports.
- `documentation/`: local demonstration and documentation app; must not be included in the published package.
- `vite.config.js`: library build configuration.

Keep the published library independent of the documentation app and of Karu/Sora. Never import documentation files into `src/`.

## Visual design

- **Neutral frosted glass is the default visual language.** Components should look coherent without requiring styling props.
- Preserve MizuUI's translucent surfaces, backdrop blur, subtle sheen, illuminated edges, and layered shadows.
- Support light and dark modes using `prefers-color-scheme` and existing tokens; do not introduce a theme service without a demonstrated need.
- Reuse existing colour tokens. Do not expand the palette casually.
- Maintain the existing Mizu brand gradient.
- Do not hardcode application-specific colours, headers, backgrounds, or navigation into components.
- Keep focus, disabled, hover, and pressed states visible and accessible.
- Respect `prefers-reduced-motion` for optional effects.

## Component API conventions

- Prefer `v-model` with `modelValue` and `update:modelValue` for value controls.
- Use native element types and attributes when appropriate, e.g. `Input type="text"` or `type="number"`.
- Keep `Textarea` separate from `Input`, reflecting native HTML semantics.
- Avoid unnecessary variants, props, wrappers, and abstractions.
- Keep `glass` as the default appearance, but follow each component's established API rather than imposing Button's API everywhere.
- Preserve existing public props and events unless a breaking change is explicitly approved.
- Avoid introducing new dependencies when a native browser or Vue feature suffices.

## Accessibility and correctness

- Use semantic native controls and preserve keyboard interaction.
- Ensure focus indicators, disabled semantics, accessible labels, and suitable contrast.
- Do not hide native inputs in ways that break form submission, validation, or keyboard access.
- Test checked/unchecked, empty, disabled, readonly, focus, and invalid states where applicable.
- Check both light and dark modes and reduced-motion behaviour.
- Be cautious with CSS pseudo-elements and scoped/global style interactions.

## Development workflow

1. Inspect the existing component, shared CSS, public exports, and its documentation example before changing code.
2. Explain trade-offs when a requested feature adds complexity or duplicates existing behaviour.
3. Make the smallest targeted change that preserves established APIs and visual identity.
4. Keep shared visual treatments in shared stylesheets when genuinely reusable; keep component-specific behaviour local.
5. Update `src/index.js` for new public components.
6. Update or add a matching `documentation/pages/` example, including props and interaction states.
7. Run `npm run build` and verify the documentation app with `npm run dev`.
8. Review output for regressions before considering the change complete.

## Documentation

The documentation app is also the visual test harness. Keep it simple: Vue and Vite, with a small navigation shell and individual component pages. Do not add Storybook, VitePress, a router, search, or another documentation framework unless there is a clear need.

Examples must demonstrate the actual exported components, not visual approximations. Document real defaults and supported props, and keep examples synchronised with implementations.

## Publishing and compatibility

- Keep Vue external to the library bundle.
- Ship compiled CSS with the package.
- Keep documentation and local-only assets out of the published package.
- Verify package exports, installation examples, and package naming before release.
- Do not copy third-party component source without reviewing its licence and retaining required notices.
- Treat breaking API changes deliberately; document them before release.

## Non-goals

- Full parity with PrimeVue or Vuetify.
- A complete design-system or effects-engine configuration API.
- Application-specific authentication, routing, data access, or layouts.
- Framework-independent abstractions for hypothetical React support.
- Building a sophisticated data grid merely to eliminate a dependency.

## Final check

Before implementing a feature, ask: **Does this make everyday AI-generated applications more consistent and easier for humans to maintain, without unnecessary complexity?** If not, challenge the requirement and propose a simpler alternative.
