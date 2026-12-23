<script setup>
import {
  computed,
  defineComponent,
  h,
  ref,
} from 'vue'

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

/* ==========================================
   Toast
   ========================================== */

const toast = useToast()

/* ==========================================
   Copy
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

/* ==========================================
   Code Block
   ========================================== */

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
          h(
            'span',
            { class: 'docs-code__title' },
            props.title
          ),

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
   Component Catalogue
   ========================================== */

const componentGroups = [
  {
    name: 'Forms and Inputs',
    components: [
      'FormField',
      'Input',
      'Textarea',
      'Checkbox',
      'Radio',
      'Select',
      'DataTable',
      'Column',
      'DataView',
      'Paginator',
      'ListBox',
      'PickList',
      'DatePicker',
      'TimePicker',
      'Slider',
      'Rating',
      'OTP',
      'FileUpload',
      'ToggleButton',
      'ToggleSwitch',
    ],
  },

  {
    name: 'Buttons and Actions',
    components: [
      'Button',
      'SplitButton',
    ],
  },

  {
    name: 'Containers and Layout',
    components: [
      'Accordion',
      'AccordionPanel',
      'Card',
      'Panel',
      'Fieldset',
      'Divider',
    ],
  },

  {
    name: 'Overlays and Feedback',
    components: [
      'Dialog',
      'ConfirmDialog',
      'Toast',
      'ProgressBar',
      'Skeleton',
      'Spinner',
      'Tag',
    ],
  },

  {
    name: 'Navigation',
    components: [
      'Menu',
      'PanelMenu',
      'TabMenu',
    ],
  },

  {
    name: 'Media and Utilities',
    components: [
      'Icon',
      'Image',
      'ImageCarousel',
      'Label',
    ],
  },
]

const allComponents = computed(() =>
  componentGroups.flatMap(
    (group) => group.components
  )
)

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

/* ==========================================
   Form Actions
   ========================================== */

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

  formResult.value =
    'Customer details validated successfully.'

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

import {
  Button,
  Input,
} from '@mizuui/mizu-vue'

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
</template>`,

  plugin: `import {
  defineComponent,
  h,
} from 'vue'

import {
  Accordion,
  AccordionPanel,
  Button,
  Card,
  Checkbox,
  Column,
  ConfirmDialog,
  DataTable,
  DataView,
  DatePicker,
  Dialog,
  Divider,
  Fieldset,
  FileUpload,
  FormField,
  Icon,
  Image,
  ImageCarousel,
  Input,
  Label,
  ListBox,
  Menu,
  OTP,
  Paginator,
  Panel,
  PanelMenu,
  PickList,
  ProgressBar,
  Radio,
  Rating,
  Select,
  Skeleton,
  Slider,
  Spinner,
  SplitButton,
  TabMenu,
  Tag,
  Textarea,
  TimePicker,
  Toast,
  ToggleButton,
  ToggleSwitch,
  Tooltip,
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
   Apply Component Defaults
   ========================================== */

function withAppDefaults(
  Component,
  componentDefaults = {}
) {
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
   MizuUI Plugin
   ========================================== */

export default {
  install(app) {
    const color = {
      color: defaults.color,
    }

    const components = {
      /* ====================================
         Buttons
         ==================================== */

      Button: withAppDefaults(Button, {
        ...color,
        ...defaults.button,
      }),

      SplitButton: withAppDefaults(SplitButton, {
        ...color,
        variant: defaults.button.variant,
        rounded: defaults.button.rounded,
      }),

      /* ====================================
         Form Controls
         ==================================== */

      Input: withAppDefaults(Input, color),
      Textarea: withAppDefaults(Textarea, color),

      Checkbox: withAppDefaults(Checkbox, color),
      Radio: withAppDefaults(Radio, color),

      Select: withAppDefaults(Select, color),
      ListBox: withAppDefaults(ListBox, color),
      PickList: withAppDefaults(PickList, color),
      DataTable: withAppDefaults(DataTable, color),
      DataView: withAppDefaults(DataView, color),
      Paginator: withAppDefaults(Paginator, color),

      DatePicker: withAppDefaults(DatePicker, color),
      TimePicker: withAppDefaults(TimePicker, color),

      Slider: withAppDefaults(Slider, color),
      Rating: withAppDefaults(Rating, color),
      OTP: withAppDefaults(OTP, color),
      FileUpload: withAppDefaults(FileUpload, color),

      ToggleButton: withAppDefaults(
        ToggleButton,
        color
      ),

      ToggleSwitch: withAppDefaults(
        ToggleSwitch,
        color
      ),

      /* ====================================
         Containers
         ==================================== */

      Accordion: withAppDefaults(
        Accordion,
        color
      ),

      // Inherits from Accordion
      AccordionPanel,

      Panel: withAppDefaults(Panel, color),

      // Fieldset has no material variant
      Fieldset: withAppDefaults(
        Fieldset,
        color
      ),

      Card,

      Divider: withAppDefaults(
        Divider,
        color
      ),

      /* ====================================
         Feedback
         ==================================== */

      ProgressBar: withAppDefaults(
        ProgressBar,
        color
      ),

      Skeleton: withAppDefaults(Skeleton, color),
      Spinner: withAppDefaults(Spinner, color),
      Tag: withAppDefaults(Tag, color),

      /* ====================================
         Dialogs
         ==================================== */

      Dialog,

      ConfirmDialog: withAppDefaults(
        ConfirmDialog,
        color
      ),

      /* ====================================
         Utilities
         ==================================== */

      FormField,
      Icon,
      Image,
      ImageCarousel,
      Label,
      Toast,

      /* ====================================
         Menus
         ==================================== */

      Menu,
      PanelMenu: withAppDefaults(PanelMenu, color),
      TabMenu: withAppDefaults(TabMenu, color),
    }

    Object.entries(components).forEach(
      ([name, component]) => {
        app.component(name, component)
      }
    )

    /* ====================================
       Directives
       ==================================== */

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
const selectedServices = ref([])
<\/script>

<template>
  <!-- Components are registered globally -->

  <Panel header="Customer Details">
    <Input
      v-model="customerName"
      placeholder="Customer name"
    />

    <Tag
      label="Active"
      color="green"
    />

    <Button label="Save" />
  </Panel>
</template>`,

  defaults: `const defaults = {
  color: 'blue',

  button: {
    variant: 'glass',
    ripple: true,
    sheen: false,
    lift: false,
    rounded: true,
  },
}`,

  overrides: `<template>
  <!-- Uses application defaults -->
  <Button label="Save" />

  <!-- Explicit props take precedence -->
  <Button
    label="Delete"
    color="red"
    variant="solid"
  />

  <!-- Neutral appearance -->
  <Input
    color="glass"
    placeholder="Customer name"
  />

  <!-- Fieldset has no variant prop -->
  <Fieldset
    legend="Preferences"
    color="purple"
  >
    <Checkbox label="Enable notifications" />
  </Fieldset>

  <!-- Slider has one visual style -->
  <Slider
    v-model="value"
    color="green"
  />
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
      Customer information.
    </AccordionPanel>

    <AccordionPanel
      value="orders"
      title="Orders"
    >
      Recent customer orders.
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

  listbox: `<script setup>
import { ref } from 'vue'

const selected = ref(null)

const services = [
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
  { label: 'SharePoint', value: 'sharepoint' },
]
<\/script>

<template>
  <ListBox
    v-model="selected"
    :options="services"
    filter
  />
</template>`,

  picklist: `<script setup>
import { ref } from 'vue'

const available = ref([
  { label: 'Azure', value: 'azure' },
  { label: 'Databricks', value: 'databricks' },
])

const selected = ref([])
<\/script>

<template>
  <PickList
    v-model:source="available"
    v-model:target="selected"
    filter
    reorder="target"
  />
</template>`,

  fieldset: `<Fieldset
  legend="Notification Preferences"
  color="purple"
  collapsible
>
  <Checkbox label="Email notifications" />
  <Checkbox label="Push notifications" />
</Fieldset>`,

  panel: `<Panel
  header="Deployment Overview"
  icon="server"
  color="blue"
  variant="glass"
>
  <p>Production environment is operational.</p>

  <template #footer>
    <Button label="View Details" />
  </template>
</Panel>`,

  slider: `<script setup>
import { ref } from 'vue'

const value = ref(40)
const range = ref([20, 80])
<\/script>

<template>
  <Slider
    v-model="value"
    color="mizu"
    show-value
  />

  <Slider
    v-model="range"
    range
    color="purple"
    show-value
  />
</template>`,

  progress: `<ProgressBar
  :value="45"
  :max="100"
  color="mizu"
  show-value
/>`,

  dialog: `<Dialog
  v-model:visible="visible"
  title="Customer Details"
>
  <p>Customer information.</p>
</Dialog>`,

  confirmDialog: `<ConfirmDialog
  v-model:visible="visible"
  title="Delete customer?"
  message="This action cannot be undone."
  confirm-label="Delete"
  color="red"
  @confirm="deleteCustomer"
/>`,

  update: 'npm install @mizuui/mizu-vue@latest',
}

/* ==========================================
   Setup Topics
   ========================================== */

const setupTopics = [
  {
    title: 'ListBox',
    description:
      'Select one or more items from a permanently visible list. Filtering is optional.',
    code: code.listbox,
  },

  {
    title: 'PickList',
    description:
      'Transfer items between Available and Selected lists. Both arrays are controlled using v-model.',
    code: code.picklist,
  },

  {
    title: 'Fieldset',
    description:
      'Group related form controls using native fieldset and legend semantics. Fieldset has no Glass/Solid variant.',
    code: code.fieldset,
  },

  {
    title: 'Panel',
    description:
      'Organise general content with a tonal header, optional actions and footer. Glass and Solid variants are supported.',
    code: code.panel,
  },

  {
    title: 'Slider',
    description:
      'Select a numeric value or range. Slider uses one rounded visual style and supports all MizuUI colours.',
    code: code.slider,
  },

  {
    title: 'ProgressBar',
    description:
      'Display determinate progress using value and max.',
    code: code.progress,
  },

  {
    title: 'Dialog',
    description:
      'Display modal content using v-model:visible.',
    code: code.dialog,
  },

  {
    title: 'ConfirmDialog',
    description:
      'Request explicit confirmation before important or destructive actions.',
    code: code.confirmDialog,
  },
]
</script>

<template>
  <!-- ======================================
       Toast Host
       ====================================== -->

  <Toast />

  <!-- ======================================
       Introduction
       ====================================== -->

  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Getting Started / Installation
    </div>

    <h2>Installation</h2>

    <p>
      Get MizuUI running in a Vue 3 application
      in three steps, then choose how your
      application uses its components.
    </p>

    <p>
      MizuUI provides reusable form controls,
      content containers, navigation,
      dialogs and feedback components.
    </p>

    <p>
      Components share the MizuUI design tokens,
      colour palette and accessibility conventions.
    </p>
  </section>

  <!-- ======================================
       Quick Start
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Quick Start</h3>

      <p>
        Install the package, import its stylesheet
        and start using components.
      </p>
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

          <p>
            Add the stylesheet to your
            application's entry point.
          </p>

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

  <!-- ======================================
       Choose an Approach
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Choose an Approach</h3>

      <p>
        MizuUI supports explicit component
        imports or application-level registration.
      </p>
    </div>

    <div class="docs-install-cards">
      <div class="docs-install-card">
        <h4>Explicit Imports</h4>

        <p>
          Import components where they are used.
          Suitable for smaller applications and
          pages with limited dependencies.
        </p>

        <Tag label="Simple" color="green" />
      </div>

      <div class="docs-install-card">
        <h4>Global Registration</h4>

        <p>
          Register components once with
          application defaults.
          Suitable for reusable templates
          and AI-generated application pages.
        </p>

        <Tag
          label="Recommended for Karu"
          color="mizu"
        />
      </div>
    </div>
  </section>

  <!-- ======================================
       Available Components
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Available Components</h3>

      <p>
        The following components are included
        in the global registration example.
      </p>

      <p>
        All components can also be imported
        individually from MizuUI.
      </p>
    </div>

    <div class="docs-install-component-grid">
      <div
        v-for="group in componentGroups"
        :key="group.name"
        class="docs-install-component-group"
      >
        <h4>{{ group.name }}</h4>

        <div class="docs-install-component-tags">
          <span
            v-for="component in group.components"
            :key="component"
            class="docs-install-component-tag"
          >
            {{ component }}
          </span>
        </div>
      </div>
    </div>

    <div class="docs-install-note">
      <strong>
        {{ allComponents.length }} components listed.
      </strong>

      Tooltip is registered separately as a directive.
      Composables such as useToast are imported
      directly rather than registered as components.
    </div>
  </section>

  <!-- ======================================
       Global Registration
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Global Registration</h3>

      <p>
        Keep component registration in a small
        application plugin rather than main.js.
      </p>

      <p>
        The example registers the components
        and applies application-specific defaults.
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
            <strong>Component-specific defaults.</strong>

            Only components supporting the color
            property receive the application colour.

            Fieldset and Slider do not receive
            a material variant.

            AccordionPanel remains unwrapped
            so it can inherit Accordion settings.
          </div>
        </div>
      </div>

      <div class="docs-install-step">
        <span class="docs-install-step__number">2</span>

        <div class="docs-install-step__body">
          <h4>Register the plugin</h4>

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

  <!-- ======================================
       Defaults and Overrides
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Defaults and Overrides</h3>

      <p>
        MizuUI components use their own defaults.
        Your application plugin can override
        selected properties globally.
      </p>

      <p>
        Explicit component properties take
        precedence over application defaults.
      </p>
    </div>

    <div class="docs-install-stack">
      <CodeBlock
        title="Application defaults"
        :code="code.defaults"
      />

      <CodeBlock
        title="Overriding defaults"
        :code="code.overrides"
      />

      <div class="docs-install-note">
        <strong>Defaults live in your application.</strong>

        The plugin applies them without modifying
        the MizuUI component source.

        Not every component supports the same
        properties, so only apply compatible defaults.
      </div>
    </div>
  </section>

  <!-- ======================================
       Component Setup
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Component Setup</h3>

      <p>
        Most components work immediately after
        importing or registering them.
      </p>

      <p>
        The following components have useful
        setup patterns worth understanding.
      </p>
    </div>

    <div class="docs-install-stack">
      <!-- ==================================
           Toast
           ================================== -->

      <div class="docs-install-topic">
        <h4>Toast</h4>

        <p>
          Mount one Toast in your application
          shell, then call useToast wherever
          you need a notification.
        </p>

        <p>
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

      <!-- ==================================
           Accordion
           ================================== -->

      <div class="docs-install-topic">
        <h4>Accordion</h4>

        <p>
          Use Accordion as the group and
          AccordionPanel for each section.
        </p>

        <p>
          Use v-model to control the open panel,
          or enable multiple to allow several
          panels to remain expanded.
        </p>

        <div class="docs-install-preview">
          <Accordion color="mizu">
            <AccordionPanel
              value="details"
              title="Customer details"
              icon="mi mi-user"
            >
              Name, account number and
              contact preferences.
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

      <!-- ==================================
           FormField
           ================================== -->

      <div class="docs-install-topic">
        <h4>FormField</h4>

        <p>
          FormField provides labels, help text
          and validation messages.
        </p>

        <p>
          Your application owns the validation
          rules and passes the error message
          into FormField.
        </p>

        <CodeBlock
          title="Any form"
          :code="code.formField"
        />
      </div>

      <!-- ==================================
           Tag
           ================================== -->

      <div class="docs-install-topic">
        <h4>Tag</h4>

        <p>
          Use Tag for display-only statuses
          and short labels.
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

      <!-- ==================================
           Tooltip
           ================================== -->

      <div class="docs-install-topic">
        <h4>Tooltip</h4>

        <p>
          Tooltip is a Vue directive rather
          than a component.
        </p>

        <p>
          Register it using app.directive
          in the application plugin.
        </p>

        <CodeBlock
          title="Any page"
          :code="code.tooltip"
        />
      </div>
    </div>
  </section>

  <!-- ======================================
       Additional Component Patterns
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Additional Component Patterns</h3>

      <p>
        These examples cover the newer MizuUI
        components and their recommended usage.
      </p>

      <p>
        Each component also has its own
        documentation page with interactive
        examples and full API details.
      </p>
    </div>

    <div class="docs-install-stack">
      <div
        v-for="topic in setupTopics"
        :key="topic.title"
        class="docs-install-topic"
      >
        <h4>{{ topic.title }}</h4>

        <p>{{ topic.description }}</p>

        <CodeBlock
          title="Example"
          :code="topic.code"
        />
      </div>
    </div>
  </section>

  <!-- ======================================
       Live Example
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Live Example</h3>

      <p>
        This example demonstrates MizuUI
        components working together.
      </p>

      <p>
        Click Save with empty fields to
        see validation and an error Toast.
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
                #default="{
                  id,
                  invalid,
                  required,
                  describedby
                }"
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
                #default="{
                  id,
                  invalid,
                  required,
                  describedby
                }"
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
                #default="{
                  id,
                  invalid,
                  describedby
                }"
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
          This page imports components directly
          rather than using the application
          defaults plugin.
        </AccordionPanel>
      </Accordion>
    </div>
  </section>

  <!-- ======================================
       Updating
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Updating</h3>

      <p>
        Install the latest published version
        to receive component updates.
      </p>
    </div>

    <div class="docs-install-stack">
      <CodeBlock
        title="Terminal"
        :code="code.update"
      />

      <div class="docs-install-note">
        <strong>New components?</strong>

        Add them to your application plugin
        if you want them available globally.

        Source changes only reach consuming
        applications after the library has
        been rebuilt and published.
      </div>
    </div>
  </section>

  <!-- ======================================
       Recommended Practices
       ====================================== -->

  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Recommended Practices</h3>

      <p>
        Follow these conventions to keep
        MizuUI applications consistent.
      </p>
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
              Use explicit imports for small apps
              and a plugin for reusable templates.
            </td>
          </tr>

          <tr>
            <td>Appearance</td>
            <td>
              Use MizuUI tokens and the official
              eleven-colour palette.
            </td>
          </tr>

          <tr>
            <td>Variants</td>
            <td>
              Apply Glass and Solid only to
              components supporting those variants.
            </td>
          </tr>

          <tr>
            <td>Fieldset</td>
            <td>
              Use for semantic form grouping
              and native disabled controls.
            </td>
          </tr>

          <tr>
            <td>Panel</td>
            <td>
              Use for dashboards, information
              and general content organisation.
            </td>
          </tr>

          <tr>
            <td>Slider</td>
            <td>
              Use the standard rounded design
              with colour, size and orientation.
            </td>
          </tr>

          <tr>
            <td>Validation</td>
            <td>
              Keep validation rules in application
              code and display errors through FormField.
            </td>
          </tr>

          <tr>
            <td>Notifications</td>
            <td>
              Mount Toast once and call useToast
              from application pages.
            </td>
          </tr>

          <tr>
            <td>Accordion</td>
            <td>
              Set colour and variant on Accordion.
              Override individual panels only
              when necessary.
            </td>
          </tr>

          <tr>
            <td>AI-generated pages</td>
            <td>
              Reuse MizuUI components rather than
              recreating standard controls.
            </td>
          </tr>

          <tr>
            <td>Layout</td>
            <td>
              Use application CSS for page layout,
              not component internals.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================
   MizuUI - Installation Documentation
   ========================================== */

/* ==========================================
   Section Spacing
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}

.docs-intro > * + * {
  margin-top: 1rem;
}

.docs-section {
  margin-top: 0;
  margin-bottom: 0;
}

.docs-section + .docs-section {
  margin-top: 3rem;
}

.docs-section-heading {
  margin-bottom: 1.5rem;
}

.docs-section-heading > * {
  margin-top: 0;
  margin-bottom: 0;
}

.docs-section-heading > * + * {
  margin-top: 0.75rem;
}

/* ==========================================
   Installation Stack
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
  color: var(--mizu-white);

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
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 16rem), 1fr));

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
   Component Catalogue
   ========================================== */

.docs-install-component-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 260px), 1fr));

  gap: 1.25rem;
  width: 100%;
}

.docs-install-component-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  min-width: 0;

  padding: 1.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);
}

.docs-install-component-group h4 {
  margin: 0;

  font-size: var(--mizu-font-size-md);
  font-weight: 600;
  color: var(--mizu-text);
}

.docs-install-component-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.docs-install-component-tag {
  display: inline-flex;
  align-items: center;

  padding: 0.375rem 0.625rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 4%,
    transparent
  );

  font-family:
    ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;

  font-size: 0.75rem;
  color: var(--mizu-text);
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

  margin-top: 1.25rem;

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
   Responsive
   ========================================== */

@media (max-width: 600px) {
  .docs-intro {
    margin-bottom: 2rem;
  }

  .docs-section + .docs-section {
    margin-top: 2.5rem;
  }

  .docs-install-step {
    flex-direction: column;
    gap: 0.5rem;
  }

  .docs-install-topic {
    padding: 1rem;
  }

  .docs-install-component-group {
    padding: 1rem;
  }
}
</style>

<style>
/* ==========================================
   Docs Code Block

   Unscoped because CodeBlock is rendered
   through h() and does not receive this
   page's scoped style attribute.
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