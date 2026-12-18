<script setup>
import { computed, defineComponent, h, ref } from 'vue'
import {
  Accordion,
  AccordionPanel,
  Button,
  Checkbox,
  FormField,
  Input,
  Select,
  Tag,
  Toast,
  useToast,
} from '@/index.js'

/* ==========================================
   MizuUI - Installation Documentation
   ========================================== */

const toast = useToast()

/* ==========================================
   Copyable Code Block (docs only)
   ========================================== */

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)

    toast.add({
      severity: 'success',
      summary: 'Copied',
      detail: 'Code copied to the clipboard.',
      life: 1500,
    })
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Copy failed',
      detail: 'Select the code and copy it manually.',
      life: 3000,
    })
  }
}

const CodeBlock = defineComponent({
  name: 'DocsCodeBlock',

  props: {
    title: {
      type: String,
      default: '',
    },

    code: {
      type: String,
      required: true,
    },
  },

  setup(props) {
    return () =>
      h('div', { class: 'docs-code' }, [
        h('div', { class: 'docs-code__bar' }, [
          h('span', { class: 'docs-code__title' }, props.title),

          h(Button, {
            label: 'Copy',
            size: 'sm',
            variant: 'text',
            onClick: () => copy(props.code),
          }),
        ]),

        h('pre', { class: 'docs-code__pre' }, [
          h('code', props.code),
        ]),
      ])
  },
})

/* ==========================================
   Live Example
   ========================================== */

const openSection = ref('customer')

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
   Code Examples
   ========================================== */

const code = {
  install: 'npm install @mizuui/mizu-vue',

  styles: "import '@mizuui/mizu-vue/styles.css'",

  standard: `<script setup>
import { ref } from 'vue'
import { Button, Input } from '@mizuui/mizu-vue'

const name = ref('')
<\/script>

<template>
  <Input v-model="name" placeholder="Customer name" />
  <Button label="Save" color="blue" />
</template>`,

  plugin: `import { defineComponent, h } from 'vue'

import {
  Accordion,
  AccordionPanel,
  Button,
  Card,
  Checkbox,
  DatePicker,
  Dialog,
  Divider,
  FormField,
  Icon,
  Input,
  Label,
  Menu,
  Radio,
  Select,
  SplitButton,
  Tag,
  Textarea,
  TimePicker,
  Toast,
  ToggleButton,
  ToggleSwitch,
  Tooltip,
} from '@mizuui/mizu-vue'

/* Application defaults */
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

/* Applies defaults; explicit props still win */
function withAppDefaults(Component, componentDefaults = {}) {
  return defineComponent({
    name: 'ConfiguredMizuComponent',
    inheritAttrs: false,

    setup(_, { attrs, slots }) {
      return () =>
        h(Component, { ...componentDefaults, ...attrs }, slots)
    },
  })
}

export default {
  install(app) {
    const color = { color: defaults.color }

    const components = {
      Button: withAppDefaults(Button, {
        ...color,
        ...defaults.button,
      }),

      SplitButton: withAppDefaults(SplitButton, {
        ...color,
        variant: defaults.button.variant,
        rounded: defaults.button.rounded,
      }),

      Input: withAppDefaults(Input, color),
      Textarea: withAppDefaults(Textarea, color),
      Checkbox: withAppDefaults(Checkbox, color),
      Radio: withAppDefaults(Radio, color),
      Select: withAppDefaults(Select, color),
      DatePicker: withAppDefaults(DatePicker, color),
      TimePicker: withAppDefaults(TimePicker, color),
      ToggleButton: withAppDefaults(ToggleButton, color),
      ToggleSwitch: withAppDefaults(ToggleSwitch, color),
      Divider: withAppDefaults(Divider, color),
      Accordion: withAppDefaults(Accordion, color),

      /* No defaults: panels inherit from their Accordion */
      AccordionPanel,

      /* No colour defaults */
      Card,
      Dialog,
      FormField,
      Icon,
      Label,
      Menu,
      Tag,
      Toast,
    }

    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })

    app.directive('tooltip', Tooltip)
  },
}`,

  main: `import { createApp } from 'vue'
import App from './App.vue'
import MizuVue from './plugins/mizuvue'

import '@mizuui/mizu-vue/styles.css'

const app = createApp(App)

app.use(MizuVue)
app.mount('#app')`,

  usage: `<script setup>
import { ref } from 'vue'

const customerName = ref('')
<\/script>

<template>
  <!-- No component imports needed -->
  <Input v-model="customerName" placeholder="Customer name" />
  <Tag label="Active" color="green" />
  <Button label="Save" />
</template>`,

  defaults: `const defaults = {
  color: 'blue',

  button: {
    variant: 'glass',
    ripple: true,
  },
}`,

  overrides: `<template>
  <!-- Uses the application defaults -->
  <Button label="Save" />

  <!-- Explicit props always win -->
  <Button label="Delete" color="red" variant="solid" />

  <!-- Back to neutral glass -->
  <Input color="glass" placeholder="Customer name" />
</template>`,

  toastHost: `<!-- App.vue: mount once -->
<template>
  <RouterView />
  <Toast />
</template>`,

  toastUsage: `<script setup>
import { useToast } from '@mizuui/mizu-vue'

const toast = useToast()

function save() {
  toast.add({
    severity: 'success',
    summary: 'Customer saved',
    detail: 'Changes saved successfully.',
  })
}
<\/script>`,

  accordion: `<script setup>
import { ref } from 'vue'

const openPanel = ref('details')
<\/script>

<template>
  <Accordion v-model="openPanel">
    <AccordionPanel
      value="details"
      title="Customer details"
      icon="mi mi-user"
    >
      Name, account number and contact preferences.
    </AccordionPanel>

    <AccordionPanel value="orders" title="Orders">
      Recent orders for this customer.
    </AccordionPanel>
  </Accordion>
</template>`,

  formField: `<FormField
  label="Customer Name"
  variant="floating"
  :model-value="customerName"
  required
  :error="nameError"
>
  <template #default="{ id, invalid, required, describedby }">
    <Input
      :id="id"
      v-model="customerName"
      :invalid="invalid"
      :required="required"
      :aria-describedby="describedby"
    />
  </template>
</FormField>`,

  tag: `<Tag label="Draft" />
<Tag label="Active" color="green" />
<Tag label="Overdue" color="red" />
<Tag label="New" color="mizu" />`,

  tooltip: `<Button
  icon="mi mi-save"
  aria-label="Save"
  v-tooltip="'Save changes'"
/>`,

  update: 'npm install @mizuui/mizu-vue@latest',
}
</script>

<template>
  <!-- Toast host for this page -->
  <Toast />

  <!-- ==========================================
       Introduction
       ========================================== -->

  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Getting Started / Installation
    </div>

    <h2>Installation</h2>

    <p>
      Get MizuUI running in a Vue 3 application in three
      steps, then choose how your application uses it.
    </p>
  </section>

  <!-- ==========================================
       Quick Start
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Quick Start</h3>
    </div>

    <div class="docs-install-steps">
      <div class="docs-install-step">
        <span class="docs-install-step__number">1</span>

        <div class="docs-install-step__body">
          <h4>Install the package</h4>

          <CodeBlock
            title="Terminal"
            :code="code.install"
          />
        </div>
      </div>

      <div class="docs-install-step">
        <span class="docs-install-step__number">2</span>

        <div class="docs-install-step__body">
          <h4>Import the stylesheet once</h4>

          <p>Add this to your application's entry point.</p>

          <CodeBlock
            title="src/main.js"
            :code="code.styles"
          />
        </div>
      </div>

      <div class="docs-install-step">
        <span class="docs-install-step__number">3</span>

        <div class="docs-install-step__body">
          <h4>Use a component</h4>

          <CodeBlock
            title="Any page"
            :code="code.standard"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================
       Choose an Approach
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Choose an Approach</h3>
    </div>

    <div class="docs-install-cards">
      <div class="docs-install-card">
        <h4>Explicit imports</h4>

        <p>
          Import components on each page. Best for smaller
          applications, and keeps dependencies obvious.
        </p>

        <Tag label="Simple" color="green" />
      </div>

      <div class="docs-install-card">
        <h4>Global registration</h4>

        <p>
          Register everything once with your own defaults.
          Best for application templates and AI-generated pages.
        </p>

        <Tag label="Recommended for Karu" color="mizu" />
      </div>
    </div>
  </section>

  <!-- ==========================================
       Global Registration
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Global Registration</h3>

      <p>
        Keep registration in a small plugin rather than in
        main.js. It uses Vue's own APIs and needs no extra
        dependencies.
      </p>
    </div>

    <div class="docs-install-steps">
      <div class="docs-install-step">
        <span class="docs-install-step__number">1</span>

        <div class="docs-install-step__body">
          <h4>Create the plugin</h4>

          <CodeBlock
            title="src/plugins/mizuvue.js"
            :code="code.plugin"
          />

          <div class="docs-install-note">
            <strong>AccordionPanel has no defaults.</strong>
            Panels inherit colour and variant from their
            Accordion, so a panel default would override it.
          </div>
        </div>
      </div>

      <div class="docs-install-step">
        <span class="docs-install-step__number">2</span>

        <div class="docs-install-step__body">
          <h4>Register it</h4>

          <CodeBlock
            title="src/main.js"
            :code="code.main"
          />
        </div>
      </div>

      <div class="docs-install-step">
        <span class="docs-install-step__number">3</span>

        <div class="docs-install-step__body">
          <h4>Use components anywhere</h4>

          <CodeBlock
            title="Any page"
            :code="code.usage"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- ==========================================
       Defaults and Overrides
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Defaults and Overrides</h3>

      <p>
        MizuUI is neutral glass by default. Your plugin can
        set an application colour and Button behaviour, and
        explicit props on a component always take precedence.
      </p>
    </div>

    <div class="docs-install-stack">
      <CodeBlock
        title="Application defaults"
        :code="code.defaults"
      />

      <CodeBlock
        title="Overriding a default"
        :code="code.overrides"
      />

      <div class="docs-install-note">
        <strong>Defaults live in your application.</strong>
        They are applied by your plugin, not configured
        inside MizuUI.
      </div>
    </div>
  </section>

  <!-- ==========================================
       Component Setup
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Component Setup</h3>

      <p>
        Most components work as soon as they are imported or
        registered. These need a little extra setup or have
        a recommended pattern.
      </p>
    </div>

    <div class="docs-install-stack">
      <!-- Toast -->
      <div class="docs-install-topic">
        <h4>Toast</h4>

        <p>
          Mount one Toast in your application shell, then call
          useToast() wherever you need a notification.
          Registering Toast does not mount it.
        </p>

        <CodeBlock
          title="App.vue"
          :code="code.toastHost"
        />

        <CodeBlock
          title="Any page"
          :code="code.toastUsage"
        />
      </div>

      <!-- Accordion -->
      <div class="docs-install-topic">
        <h4>Accordion</h4>

        <p>
          Use Accordion as the group and AccordionPanel for each
          section. Leave v-model off to let it manage itself, or
          add multiple to allow several open panels.
        </p>

        <div class="docs-install-preview">
          <Accordion color="mizu">
            <AccordionPanel
              value="details"
              title="Customer details"
              icon="mi mi-user"
            >
              Name, account number and contact preferences.
            </AccordionPanel>

            <AccordionPanel
              value="orders"
              title="Orders"
            >
              Recent orders for this customer.
            </AccordionPanel>
          </Accordion>
        </div>

        <CodeBlock
          title="Any page"
          :code="code.accordion"
        />
      </div>

      <!-- FormField -->
      <div class="docs-install-topic">
        <h4>FormField</h4>

        <p>
          FormField provides the label, help text and error
          message. Your application owns the validation rules
          and passes the error in. Use novalidate on the form
          so MizuUI's styling replaces browser popups.
        </p>

        <CodeBlock
          title="Any form"
          :code="code.formField"
        />
      </div>

      <!-- Tag -->
      <div class="docs-install-topic">
        <h4>Tag</h4>

        <p>
          Display-only statuses. Neutral glass by default;
          add a colour only when it carries meaning.
        </p>

        <div class="docs-install-tags">
          <Tag label="Draft" />
          <Tag label="Active" color="green" />
          <Tag label="Overdue" color="red" />
          <Tag label="New" color="mizu" />
        </div>

        <CodeBlock
          title="Any page"
          :code="code.tag"
        />
      </div>

      <!-- Tooltip -->
      <div class="docs-install-topic">
        <h4>Tooltip</h4>

        <p>
          Tooltip is a directive, so it is registered with
          app.directive('tooltip', Tooltip), as in the plugin
          above.
        </p>

        <CodeBlock
          title="Any page"
          :code="code.tooltip"
        />
      </div>
    </div>
  </section>

  <!-- ==========================================
       Live Example
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Live Example</h3>

      <p>
        Components working together. Click Save with empty
        fields to see validation and an error Toast.
      </p>
    </div>

    <div class="docs-install-preview">
      <Accordion v-model="openSection">
        <AccordionPanel
          value="customer"
          title="New customer"
          icon="mi mi-user"
        >
          <form
            class="docs-install-form"
            novalidate
            @submit.prevent="saveCustomer"
          >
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
        </AccordionPanel>

        <AccordionPanel
          value="help"
          title="About this example"
          icon="mi mi-info-circle"
        >
          This page imports components directly rather than
          using the application-defaults plugin.
        </AccordionPanel>
      </Accordion>
    </div>
  </section>

  <!-- ==========================================
       Updating
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Updating</h3>
    </div>

    <div class="docs-install-stack">
      <CodeBlock
        title="Terminal"
        :code="code.update"
      />

      <div class="docs-install-note">
        <strong>New components?</strong>
        Add them to your plugin if you want them available
        without imports. Source changes only reach applications
        once they have been built and published.
      </div>
    </div>
  </section>

  <!-- ==========================================
       Recommended Practices
       ========================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Recommended Practices</h3>
    </div>

    <div class="docs-table-wrapper">
      <table class="docs-table">
        <thead>
          <tr>
            <th>Area</th>
            <th>Recommendation</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Imports</td>
            <td>
              Explicit imports for small apps; a plugin for
              templates such as Karu.
            </td>
          </tr>

          <tr>
            <td>Appearance</td>
            <td>
              Neutral glass unless your app sets a default.
              Use colour where it carries meaning.
            </td>
          </tr>

          <tr>
            <td>Validation</td>
            <td>
              Rules in application code; FormField shows the
              message and invalid styles the control.
            </td>
          </tr>

          <tr>
            <td>Notifications</td>
            <td>Mount Toast once; call useToast() from pages.</td>
          </tr>

          <tr>
            <td>Accordion</td>
            <td>
              Set colour and variant on the Accordion; override
              on a single panel only when it needs attention.
            </td>
          </tr>

          <tr>
            <td>AI-generated pages</td>
            <td>
              Use existing MizuUI components rather than
              recreating standard controls.
            </td>
          </tr>

          <tr>
            <td>Layout</td>
            <td>
              Use application CSS for page layout, not component
              internals.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================
   Installation Documentation - layout
   ========================================== */

.docs-install-stack {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  width: 100%;
}

/* ==========================================
   Numbered Steps
   ========================================== */

.docs-install-steps {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  width: 100%;
}

.docs-install-step {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.docs-install-step__number {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 2rem;
  height: 2rem;

  border-radius: 50%;

  background: var(--mizu-gradient);
  color: #ffffff;

  font-size: 0.9rem;
  font-weight: 700;

  box-shadow: 0 4px 14px var(--mizu-glow);
}

.docs-install-step__body {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  flex: 1;
  min-width: 0;
}

.docs-install-step__body h4,
.docs-install-topic h4,
.docs-install-card h4 {
  margin: 0;

  font-size: 1rem;
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-install-step__body p,
.docs-install-topic p,
.docs-install-card p {
  margin: 0;

  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Approach Cards
   ========================================== */

.docs-install-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;

  width: 100%;
}

.docs-install-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  padding: 1.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);
}

/* ==========================================
   Component Topics
   ========================================== */

.docs-install-topic {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  padding: 1.5rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);
}

.docs-install-preview {
  width: 100%;
  max-width: 40rem;
}

.docs-install-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* ==========================================
   Notes
   ========================================== */

.docs-install-note {
  position: relative;

  padding: 0.85rem 1rem 0.85rem 1.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text-muted);

  font-size: 0.875rem;
  line-height: 1.6;
}

.docs-install-note::before {
  content: '';

  position: absolute;
  top: 0.75rem;
  bottom: 0.75rem;
  left: 0.5rem;

  width: 3px;
  border-radius: 9999px;

  background: var(--mizu-gradient);
}

.docs-install-note strong {
  color: var(--mizu-text);
}

/* ==========================================
   Live Example Form
   ========================================== */

.docs-install-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  max-width: 360px;
  padding-top: 0.5rem;
}

.docs-install-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  margin-top: 0.25rem;
}

.docs-install-success {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--mizu-green);
}

/* ==========================================
   Small Screens
   ========================================== */

@media (max-width: 600px) {
  .docs-install-step {
    flex-direction: column;
    gap: 0.5rem;
  }

  .docs-install-topic {
    padding: 1rem;
  }
}
</style>

<style>
/* ==========================================
   Docs Code Block

   Unscoped: rendered by an h() component, which
   does not receive this page's scoped attribute.
   Prefixed docs-code to avoid collisions.
   ========================================== */

.docs-code {
  width: 100%;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);

  overflow: hidden;
}

.docs-code__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  padding: 0.35rem 0.5rem 0.35rem 1rem;

  border-bottom: 1px solid var(--mizu-glass-border);
}

.docs-code__title {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;

  font-size: 0.75rem;
  color: var(--mizu-text-muted);
}

.docs-code__pre {
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;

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

.docs-code__pre code {
  font: inherit;
}
</style>