# MizuUI

**Beautiful, lightweight Vue components. Built for developers. Designed for AI.**

MizuUI is an AI-first component library for Vue 3. It provides familiar, reusable interface components with consistent styling, accessible native behaviour, and a distinctive frosted-glass design.

The goal is simple: **make it easy for AI coding assistants to build polished applications without reinventing the interface every time.**

### Quick Links

- 📖 **[Documentation: MizuUI - Vue Component Library](https://mizuui.github.io/mizu-vue/)**
- 📦 **[npm Package](https://www.npmjs.com/package/@mizuui/mizu-vue)**
- 💻 **[GitHub Repository](https://github.com/MizuUI/mizu-vue)**

## Why MizuUI?

AI can generate a button, input, or dialog in seconds. But without shared conventions, every generated page can look and behave differently.

MizuUI provides a small set of predictable building blocks:

- **Familiar names:** Components are named after the HTML elements and UI patterns developers and AI already know.
- **Simple APIs:** Straightforward props and standard Vue `v-model` patterns.
- **Consistent design:** Shared colours, light/dark tokens, and signature glass styling.
- **Native foundations:** Built on HTML elements and Vue 3, not a heavyweight UI framework.
- **AI-friendly usage:** Easy to discover, import, and reuse in generated code.

MizuUI is deliberately focused on common, everyday application controls. It is **not** intended to recreate every component or feature of a large UI framework.

## Installation

MizuUI is available on npm.

**Vue 3**

```bash
npm install @mizuui/mizu-vue
```

Import the components and compiled stylesheet:

```vue
<script setup>
import { Button, Input } from '@mizuui/mizu-vue'
import '@mizuui/mizu-vue/styles.css'
</script>

<template>
  <Button label="Save" color="blue" variant="solid" />
  <Input placeholder="Customer name" />
</template>
```

Vue 3 is required in the consuming application.

**npm package:** [@mizuui/mizu-vue](https://www.npmjs.com/package/@mizuui/mizu-vue)

## Documentation

**MizuUI - Vue Component Library**

The MizuUI documentation site provides interactive examples and detailed component references.

Each component has a dedicated page covering:

- Available properties and configuration
- Colours, variants, and visual effects
- Interactive examples
- Form validation and accessibility
- Keyboard interactions and component behaviour

The documentation is built using Vue 3 and Vite and deployed through GitHub Pages.

Documentation is automatically rebuilt when changes are pushed to the `main` branch.

You can also run the documentation locally using the instructions below.

## Components

MizuUI covers the everyday controls most business applications need, including:

- Buttons and interactive controls
- Text inputs and text areas
- Checkboxes and radio buttons
- Selection controls
- Date and time pickers
- Toggle buttons and switches
- Cards and dialogs
- Dividers
- Icon-enabled controls

The component set continues to evolve.

The **documentation application is the source of truth** for available components, their properties, and usage examples.

The library grows only when real application needs justify new components.

## The MizuUI Look

MizuUI's signature is **frosted glass**: translucent surfaces, subtle highlights, illuminated edges, and soft depth.

Components follow the operating system's light or dark preference.

**Glass is the default.** Components look like MizuUI without any styling props.

Colour is an explicit choice, using a shared palette that includes the Mizu brand gradient.

```vue
<template>
  <Button label="Default glass" />
  <Button label="Save" color="blue" variant="solid" />
  <Button label="Delete" color="red" variant="outlined" />
  <Button label="Mizu" color="mizu" variant="solid" sheen lift />
</template>
```

Optional motion effects respect reduced-motion preferences.

## Icons

Components that support icons accept a CSS class string, allowing them to work with compatible icon fonts.

MizuUI is designed to pair with **MizuIcons**, but has no dependency on it.

MizuIcons is maintained separately:

[MizuUI / mizu-icons](https://github.com/MizuUI/mizu-icons)

Example using icon classes:

```vue
<template>
  <Button icon="pi pi-save" label="Save" color="mizu" variant="solid" />
  <Button icon="pi pi-trash" color="red" aria-label="Delete" />
</template>
```

The example assumes a compatible icon stylesheet is already loaded.

Icon-only controls must always have an `aria-label`.

## Dates and Times

Date and time values use plain strings in the same formats as native HTML inputs:

- **Dates:** `YYYY-MM-DD`
- **Times:** `HH:mm`

They are never JavaScript `Date` objects.

This avoids timezone conversion problems where a selected calendar day can unexpectedly shift when converted between time zones.

For database-backed applications, these values can be stored using appropriate `DATE` and `TIME` column types.

## AI-First Development

MizuUI is designed to make AI-generated interfaces more consistent and maintainable.

Rather than generating new buttons, inputs, and dialogs for every application, AI assistants can reuse established components with predictable APIs and styling.

When using MizuUI with an AI coding assistant, provide guidance such as:

> Use the existing MizuUI components for common controls.
>
> Follow the documented props and native HTML conventions.
>
> Do not recreate or restyle a control when an appropriate MizuUI component already exists.
>
> Use application-level CSS for layout rather than modifying the library.

The package also ships generated reference documentation in `ai/`, so an assistant can read exactly which components are installed and how to use them:

- `node_modules/@mizuui/mizu-vue/ai/README.md`: setup, conventions and a component index
- `node_modules/@mizuui/mizu-vue/ai/components/<Name>.md`: props, events, slots, methods and examples
- `node_modules/@mizuui/mizu-vue/ai/components.json`: the same data as JSON

It is generated from the component source by `npm run ai:build`, which also runs before every `npm run build`.

This guidance improves consistency, although an instruction file alone cannot guarantee that an AI assistant will follow every rule.

## Local Development

The repository contains both the component library and a lightweight documentation application.

Install dependencies:

```bash
npm install
```

Start the documentation application:

```bash
npm run dev
```

Open the local URL shown by Vite to explore and test components.

### Building the Library

Build the distributable component library:

```bash
npm run build
```

The compiled JavaScript and CSS are generated in `dist/`.

### Building the Documentation

Build the documentation site:

```bash
npm run docs:build
```

Preview the production documentation build:

```bash
npm run docs:preview
```

### Project Structure

- `src/components/` contains reusable Vue components.
- `src/styles/` contains design tokens and shared styling.
- `src/index.js` defines public exports; `src/plugins.js` is the build entry and adds `createMizuUI`.
- `documentation/` contains live examples and component documentation.
- `.github/workflows/` contains automated deployment and publishing workflows.

The documentation application is not included in the published npm package.

Contributors and AI agents working on the library itself should follow `AGENTS.md`.

## Releases and Versioning

MizuUI uses semantic versioning.

Versions follow the format:

`MAJOR.MINOR.PATCH`

For example:

- `0.1.0` - Initial public release
- `0.1.1` - Patch release
- `0.2.0` - Minor release
- `1.0.0` - First stable major release

The repository uses three primary branches:

| Branch | Purpose |
|--------|---------|
| `develop` | Ongoing development |
| `release` | Release preparation and testing |
| `main` | Production-ready releases |

The publishing workflow is designed to publish new npm versions automatically when changes reach `main`.

Patch versions increment automatically, while manually specified higher versions are respected.

Publishing uses npm Trusted Publishing with GitHub Actions, avoiding the need for long-lived npm authentication tokens.

Documentation deployment and npm package publishing are managed by separate workflows.

## Philosophy

**As simple as possible, but no simpler.**

MizuUI prioritises:

- Everyday usefulness
- Recognisable APIs
- Visual consistency
- Native HTML behaviour
- Maintainable code
- AI-friendly conventions

It is designed to be shared across applications, including lightweight AI-generated tools and larger developer-maintained systems.

MizuUI is intentionally not a replacement for every feature offered by large component frameworks.

It provides the common controls developers use every day, with a consistent design language and minimal unnecessary complexity.

## Status

**MizuUI is publicly available on npm and under active development.**

Current public release: `0.1.0`

The component library is evolving, and APIs may change as new components and improvements are introduced.

## Links

- **Repository:** [MizuUI / mizu-vue](https://github.com/MizuUI/mizu-vue)
- **npm:** [@mizuui/mizu-vue](https://www.npmjs.com/package/@mizuui/mizu-vue)
- **Icons:** [MizuUI / mizu-icons](https://github.com/MizuUI/mizu-icons)
- **Issues:** [GitHub Issues](https://github.com/MizuUI/mizu-vue/issues)

---

**MizuUI - Build beautiful interfaces. Keep development simple.**