<script setup>
import { computed, ref } from 'vue'
import {
  Button,
  Input,
  Checkbox,
  Select,
  FormField,
  Toast,
  Tag,
  useToast,
} from '@/index.js'

/* ==========================================
   Live Examples
   ========================================== */

const toast = useToast()

const customerName = ref('')
const accepted = ref(false)
const selectedType = ref(null)
const submitted = ref(false)
const formResult = ref('')

const customerTypes = [
  { id: 1, name: 'Individual' },
  { id: 2, name: 'Business' },
  { id: 3, name: 'Government' },
]

const customerError = computed(() =>
  submitted.value && !customerName.value.trim()
    ? 'Required'
    : ''
)

const typeError = computed(() =>
  submitted.value && selectedType.value === null
    ? 'Required'
    : ''
)

const acceptedError = computed(() =>
  submitted.value && !accepted.value
    ? 'Required'
    : ''
)

function saveCustomer() {
  submitted.value = true
  formResult.value = ''

  if (
    customerError.value ||
    typeError.value ||
    acceptedError.value
  ) {
    toast.add({
      severity: 'error',
      summary: 'Validation failed',
      detail: 'Please complete the required fields.',
      life: 4000,
    })

    return
  }

  formResult.value = 'Customer details validated successfully.'

  toast.add({
    severity: 'success',
    summary: 'Customer saved',
    detail: 'Customer details validated successfully.',
    color: 'mizu',
    icon: 'mi mi-save',
    life: 3000,
  })
}

function resetCustomer() {
  customerName.value = ''
  selectedType.value = null
  accepted.value = false
  submitted.value = false
  formResult.value = ''
}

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
  <Input
    v-model="name"
    placeholder="Customer name"
  />

  <Button
    label="Save"
    color="blue"
  />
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

/* ==========================================
   Global Registration Plugin
   ========================================== */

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
  Label,
  FormField,
  Toast,
  Tag,
} from '@mizuui/mizu-vue'

/* ==========================================
   Application Defaults
   ========================================== */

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

/* ==========================================
   Component Wrapper
   ========================================== */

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

/* ==========================================
   MizuVue Plugin
   ========================================== */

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

      /* Components without colour defaults */
      Card,
      Dialog,
      Icon,
      Label,
      FormField,
      Toast,
      Tag,
    }

    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })

    /* Directives */
    app.directive('tooltip', Tooltip)
  },
}`

/* ==========================================
   Global Usage
   ========================================== */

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

  <Tag label="Active" color="green" />

  <Button label="Save" />
</template>`

/* ==========================================
   FormField Example
   ========================================== */

const formFieldCode = `<script setup>
import { computed, ref } from 'vue'

const customerName = ref('')
const submitted = ref(false)

const nameError = computed(() =>
  submitted.value && !customerName.value.trim()
    ? 'Required'
    : ''
)
<\/script>

<template>
  <form
    novalidate
    @submit.prevent="submitted = true"
  >
    <FormField
      label="Customer Name"
      variant="floating"
      :model-value="customerName"
      required
      :error="nameError"
    >
      <template
        #default="{ id, invalid, required, describedby }"
      >
        <Input
          :id="id"
          v-model="customerName"
          :invalid="invalid"
          :required="required"
          :aria-describedby="describedby"
        />
      </template>
    </FormField>

    <Button
      label="Save"
      type="submit"
    />
  </form>
</template>`

/* ==========================================
   Toast Examples
   ========================================== */

const toastSetupCode = `<template>
  <main>
    <!-- Application content -->
    <RouterView />

    <!-- Mount once for the application -->
    <Toast />
  </main>
</template>`

const toastUsageCode = `<script setup>
import { useToast } from '@mizuui/mizu-vue'

const toast = useToast()

function save() {
  // Perform application save logic first.

  toast.add({
    severity: 'success',
    summary: 'Customer saved',
    detail: 'Changes saved successfully.',
    color: 'mizu',
    icon: 'mi mi-save',
    life: 3000,
  })
}
<\/script>

<template>
  <Button
    label="Save"
    @click="save"
  />
</template>`

const toastOptionsCode = `toast.add({
  severity: 'success',
  summary: 'Saved',
  detail: 'Customer updated successfully.',
  color: 'mizu',
  icon: 'mi mi-save',
  life: 3000,
})

// Persistent notification
toast.add({
  severity: 'warn',
  summary: 'Attention required',
  detail: 'Please review the information.',
  life: 0,
})

// Remove all notifications
toast.clear()`

/* ==========================================
   Tag Examples
   ========================================== */

const tagUsageCode = `<script setup>
import { Tag } from '@mizuui/mizu-vue'
<\/script>

<template>
  <!-- Neutral glass by default -->
  <Tag label="Draft" />

  <!-- Coloured statuses -->
  <Tag label="Active" color="green" />
  <Tag label="Pending" color="amber" />
  <Tag label="Overdue" color="red" />

  <!-- Mizu gradient -->
  <Tag label="New" color="mizu" />

  <!-- Slot content -->
  <Tag color="blue">
    Approved
  </Tag>
</template>`

/* ==========================================
   Overrides
   ========================================== */

const overrideCode = `<template>
  <!-- Uses application defaults -->
  <Button label="Save" />

  <!-- Overrides application defaults -->
  <Button
    label="Delete"
    color="red"
    variant="solid"
    :ripple="false"
  />

  <!-- Restores neutral glass -->
  <Input
    color="glass"
    placeholder="Customer name"
  />

  <!-- Tag remains neutral by default -->
  <Tag label="Draft" />

  <!-- Explicit Tag colour -->
  <Tag label="Active" color="green" />
</template>`

/* ==========================================
   Tooltip
   ========================================== */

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
  <!-- Toast Host for Documentation -->
  <Toast />

  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Getting Started / Installation
    </div>

    <h2>Installation & Configuration</h2>

    <p>
      MizuUI is designed for Vue 3 applications, from small
      projects to reusable application templates.
      Import individual components or register them globally
      with application-specific defaults.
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
        This keeps dependencies explicit and allows modern
        build tools to optimise unused components.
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
        Once registered, components such as Button, Input,
        Select, FormField, Toast and Tag can be used directly
        without importing them into every page.
      </p>
    </div>

    <div class="docs-install-note">
      <strong>Recommended for application templates:</strong>
      Keep component registration in a dedicated Vue plugin
      rather than placing all imports in main.js.
    </div>
  </section>

  <!-- Plugin -->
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
        Label, FormField, Toast and Tag are registered without
        colour defaults. Tag therefore retains its neutral
        glass appearance unless a colour is explicitly supplied.
      </p>

      <p>
        The plugin uses Vue's native component registration
        and rendering APIs without additional dependencies.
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
        This keeps application startup separate from
        component configuration.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ mainCode }}</code></pre>

    <div class="docs-install-note">
      The router and application stylesheet shown above
      are examples from an application template.
      Adjust those imports to match your project.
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

  <!-- FormField -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>FormField and Validation</h3>

      <p>
        FormField provides consistent labels, floating labels,
        help text and validation messages around MizuUI controls.
      </p>

      <p>
        Validation rules belong to the application.
        FormField displays the error message, while the control
        uses its invalid property for visual feedback.
      </p>

      <p>
        FormField supports standard, inline and floating labels.
        The floating label uses a neutral glass appearance.
      </p>

      <p>
        When globally registered, FormField and Input can
        be used without importing them into individual pages.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ formFieldCode }}</code></pre>

    <div class="docs-install-note">
      <strong>Important:</strong>
      The form uses novalidate so application-controlled validation
      can display MizuUI's red border and error message rather
      than the browser's native validation popup.
      Native required behaviour remains available when needed.
    </div>
  </section>

  <!-- Toast -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Toast Notifications</h3>

      <p>
        Toast provides lightweight notifications using
        MizuUI's neutral frosted-glass appearance.
      </p>

      <p>
        Notifications support success, info, warning and error
        severities, optional MizuUI colours and icons,
        automatic dismissal and manual closing.
      </p>

      <p>
        The Toast component acts as a notification host.
        Mount it once in your application's root component.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ toastSetupCode }}</code></pre>

    <div class="docs-install-note">
      <strong>Important:</strong>
      Registering Toast globally makes the component available,
      but does not automatically mount it.
      Include one Toast component in your application shell.
    </div>
  </section>

  <!-- Toast Usage -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Displaying Notifications</h3>

      <p>
        Import useToast wherever application actions need
        to display notifications.
      </p>

      <p>
        The composable exposes add(), remove() and clear().
        It does not require a separate Vue plugin.
      </p>

      <p>
        Custom colours affect the notification accent and icon,
        while the main surface remains neutral glass.
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ toastUsageCode }}</code></pre>

    <div class="docs-section-heading">
      <p>
        Additional notification options:
      </p>
    </div>

    <pre class="docs-install-code"><code>{{ toastOptionsCode }}</code></pre>

    <div class="docs-install-note">
      Toast notifications disappear after 3,000 milliseconds
      by default. Set life to 0 for persistent notifications.
    </div>
  </section>

  <!-- Tag -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Tag and Status Indicators</h3>

      <p>
        Tag is a lightweight, display-only component for
        communicating statuses, categories and short labels.
      </p>

      <p>
        Tags use neutral frosted glass by default.
        Optional colours provide subtle tinted backgrounds
        with stronger, matching text.
      </p>

      <p>
        Tag does not require a composable, notification host
        or additional configuration.
      </p>
    </div>

    <div class="docs-preview">
      <div class="docs-install-tags">
        <Tag label="Draft" />
        <Tag label="Active" color="green" />
        <Tag label="Pending" color="amber" />
        <Tag label="Overdue" color="red" />
        <Tag label="Approved" color="blue" />
        <Tag label="New" color="mizu" />
      </div>
    </div>

    <pre class="docs-install-code"><code>{{ tagUsageCode }}</code></pre>

    <div class="docs-install-note">
      <strong>Application defaults:</strong>
      The example global registration plugin deliberately
      excludes Tag from colour defaults. This preserves
      its neutral glass appearance unless the application
      explicitly selects a colour.
    </div>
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
        appearance while supporting special actions,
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
        The following example demonstrates MizuUI components
        working together in a typical application form.
      </p>

      <p>
        These examples use the documentation application's
        standard MizuUI imports rather than the optional
        application-default plugin shown above.
      </p>

      <p>
        Click Save without completing the form to see
        MizuUI's validation styling and an error Toast.
        Complete the form to display a success Toast.
      </p>
    </div>

    <div class="docs-preview">
      <form
        class="docs-install-example"
        novalidate
        @submit.prevent="saveCustomer"
      >
        <!-- Customer Name -->
        <FormField
          label="Customer Name"
          variant="floating"
          :model-value="customerName"
          required
          :error="customerError"
        >
          <template
            #default="{ id, invalid, required, describedby }"
          >
            <Input
              :id="id"
              v-model="customerName"
              :invalid="invalid"
              :required="required"
              :aria-describedby="describedby"
            />
          </template>
        </FormField>

        <!-- Customer Type -->
        <FormField
          label="Customer Type"
          variant="floating"
          :model-value="selectedType"
          required
          :error="typeError"
        >
          <template
            #default="{ id, invalid, required, describedby }"
          >
            <Select
              :id="id"
              v-model="selectedType"
              :options="customerTypes"
              option-label="name"
              option-value="id"
              placeholder="Select customer type"
              :invalid="invalid"
              :required="required"
              :aria-describedby="describedby"
            />
          </template>
        </FormField>

        <!-- Terms -->
        <FormField :error="acceptedError">
          <template
            #default="{ id, invalid, describedby }"
          >
            <Checkbox
              :id="id"
              v-model="accepted"
              label="Accept terms"
              :invalid="invalid"
              :aria-describedby="describedby"
              required
            />
          </template>
        </FormField>

        <!-- Actions -->
        <div class="docs-install-actions">
          <Button
            label="Save"
            icon="mi mi-save"
            color="mizu"
            variant="solid"
            type="submit"
          />

          <Button
            label="Reset"
            type="button"
            @click="resetCustomer"
          />
        </div>

        <span
          v-if="formResult"
          class="docs-install-success"
          role="status"
        >
          {{ formResult }}
        </span>
      </form>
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

    <div class="docs-install-note">
      Before updating an application, verify that the published
      package exports the components you intend to use.
      Source changes are not available to consuming applications
      until they have been built and published.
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
            <td>FormField</td>
            <td>
              Use FormField for consistent labels,
              help text and validation messages.
            </td>
          </tr>

          <tr>
            <td>Form validation</td>
            <td>
              Keep validation rules in application code.
              Use the invalid property for visual feedback
              and FormField for error messages.
            </td>
          </tr>

          <tr>
            <td>Toast notifications</td>
            <td>
              Mount Toast once in the application shell.
              Use useToast to display notifications
              after application actions.
            </td>
          </tr>

          <tr>
            <td>Tag indicators</td>
            <td>
              Use Tag for display-only statuses and categories.
              Keep neutral glass as the default and apply
              colours explicitly where they convey meaning.
            </td>
          </tr>

          <tr>
            <td>Accessibility</td>
            <td>
              Connect controls to their labels and error messages
              using the provided slot properties and ARIA attributes.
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

  font-family:
    ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;

  font-size: 0.8rem;
  line-height: 1.65;

  white-space: pre;
  tab-size: 2;
}

.docs-install-code code {
  font: inherit;
}

/* ==========================================
   Notes
   ========================================== */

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

/* ==========================================
   Live Examples
   ========================================== */

.docs-install-example {
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 360px;
}

.docs-install-example label {
  font-size: 13px;
  font-weight: 600;
  color: var(--mizu-text);
}

/* ==========================================
   Tag Examples
   ========================================== */

.docs-install-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;

  width: 100%;
}

/* ==========================================
   Actions
   ========================================== */

.docs-install-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  margin-top: 8px;
}

/* ==========================================
   Success
   ========================================== */

.docs-install-success {
  font-size: 12px;
  font-weight: 500;
  color: var(--mizu-green);
}
</style>