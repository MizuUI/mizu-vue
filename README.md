# MizuUI

**Beautiful, lightweight Vue components. Built for developers. Designed for AI.**

MizuUI is an AI-first component library for Vue 3. It provides familiar, reusable interface components with consistent styling, accessible native behaviour, and a distinctive frosted-glass design.

The goal is simple: **make it easy for AI coding assistants to build polished applications without reinventing the interface every time.**

## Why MizuUI?

AI can generate a button, input, or dialog in seconds. But without shared conventions, every generated page can look and behave differently.

MizuUI provides a small set of predictable building blocks:

- **Familiar names:** `Button`, `Input`, `Textarea`, and `Dialog`.
- **Simple APIs:** straightforward props and standard Vue `v-model` patterns.
- **Consistent design:** shared colours, light/dark tokens, and signature glass styling.
- **Native foundations:** built on HTML elements and Vue 3, not a heavyweight UI framework.
- **AI-friendly usage:** easy to discover, import, and reuse in generated code.

MizuUI is deliberately focused on common, everyday application controls. It is **not** intended to recreate every component or feature of a large UI framework.

## Installation

> **Package publication is planned.** The following command will work once the package is published under this name.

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

| Component | Purpose |
| --- | --- |
| `Button` | Actions with glass, solid, outlined, and text appearances |
| `Input` | Native text and number inputs with `v-model` |
| `Textarea` | Multiline input, non-resizable by default |
| `Dialog` | Modal content with configurable dismissal behaviour |

The library grows when real application needs justify new components.

## The MizuUI look

MizuUI's signature is **frosted glass**: translucent surfaces, subtle highlights, illuminated edges, and soft depth. Components follow the operating system's light or dark preference.

Buttons also support:

- Named colours, including the Mizu brand gradient
- `glass` (default), `solid`, `outlined`, and `text` variants
- `sm`, `md`, and `lg` sizes
- Optional `ripple`, `sheen`, and `lift` effects

```vue
<template>
  <Button label="Default glass" />
  <Button label="Save" color="blue" variant="solid" />
  <Button label="Delete" color="red" variant="outlined" />
  <Button label="Mizu" color="mizu" variant="solid" sheen lift />
</template>
```

Motion effects are optional and respect reduced-motion preferences.

## AI-first development

When using MizuUI with an AI coding assistant, give it a short instruction such as:

> Use the existing MizuUI components for common controls. Import components explicitly from `@mizuui/mizuvue`. Follow the documented props and native HTML conventions. Do not recreate or restyle a control when an appropriate MizuUI component already exists. Use application-level CSS for layout rather than modifying the library.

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

## Philosophy

**As simple as possible, but no simpler.**

MizuUI prioritises everyday usefulness, recognisable APIs, visual consistency, and maintainable code over feature count. It is designed to be shared across applications, including lightweight AI-generated tools and larger developer-maintained systems.

## Status

MizuUI is under active development. APIs, package naming, and publishing details may change before the first public release.

## Repository

[MizuUI / mizu-vue](https://github.com/MizuUI/mizu-vue)
