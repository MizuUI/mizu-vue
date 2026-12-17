<script setup>
import { ref } from 'vue'
import { Button, Input, Checkbox, Select } from '@/index.js'

/* ==========================================
   Live Examples
   ========================================== */

const customerName = ref('')
const accepted = ref(false)
const selectedType = ref(null)

const customerTypes = [
  { id: 1, name: 'Individual' },
  { id: 2, name: 'Business' },
  { id: 3, name: 'Government' },
]

/* ==========================================
   Installation Examples
   ========================================== */

const installCode = 'npm install @mizuui/mizu-vue'

const standardCode = `<script setup>
import { ref } from 'vue'
import { Button, Input } from '@mizuui/mizu-vue'

const name = ref('')
<\/script>

<template>
  <Input v-model="name" placeholder="Customer name" />
  <Button label="Save" color="blue" />
</template>`

const mainCode = `import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import MizuVue from './plugins/mizuvue'

import './assets/karu.css'
import '@mizuui/mizu-vue/styles.css'

const app = createApp(App)

app.use(router)
app.use(MizuVue)

app.mount('#app')`

const pluginCode = `import { defineComponent, h } from 'vue'

import {
  Button,
  Card,
  Dialog,
  Input,
  Textarea,
  Checkbox,
  Radio,
  Select,
  DatePicker,
  TimePicker,
  ToggleButton,
  ToggleSwitch,
  Divider,
  Icon,
  Tooltip,
  SplitButton,
} from '@mizuui/mizu-vue'

// Application-specific defaults
const defaults = {
  color: 'blue',

  button: {
    variant: 'glass',
    ripple: true,
    sheen: false,
    lift: false,
    rounded: true,
  },
}

// Apply defaults without modifying MizuVue
function withDefaults(Component, componentDefaults = {}) {
  return defineComponent({
    name: 'ConfiguredMizuComponent',
    inheritAttrs: false,

    setup(_, { attrs, slots }) {
      return () =>
        h(
          Component,
          {
            ...componentDefaults,
            ...attrs,
          },
          slots
        )
    },
  })
}

export default {
  install(app) {
    const components = {
      Button: withDefaults(Button, {
        color: defaults.color,
        ...defaults.button,
      }),

      Input: withDefaults(Input, {
        color: defaults.color,
      }),

      Textarea: withDefaults(Textarea, {
        color: defaults.color,
      }),

      Checkbox: withDefaults(Checkbox, {
        color: defaults.color,
      }),

      Radio: withDefaults(Radio, {
        color: defaults.color,
      }),

      Select: withDefaults(Select, {
        color: defaults.color,
      }),

      DatePicker: withDefaults(DatePicker, {
        color: defaults.color,
      }),

      TimePicker: withDefaults(TimePicker, {
        color: defaults.color,
      }),

      ToggleButton: withDefaults(ToggleButton, {
        color: defaults.color,
      }),

      ToggleSwitch: withDefaults(ToggleSwitch, {
        color: defaults.color,
      }),

      Divider: withDefaults(Divider, {
        color: defaults.color,
      }),

      SplitButton: withDefaults(SplitButton, {
        color: defaults.color,
        variant: defaults.button.variant,
        rounded: defaults.button.rounded,
      }),

      Card,
      Dialog,
      Icon,
    }

    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })

    // Directives are registered separately
    app.directive('tooltip', Tooltip)
  },
}`

const usageCode = `<script setup>
import { ref } from 'vue'

const customerName = ref('')
const accepted = ref(false)
<\/script>

<template>
  <Input
    v-model="customerName"
    placeholder="Customer name"
  />

  <Checkbox
    v-model="accepted"
    label="Accept terms"
  />

  <Button label="Save" />
</template>`

const overrideCode = `<template>
  <!-- Uses application defaults -->
  <Button label="Save" />

  <!-- Overrides the application defaults -->
  <Button
    label="Delete"
    color="red"
    variant="solid"
    :ripple="false"
  />

  <!-- Restores neutral glass -->
  <Input color="glass" placeholder="Customer name" />
</template>`

const tooltipCode = `<template>
  <Button
    icon="mi mi-save"
    aria-label="Save"
    v-tooltip="'Save changes'"
  />
</template>`

const updateCode = 'npm install @mizuui/mizu-vue@latest'
</script>

<template>
  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Getting Started / Installation
    </div>

    <h2>Installation & Configuration</h2>

    <p>
      MizuUI is designed to work with Vue 3 applications,
      from small projects to reusable application templates.
      Install individual components or register the library
      globally with application-specific defaults.
    </p>
  </section>

  <!-- Installation -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Installation</h3>

      <p>
        Install MizuUI from npm using the public
        @mizuui/mizu-vue package.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ installCode }}</code></pre>

    <div class="docs-install-note">
      MizuUI requires Vue 3. Import its stylesheet once
      in your application's entry point.
    </div>

    <pre class="docs-install-code"><code>import '@mizuui/mizu-vue/styles.css'</code></pre>
  </section>

  <!-- Standard Usage -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Standard Usage</h3>

      <p>
        For smaller applications, import only the components
        needed by each page.
      </p>

      <p>
        This approach keeps dependencies explicit and allows
        modern build tools to optimise unused components.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ standardCode }}</code></pre>
  </section>

  <!-- Global Registration -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Global Component Registration</h3>

      <p>
        For application templates and AI-generated interfaces,
        globally registering components can simplify development.
      </p>

      <p>
        Once registered, components such as Button, Input and Select
        can be used directly without importing them into every page.
      </p>
    </div>

    <div class="docs-install-note">
      <strong>Recommended for application templates:</strong>
      Keep component registration in a dedicated Vue plugin
      rather than placing all imports in main.js.
    </div>
  </section>

  <!-- Plugin File -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Create the MizuUI Plugin</h3>

      <p>
        Create a new file in your application:
      </p>
    </div>

    <pre class="docs-install-code"><code>src/plugins/mizuvue.js</code></pre>

    <div class="docs-section-heading">
      <p>
        The following example registers the available components
        globally and applies optional application defaults.
      </p>

      <p>
        It uses Vue's native component registration and rendering
        APIs, without additional dependencies.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ pluginCode }}</code></pre>
  </section>

  <!-- Main.js -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Register the Plugin</h3>

      <p>
        Import the plugin into your application's main.js
        and register it using app.use().
      </p>

      <p>
        This keeps the application entry point clean and
        separates component configuration from application startup.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ mainCode }}</code></pre>

    <div class="docs-install-note">
      The router and application stylesheet shown above are
      examples from an application template. Adjust those imports
      to match your own project.
    </div>
  </section>

  <!-- Global Usage -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Using Globally Registered Components</h3>

      <p>
        Once the plugin is installed, components are available
        throughout the application.
      </p>

      <p>
        Individual pages only need to import their own
        application logic and reactive state.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ usageCode }}</code></pre>
  </section>

  <!-- Defaults -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Application Defaults</h3>

      <p>
        MizuUI uses neutral frosted glass by default.
        Applications can choose their own appearance by
        applying default properties during global registration.
      </p>

      <p>
        For example, an application might use blue glass
        controls and enable ripple effects on Buttons.
      </p>
    </div>

    <pre class="docs-install-code"><code>const defaults = {
  color: 'blue',

  button: {
    variant: 'glass',
    ripple: true,
    sheen: false,
    lift: false,
    rounded: true,
  },
}</code></pre>

    <div class="docs-install-note">
      <strong>Important:</strong>
      Application defaults are implemented by the consuming
      application's Vue plugin. They are not built-in
      configuration properties of MizuUI itself.
    </div>
  </section>

  <!-- Overrides -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Overriding Defaults</h3>

      <p>
        Explicit component properties always take precedence
        over application defaults.
      </p>

      <p>
        This allows an application to maintain a consistent
        appearance while still supporting special actions,
        warnings and individual styling requirements.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ overrideCode }}</code></pre>
  </section>

  <!-- Live Examples -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Live Examples</h3>

      <p>
        The following examples demonstrate the same components
        used in a typical application form.
      </p>

      <p>
        These examples use the documentation application's
        standard MizuUI imports rather than the optional
        application-default plugin shown above.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-install-example">
        <label for="install-customer">Customer Name</label>

        <Input
          id="install-customer"
          v-model="customerName"
          placeholder="Enter customer name"
        />

        <label for="install-type">Customer Type</label>

        <Select
          id="install-type"
          v-model="selectedType"
          :options="customerTypes"
          option-label="name"
          option-value="id"
          placeholder="Select customer type"
        />

        <Checkbox
          v-model="accepted"
          label="Accept terms"
        />

        <div class="docs-install-actions">
          <Button
            label="Save"
            icon="mi mi-save"
            color="mizu"
            variant="solid"
          />

          <Button
            label="Cancel"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- Directives -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Registering Directives</h3>

      <p>
        Some MizuUI features, such as Tooltip, are Vue directives
        rather than components.
      </p>

      <p>
        Directives must be registered using app.directive()
        instead of app.component().
      </p>
    </div>

    <pre class="docs-install-code"><code>app.directive('tooltip', Tooltip)</code></pre>

    <div class="docs-section-heading">
      <p>
        Once registered, Tooltip can be used on components
        and native HTML elements.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ tooltipCode }}</code></pre>
  </section>

  <!-- Updating -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Updating MizuUI</h3>

      <p>
        Install the latest published version to receive new
        components, improvements and fixes.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ updateCode }}</code></pre>

    <div class="docs-install-note">
      When new components are published, remember to add them
      to your application's global registration plugin
      if you want them available without individual imports.
    </div>
  </section>

  <!-- Recommendations -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Recommended Practices</h3>

      <p>
        MizuUI is designed to make application development
        predictable and consistent.
      </p>
    </div>

    <div class="docs-table-wrapper">
      <table class="docs-table">
        <thead>
          <tr>
            <th>Practice</th>
            <th>Recommendation</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Component imports</td>
            <td>
              Use explicit imports for smaller applications
              or global registration for application templates.
            </td>
          </tr>

          <tr>
            <td>Default appearance</td>
            <td>
              Use neutral glass unless the application
              deliberately establishes another default.
            </td>
          </tr>

          <tr>
            <td>Application defaults</td>
            <td>
              Keep configuration in the consuming application's
              plugin rather than modifying MizuUI.
            </td>
          </tr>

          <tr>
            <td>Explicit overrides</td>
            <td>
              Allow individual components to override
              application defaults.
            </td>
          </tr>

          <tr>
            <td>AI-generated pages</td>
            <td>
              Prefer existing MizuUI components rather than
              recreating standard controls.
            </td>
          </tr>

          <tr>
            <td>Application layout</td>
            <td>
              Use application-level CSS for page layout
              rather than changing component internals.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================
   Installation Documentation
   ========================================== */

.docs-install-code {
  width: 100%;
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);

  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 0.8rem;
  line-height: 1.65;

  white-space: pre;
  tab-size: 2;
}

.docs-install-code code {
  font: inherit;
}

.docs-install-note {
  width: 100%;
  margin: 0.75rem 0;
  padding: 0.85rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text-muted);

  font-size: 0.875rem;
  line-height: 1.6;
}

.docs-install-note strong {
  color: var(--mizu-text);
}

.docs-install-example {
  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  max-width: 360px;
}

.docs-install-example label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-install-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  margin-top: 8px;
}
</style>