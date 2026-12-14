<script setup>
import { ref } from 'vue'
import { Button } from '../src/index.js'

const colors = [
  'neutral',
  'blue',
  'green',
  'red',
  'amber',
  'cyan',
  'purple',
  'gray',
]

const variants = ['glass', 'solid', 'outlined', 'text']
const sizes = ['sm', 'md', 'lg']

const lastAction = ref('No button clicked yet')

function handleClick(color, variant) {
  lastAction.value = `${color} / ${variant}`
}
</script>

<template>
  <div class="documentation">

    <!-- Header -->
    <header class="docs-header">
      <div class="docs-brand">
        <div class="docs-logo">M</div>

        <div>
          <h1>MizuUI</h1>
          <p>Vue Component Library</p>
        </div>
      </div>

      <span class="docs-version">v0.1.0</span>
    </header>

    <!-- Main layout -->
    <div class="docs-layout">

      <!-- Navigation -->
      <aside class="docs-sidebar">
        <h2>Components</h2>

        <nav aria-label="Component navigation">
          <a href="#button" class="docs-nav-item active">
            Button
          </a>
        </nav>
      </aside>

      <!-- Documentation content -->
      <main class="docs-content">

        <!-- Introduction -->
        <section id="button" class="docs-intro">
          <div class="docs-breadcrumb">
            Components / Button
          </div>

          <h2>Button</h2>

          <p>
            A flexible button component with modern glass styling,
            multiple colours and four appearance variants.
          </p>
        </section>

        <!-- Default -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Default</h3>
            <p>
              The default button uses MizuUI's neutral
              frosted-glass appearance.
            </p>
          </div>

          <div class="docs-preview">
            <Button
              label="Default Button"
              @click="handleClick('neutral', 'glass')"
            />

            <Button
              label="Disabled Button"
              disabled
            />
          </div>
        </section>

        <!-- Shape -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Shape</h3>
            <p>
              Choose between pill-shaped and softly rounded buttons.
            </p>
          </div>

          <div class="docs-preview">
            <Button
              label="Rounded"
              color="blue"
            />

            <Button
              label="Square"
              color="blue"
              :rounded="false"
            />
          </div>
        </section>

        <!-- Colours -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Colours</h3>
            <p>
              MizuUI provides seven optional colours.
              Glass is the default appearance.
            </p>
          </div>

          <div class="docs-preview">
            <Button
              v-for="color in colors"
              :key="color"
              :label="color"
              :color="color"
              @click="handleClick(color, 'glass')"
            />
          </div>
        </section>

        <!-- Variants -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Variants</h3>
            <p>
              Choose between glass, solid, outlined and text appearances.
            </p>
          </div>

          <div class="docs-variants">
            <div
              v-for="variant in variants"
              :key="variant"
              class="docs-variant"
            >
              <h4>{{ variant }}</h4>

              <div class="docs-preview">
                <Button
                  v-for="color in colors"
                  :key="color"
                  :label="color"
                  :color="color"
                  :variant="variant"
                  @click="handleClick(color, variant)"
                />
              </div>
            </div>
          </div>
        </section>

        <!-- Sizes -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Sizes</h3>
            <p>
              Three sizes are available to suit different interfaces.
            </p>
          </div>

          <div class="docs-preview">
            <Button
              v-for="size in sizes"
              :key="size"
              :label="size"
              :size="size"
              color="blue"
              @click="handleClick('blue', size)"
            />
          </div>
        </section>

        <!-- Interaction -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Interaction</h3>
            <p>
              Buttons emit a standard click event.
            </p>
          </div>

          <div class="docs-preview">
            <span class="docs-interaction" aria-live="polite">
              Last clicked: {{ lastAction }}
            </span>
          </div>
        </section>

        <!-- Properties -->
        <section class="docs-section">
          <div class="docs-section-heading">
            <h3>Properties</h3>
            <p>
              Available properties for the Button component.
            </p>
          </div>

          <div class="docs-table-wrapper">
            <table class="docs-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>label</td>
                  <td>String</td>
                  <td>''</td>
                  <td>Button text</td>
                </tr>

                <tr>
                  <td>color</td>
                  <td>String</td>
                  <td>neutral</td>
                  <td>Button colour</td>
                </tr>

                <tr>
                  <td>variant</td>
                  <td>String</td>
                  <td>glass</td>
                  <td>Button appearance</td>
                </tr>

                <tr>
                  <td>size</td>
                  <td>String</td>
                  <td>md</td>
                  <td>Button size</td>
                </tr>

                <tr>
                  <td>rounded</td>
                  <td>Boolean</td>
                  <td>true</td>
                  <td>Uses pill-shaped corners when enabled</td>
                </tr>

                <tr>
                  <td>disabled</td>
                  <td>Boolean</td>
                  <td>false</td>
                  <td>Disables interaction</td>
                </tr>

                <tr>
                  <td>block</td>
                  <td>Boolean</td>
                  <td>false</td>
                  <td>Full-width button</td>
                </tr>

                <tr>
                  <td>type</td>
                  <td>String</td>
                  <td>button</td>
                  <td>Native HTML button type</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  </div>
</template>

<style>
/* ==========================================
   Documentation - Base
   ========================================== */

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #eff6ff;
  color: var(--mizu-text);
  font-family: var(--mizu-font-family);
}

@media (prefers-color-scheme: dark) {
  body {
    background: #111114;
  }
}

.documentation {
  min-height: 100vh;
}

/* ==========================================
   Header
   ========================================== */

.docs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 32px;
  border-bottom: 1px solid var(--mizu-border);
  background: var(--mizu-glass-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.docs-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.docs-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, #20c8ff, #8b4dff);
  color: white;
  font-size: 22px;
  font-weight: 800;
}

.docs-brand h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.docs-brand p {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--mizu-text-muted);
}

.docs-version {
  font-size: 12px;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Layout
   ========================================== */

.docs-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: calc(100vh - 83px);
}

/* ==========================================
   Sidebar
   ========================================== */

.docs-sidebar {
  padding: 32px 20px;
  border-right: 1px solid var(--mizu-border);
}

.docs-sidebar h2 {
  margin: 0 0 16px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--mizu-text-muted);
}

.docs-sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.docs-nav-item {
  display: block;
  padding: 10px 12px;
  border-radius: 8px;
  color: var(--mizu-text);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.docs-nav-item:hover {
  background: var(--mizu-glass-bg-hover);
}

.docs-nav-item.active {
  background: var(--mizu-glass-bg-hover);
  font-weight: 600;
}

/* ==========================================
   Content
   ========================================== */

.docs-content {
  min-width: 0;
  max-width: 1400px;
  width: 100%;
  padding: 40px;
}

.docs-breadcrumb {
  margin-bottom: 12px;
  font-size: 12px;
  color: var(--mizu-text-muted);
}

.docs-intro {
  margin-bottom: 40px;
}

.docs-intro h2 {
  margin: 0 0 12px;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.docs-intro p {
  max-width: 650px;
  margin: 0;
  color: var(--mizu-text-muted);
  line-height: 1.6;
}

/* ==========================================
   Sections
   ========================================== */

.docs-section {
  margin-bottom: 40px;
}

.docs-section-heading {
  margin-bottom: 16px;
}

.docs-section-heading h3 {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 600;
}

.docs-section-heading p {
  margin: 0;
  font-size: 14px;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Component Preview
   ========================================== */

/*
  Coloured backgrounds make the transparency and
  backdrop blur of MizuUI's glass buttons visible.

  The preview itself is not frosted.
*/

.docs-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 32px;

  border: 1px solid var(--mizu-border);
  border-radius: 12px;

  background:
    radial-gradient(
      circle at 20% 30%,
      rgba(32, 200, 255, 0.35),
      transparent 45%
    ),
    radial-gradient(
      circle at 80% 70%,
      rgba(139, 77, 255, 0.35),
      transparent 45%
    ),
    var(--mizu-surface);
}

.docs-variants {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.docs-variant h4 {
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 600;
  text-transform: capitalize;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Interaction
   ========================================== */

.docs-interaction {
  font-size: 14px;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Properties Table
   ========================================== */

.docs-table-wrapper {
  overflow-x: auto;
  border: 1px solid var(--mizu-border);
  border-radius: 12px;
}

.docs-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

.docs-table th,
.docs-table td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--mizu-border);
}

.docs-table th {
  font-weight: 600;
  background: var(--mizu-glass-bg);
}

.docs-table tr:last-child td {
  border-bottom: none;
}

.docs-table td:first-child {
  font-family: monospace;
  font-weight: 600;
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 768px) {
  .docs-layout {
    grid-template-columns: 1fr;
  }

  .docs-sidebar {
    padding: 16px 20px;
    border-right: none;
    border-bottom: 1px solid var(--mizu-border);
  }

  .docs-content {
    padding: 24px 20px;
  }

  .docs-header {
    padding: 16px 20px;
  }

  .docs-preview {
    padding: 20px;
  }
}
</style>