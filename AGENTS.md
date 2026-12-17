# MizuUI Development Instructions

These instructions are for AI coding assistants **developing MizuUI itself**, not agents building applications that consume it.

## Purpose and scope

MizuUI is a lightweight, AI-first Vue 3 component library for everyday business applications, initially Karu and potentially Sora. It provides familiar controls, consistent visual behaviour, and maintainable APIs.

**Guiding principle: As simple as possible, but no simpler.**

Before proposing a new component or feature, challenge its necessity. Prefer finishing, testing, and reusing existing controls over expanding the library. Do not recreate PrimeVue or Vuetify.

## Architecture and repository

- Vue 3 Single-File Components with JavaScript and `<script setup>`; Vite library mode.
- Vue is a peer dependency and external to the bundle.
- Plain CSS and custom properties; no SCSS, Tailwind, PrimeVue, Vue Router, or Pinia dependency in the library.
- `src/components/`: published components.
- `src/styles/tokens.css`: theme values and colours.
- `src/styles/glass.css`: shared glass treatment.
- `src/styles/components.css`: genuinely shared component styles, including common invalid styling where appropriate.
- `src/index.js`: public component exports and stylesheet entry points.
- `documentation/pages/components/`: component documentation and interactive test examples.
- `documentation/`: local Vue/Vite documentation app, excluded from the published package.
- `vite.config.js`: library build configuration.

Keep the library independent of the documentation app, Karu, and Sora. Do not import documentation files into `src/`.

## Visual conventions

- **Neutral frosted glass is the default.** Optional colours remain visible at rest; reuse existing tokens and the Mizu gradient.
- Preserve translucent surfaces, blur, subtle borders, sheen, shadows, and consistent focus/hover/disabled states.
- Support light and dark modes through existing tokens and `prefers-color-scheme`.
- Respect `prefers-reduced-motion`.
- Avoid hardcoded application-specific layouts, backgrounds, and new palette entries.
- Check CSS specificity, scoped `:deep()` rules, pseudo-elements, and `color-mix()` inputs: gradient variables cannot be treated as plain colours.

## Component API conventions

- Prefer native HTML semantics, predictable props, and familiar names (`Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, etc.).
- Value controls use `modelValue` / `update:modelValue` for `v-model`; preserve existing `change` events where supported.
- Keep `Textarea` separate from `Input`; do not impose Button's variants on every control.
- Preserve public props, events, and behaviour unless a breaking change is explicitly agreed.
- Prefer a small targeted fix to a new abstraction or dependency.
- When a component has a wrapper, ensure `id`, `aria-describedby`, and other relevant native attributes reach the **actual interactive element**, not the decorative wrapper. Use `inheritAttrs: false` and `useAttrs()` where needed.
- Expose `focus()` on interactive controls where consistent with the existing API.

## Forms, labels, and validation

- `FormField` coordinates field layout, label, focus/value state, help text, and error messages. It does **not** validate business rules. The consuming application supplies `error`.
- `Label` owns label appearance and floating animation. Avoid competing positioning rules in FormField and Label.
- Supported FormField variants: `standard`, `inline`, and `floating`. Floating labels rest across the top border, with a subtle **neutral glass** treatment, not a solid dark badge.
- Native text inputs can use a resting label inside the control. Multiline Textarea resting labels align with the first line, not the vertical centre.
- Select, DatePicker, and TimePicker already display placeholders: do not overlay a second resting label. Show the floating label on focus or when populated, while retaining the control's own placeholder when empty. Do not hide the entire control with an overbroad CSS selector.
- Checkbox, Radio, and ToggleSwitch use their own adjacent labels; **do not add floating labels**. Radio groups should use a `fieldset` and `legend` where appropriate.
- Interactive controls support an `invalid` state where applicable, with consistent red border/glow and `aria-invalid`. Connect error/help text using `aria-describedby`.
- Preserve native `required` semantics for native inputs. Custom button-based pickers/selects use application-controlled validation; hidden inputs can participate in form submission but must not be relied on for browser constraint validation.
- Documentation validation demos should use `novalidate`, a Submit button, Reset button, a visible `Required` message, and a success state. Avoid accidentally demonstrating browser validation bubbles as MizuUI's custom validation.
- Check empty, populated, focus, blur, invalid, disabled, and cleared states. Never assume that a visually attractive example is functionally correct.

## Accessibility and correctness

- Preserve keyboard navigation, focus indicators, disabled and readonly semantics, labels, and adequate contrast.
- Keep native inputs accessible; do not hide them in a way that breaks keyboard use or native form behaviour.
- For date-only values, preserve `YYYY-MM-DD` without unintended UTC shifts. Time-only values use `HH:mm` without implicit time-zone conversion.
- Test native form participation and application validation separately.
- Test both light and dark modes and reduced motion.

## Development workflow

1. **Inspect first:** read the existing component, related shared CSS, `src/index.js`, and documentation page. Do not invent repository details or assume an earlier change was applied.
2. **Discuss scope:** challenge unnecessary features, complexity, or duplicated functionality. Honour requests to plan before coding.
3. **Change one file at a time** when working interactively. When asked for a full replacement, provide the **complete ready-to-paste file**, preserving existing features and conventions.
4. Prefer the smallest correct implementation. Avoid speculative refactoring.
5. Update exports for new public components; update the matching documentation page and properties table.
6. Use the documentation app as an interactive visual test harness. Verify real component behaviour, not approximations.
7. Run `npm run build` and check the documentation app. Inspect console errors and actual rendered states before claiming success.
8. Before release, verify the package exports, compiled CSS, package name, version, and consumer installation in Karu.

## Documentation and publishing

- Keep the docs as a simple Vue/Vite app with component pages. Do not add Storybook, VitePress, a router, or search without a demonstrated need.
- Avoid duplicating extensive FormField guidance on each control page: show one relevant integration example and refer to FormField for the full pattern.
- Publish only from the intended release branch/workflow; **do not assume publishing automation has been tested**. Verify npm and GitHub Actions configuration before changing it.
- Keep documentation and local assets out of the published package. Respect third-party licences.
- Treat breaking API changes deliberately and document them.

## Non-goals

- Full parity with PrimeVue or Vuetify.
- A heavyweight form-validation framework or theme service.
- Application-specific authentication, routing, data access, or layouts.
- Framework-independent abstractions for hypothetical React support.
- A sophisticated data grid merely to eliminate a dependency.

## Final check

Before implementing anything, ask: **Does this make everyday AI-generated applications more consistent and easier for humans to maintain, without unnecessary complexity?** If not, challenge the requirement and propose a simpler alternative.
