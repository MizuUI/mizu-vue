<script setup>
import { shallowRef } from 'vue'
import { version } from '../package.json'
import InstallationDocs from './pages/getting-started/Installation.vue'
import ToastDocs from './pages/components/Toast.vue'
import ButtonDocs from './pages/components/Button.vue'
import CardDocs from './pages/components/Card.vue'
import DialogDocs from './pages/components/Dialog.vue'
import InputDocs from './pages/components/Input.vue'
import TextareaDocs from './pages/components/Textarea.vue'
import CheckboxDocs from './pages/components/Checkbox.vue'
import RadioDocs from './pages/components/Radio.vue'
import SelectDocs from './pages/components/Select.vue'
import DatePickerDocs from './pages/components/DatePicker.vue'
import TimePickerDocs from './pages/components/TimePicker.vue'
import ToggleButtonDocs from './pages/components/ToggleButton.vue'
import ToggleSwitchDocs from './pages/components/ToggleSwitch.vue'
import DividerDocs from './pages/components/Divider.vue'
import IconDocs from './pages/components/Icon.vue'
import SplitButtonDocs from './pages/components/SplitButton.vue'
import TooltipDocs from './pages/components/Tooltip.vue'
import FormFieldDocs from './pages/components/FormField.vue'
import TagDocs from './pages/components/Tag.vue'

// Base path: '/' in dev, '/mizu-vue/' on GitHub Pages
const baseUrl = import.meta.env.BASE_URL

// Available documentation pages
const navigation = [
  { label: 'Installation', component: InstallationDocs },
  { label: 'Toast', component: ToastDocs },
  { label: 'Button', component: ButtonDocs },
  { label: 'Card', component: CardDocs },
  { label: 'Dialog', component: DialogDocs },
  { label: 'Input', component: InputDocs },
  { label: 'Textarea', component: TextareaDocs },
  { label: 'Checkbox', component: CheckboxDocs },
  { label: 'Radio', component: RadioDocs },
  { label: 'Select', component: SelectDocs },
  { label: 'DatePicker', component: DatePickerDocs },
  { label: 'TimePicker', component: TimePickerDocs },
  { label: 'ToggleButton', component: ToggleButtonDocs },
  { label: 'ToggleSwitch', component: ToggleSwitchDocs },
  { label: 'Divider', component: DividerDocs },
  { label: 'Icon', component: IconDocs },
  { label: 'SplitButton', component: SplitButtonDocs },
  { label: 'ToolTip', component: TooltipDocs },
  { label: 'FormField', component: FormFieldDocs },
  { label: 'Tag', component: TagDocs },
]

// Currently selected documentation page
const selectedPage = shallowRef(ButtonDocs)

function selectPage(component) {
  selectedPage.value = component
}
</script>

<template>
  <div class="documentation">

    <!-- Header -->
    <header class="docs-header">
      <div class="docs-brand">
        <div class="docs-logo">
          <img
            :src="`${baseUrl}logo-light.png`"
            alt="MizuUI"
            class="docs-logo-light"
          />

          <img
            :src="`${baseUrl}logo-dark.png`"
            alt="MizuUI"
            class="docs-logo-dark"
          />
        </div>

        <div>
          <h1>MizuUI</h1>
          <p>Vue Component Library</p>
        </div>
      </div>

      <span class="docs-version">v{{ version }}</span>
    </header>

    <!-- Main layout -->
    <div class="docs-layout">

      <!-- Navigation -->
      <aside class="docs-sidebar">
        <h2>Components</h2>

        <nav aria-label="Component navigation">
          <button
            v-for="item in navigation"
            :key="item.label"
            type="button"
            class="docs-nav-item"
            :class="{ active: selectedPage === item.component }"
            :aria-current="selectedPage === item.component ? 'page' : undefined"
            @click="selectPage(item.component)"
          >
            {{ item.label }}
          </button>
        </nav>
      </aside>

      <!-- Documentation content -->
      <main class="docs-content">
        <component :is="selectedPage" />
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
  flex-shrink: 0;
}

.docs-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.docs-logo-light {
  display: block;
}

.docs-logo-dark {
  display: none;
}

@media (prefers-color-scheme: dark) {
  .docs-logo-light {
    display: none;
  }

  .docs-logo-dark {
    display: block;
  }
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
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--mizu-text);
  text-align: left;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.docs-nav-item:hover {
  background: var(--mizu-glass-bg-hover);
}

.docs-nav-item.active {
  background: var(--mizu-glass-bg-hover);
  font-weight: 600;
}

.docs-nav-item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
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
   Documentation Sections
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

/* ==========================================
   Variants
   ========================================== */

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