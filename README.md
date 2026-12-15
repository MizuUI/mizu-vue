# MizuUI

**Beautiful, lightweight Vue components. Built for developers. Designed for AI.**

MizuUI is an AI-first component library for Vue 3. It provides familiar, reusable interface components with consistent styling, accessible native behaviour, and a distinctive frosted-glass design.

The goal is simple: **make it easy for AI coding assistants to build polished applications without reinventing the interface every time.**

## Why MizuUI?

AI can generate a button, input, or dialog in seconds. But without shared conventions, every generated page can look and behave differently.

MizuUI provides a small set of predictable building blocks:

- **Familiar names:** components are named after the HTML elements and UI patterns developers and AI already know.
- **Simple APIs:** straightforward props and standard Vue `v-model` patterns.
- **Consistent design:** shared colours, light/dark tokens, and signature glass styling.
- **Native foundations:** built on HTML elements and Vue 3, not a heavyweight UI framework.
- **AI-friendly usage:** easy to discover, import, and reuse in generated code.

MizuUI is deliberately focused on common, everyday application controls. It is **not** intended to recreate every component or feature of a large UI framework.

## Installation

**Package publication is planned.** The following command will work once the package is published under this name.

**Vue 3**

```bash
npm install @mizuui/mizuvue
```

Import the components and the compiled stylesheet:

```vue
<script setup>
import { Button, Input } from '@mizuui/mizuvue'
import '@mizuui/mizuvue/styles.css'
</script>

<template>
  <Button label="Save" color="blue" variant="solid" />
  <Input placeholder="Customer name" />
</template>
```

Vue 3 is required in the consuming application.

## Components

MizuUI covers the everyday controls most business applications need, including buttons, form inputs, selection controls, date and time pickers, and dialogs.

The component set is evolving quickly, so the **documentation app is the source of truth** for what is available. Every component has a live page showing its examples, colours, states, keyboard support, and full list of properties.

To browse it, run the documentation app locally (see #local-development).

The library grows only when real application needs justify new components.

## The MizuUI look

MizuUI's signature is **frosted glass**: translucent surfaces, subtle highlights, illuminated edges, and soft depth. Components follow the operating system's light or dark preference.

**Glass is the default.** Components look like MizuUI without any styling props. Colour is an explicit choice, using a shared palette that includes the Mizu brand gradient.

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

Components that support icons accept a CSS class string, so you can use any icon font. MizuUI is designed to pair with [MizuIcons](https://github.com/MizuUI/mizu-icons), but has no dependency on it.

```vue
<script setup>
import '@mizuui/mizuicons/mizuicons.css'
</script>

<template>
  <Button icon="pi pi-save" label="Save" color="mizu" variant="solid" />
  <Button icon="pi pi-trash" color="red" aria-label="Delete" />
</template>
```

Icon-only controls must always have an `aria-label`.

## Dates and times

Date and time values are plain strings in the same formats as native HTML inputs: `'YYYY-MM-DD'` for dates and `'HH:mm'` for times. They are never JavaScript `Date` objects, so a selected day cannot shift when converted between time zones.

Store them as `DATE` and `TIME` columns on the server.

## AI-first development

When using MizuUI with an AI coding assistant, give it a short instruction such as:

> Use the existing MizuUI components for common controls. Follow the documented props and native HTML conventions. Do not recreate or restyle a control when an appropriate MizuUI component already exists. Use application-level CSS for layout rather than modifying the library.

This guidance improves consistency, but an instruction file alone cannot guarantee that an AI assistant will follow every rule.

## Local development

The repository contains both the component library and a lightweight documentation application.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite to explore and test components.

Build the distributable library with:

```bash
npm run build
```

- `src/components/` contains reusable Vue components.
- `src/styles/` contains design tokens and shared styling.
- `src/index.js` defines public exports.
- `documentation/` contains live examples and component documentation; it is not part of the published library.

Contributors and AI agents working on the library itself should follow AGENTS.md.

## Philosophy

**As simple as possible, but no simpler.**

MizuUI prioritises everyday usefulness, recognisable APIs, visual consistency, and maintainable code over feature count. It is designed to be shared across applications, including lightweight AI-generated tools and larger developer-maintained systems.

## Status

MizuUI is under active development. APIs, package naming, and publishing details may change before the first public release.

## Repository

[MizuUI / mizu-vue](https://github.com/MizuUI/mizu-vue)