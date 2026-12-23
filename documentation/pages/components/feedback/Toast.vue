<script setup>
import { Button, Toast, useToast } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - Toast Documentation
   ========================================== */

const toast = useToast()

/* ==========================================
   Appearance
   ========================================== */

const colors = [
  'mizu',
  'blue',
  'green',
  'red',
  'amber',
  'cyan',
  'purple',
  'gray',
  'black',
  'white',
  'pink',
]

const variants = ['glass', 'solid']

function capitalise(value) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

/* ==========================================
   Appearance Examples
   ========================================== */

function showToast(color = 'glass', variant = 'glass') {
  const isGlass = variant === 'glass'

  toast.add({
    severity: 'info',
    color,
    variant,
    summary: `${capitalise(color)} / ${capitalise(variant)}`,
    detail: isGlass
      ? color === 'glass'
        ? 'MizuUI frosted glass with a glass accent and icon badge.'
        : 'Frosted glass with a subtle colour tint.'
      : 'A surface-coloured toast with a matching accent line and icon.',
  })
}

/* ==========================================
   Severity Examples
   ========================================== */

const severityExamples = {
  success: {
    summary: 'Success',
    detail: 'Your changes have been saved successfully.',
  },
  info: {
    summary: 'Information',
    detail: 'Your request is being processed.',
  },
  warn: {
    summary: 'Warning',
    detail: 'Some fields may require your attention.',
  },
  error: {
    summary: 'Error',
    detail: 'Something went wrong. Please try again.',
  },
}

function showSeverity(severity) {
  toast.add({
    severity,
    ...severityExamples[severity],
  })
}

/* ==========================================
   Icon Examples
   ========================================== */

function showSaveIcon() {
  toast.add({
    severity: 'success',
    summary: 'Customer saved',
    detail: 'Customer details updated successfully.',
    icon: 'mi mi-save',
  })
}

function showSearchIcon() {
  toast.add({
    severity: 'info',
    summary: 'Search complete',
    detail: 'Your search has finished.',
    icon: 'mi mi-search',
  })
}

function showMizuIcon() {
  toast.add({
    severity: 'success',
    summary: 'MizuUI',
    detail: 'Colour and icon working together.',
    color: 'mizu',
    icon: 'mi mi-star',
  })
}

/* ==========================================
   Lifetime Examples
   ========================================== */

function showShort() {
  toast.add({
    severity: 'info',
    summary: 'Quick notification',
    detail: 'This message disappears after 1 second.',
    life: 1000,
  })
}

function showLong() {
  toast.add({
    severity: 'success',
    summary: 'Long notification',
    detail: 'This message remains visible for 10 seconds.',
    life: 10000,
  })
}

function showPersistent() {
  toast.add({
    severity: 'warn',
    summary: 'Persistent notification',
    detail: 'This message stays until you dismiss it.',
    life: 0,
  })
}

/* ==========================================
   Multiple Notifications
   ========================================== */

function showMultiple() {
  toast.add({
    severity: 'success',
    summary: 'Customer saved',
    detail: 'Customer details updated.',
    life: 5000,
  })

  toast.add({
    severity: 'info',
    summary: 'Audit recorded',
    detail: 'The change has been added to the audit log.',
    life: 5000,
  })

  toast.add({
    severity: 'warn',
    summary: 'Review required',
    detail: 'Some related information may need updating.',
    life: 5000,
  })
}

/* ==========================================
   Dismiss
   ========================================== */

function clearAll() {
  toast.clear()
}

/* ==========================================
   Usage Example
   ========================================== */

const usageCode = `<script setup>
import { Toast, useToast } from '@mizuui/mizu-vue'

const toast = useToast()

function save() {
  toast.add({
    severity: 'success',
    summary: 'Customer saved',
    detail: 'Changes saved successfully.',
    color: 'green',
    variant: 'glass',
  })
}
<\/script>

<template>
  <Button label="Save" @click="save" />
</template>`

const hostCode = `<template>
  <!-- Mount once in your application shell -->
  <Toast variant="glass" />
</template>`
</script>

<template>
  <Documentation title="Toast">
    <template #description>
      <p>
        Display lightweight notifications using MizuUI's
        frosted-glass styling, eleven optional colours,
        two appearance variants, severity levels and icons.
      </p>

      <p>
        Notifications appear in the top-right corner and
        disappear automatically or remain until dismissed.
      </p>
    </template>

    <template #examples>
      <!-- Usage -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Mount Toast once in your application shell.
            Use the useToast composable to display notifications
            from anywhere in your application.
          </p>
        </div>

        <pre class="docs-toast-code"><code>{{ hostCode }}</code></pre>

        <pre class="docs-toast-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- Default Glass -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Glass</h3>

          <p>
            Glass provides MizuUI's signature frosted appearance,
            including a translucent surface, soft illumination,
            glass accent and frosted icon badge.
          </p>

          <p>
            Use color="glass" to select this appearance without
            a colour tint. The default variant is also glass.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Glass"
            @click="showToast('glass', 'glass')"
          />
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Eleven optional colours are available, including
            MizuUI's signature brand gradient.
          </p>

          <p>
            With the glass variant, colours tint the frosted
            surface, accent and icon badge.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            v-for="color in colors"
            :key="color"
            :label="capitalise(color)"
            :color="color"
            @click="showToast(color, 'glass')"
          />
        </div>
      </section>

      <!-- Variants -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Toast supports glass and solid variants.
            Both support the same eleven colours and Glass.
          </p>

          <p>
            Glass uses a translucent, colour-tinted surface
            with soft illumination.
            Solid uses a more opaque surface with a coloured
            accent line and icon.
          </p>

          <p>
            Unlike Button, the solid Toast keeps its main
            surface in the current theme colour rather than
            filling the entire notification with the selected colour.
          </p>
        </div>

        <div class="docs-variants">
          <div
            v-for="variant in variants"
            :key="variant"
            class="docs-variant"
          >
            <h4>{{ capitalise(variant) }}</h4>

            <div class="docs-preview">
              <Button
                label="Glass"
                :variant="variant"
                @click="showToast('glass', variant)"
              />

              <Button
                v-for="color in colors"
                :key="`${variant}-${color}`"
                :label="capitalise(color)"
                :color="color"
                :variant="variant"
                @click="showToast(color, variant)"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Severity -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Severity</h3>

          <p>
            Four severity levels provide default colours and
            icons. These are used when no colour or icon
            is explicitly supplied.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Success"
            color="green"
            @click="showSeverity('success')"
          />

          <Button
            label="Info"
            color="blue"
            @click="showSeverity('info')"
          />

          <Button
            label="Warning"
            color="amber"
            @click="showSeverity('warn')"
          />

          <Button
            label="Error"
            color="red"
            @click="showSeverity('error')"
          />
        </div>
      </section>

      <!-- Icons -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icons</h3>

          <p>
            Override the default severity icon using the icon
            property. Icons can be combined with any colour
            or variant.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Save"
            icon="mi mi-save"
            color="green"
            @click="showSaveIcon"
          />

          <Button
            label="Search"
            icon="mi mi-search"
            color="blue"
            @click="showSearchIcon"
          />

          <Button
            label="Mizu"
            icon="mi mi-star"
            color="mizu"
            @click="showMizuIcon"
          />
        </div>
      </section>

      <!-- Lifetime -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Lifetime</h3>

          <p>
            Notifications disappear after 3 seconds by default.
            Set life in milliseconds to change the duration.
            Use 0 for persistent notifications.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="1 Second"
            color="blue"
            @click="showShort"
          />

          <Button
            label="10 Seconds"
            color="green"
            @click="showLong"
          />

          <Button
            label="Persistent"
            color="amber"
            @click="showPersistent"
          />
        </div>
      </section>

      <!-- Multiple Notifications -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Notifications</h3>

          <p>
            Notifications stack vertically and maintain their
            own dismissal timers.
          </p>

          <p>
            Every notification includes a close button.
            Use clear() to dismiss all notifications.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Show Multiple"
            color="mizu"
            @click="showMultiple"
          />

          <Button
            label="Clear All"
            color="gray"
            @click="clearAll"
          />
        </div>
      </section>
    </template>

    <template #api>
      <!-- Methods -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Methods</h3>

          <p>
            Methods returned by useToast().
          </p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>add(options)</td>
                <td>Adds a notification and returns its ID</td>
              </tr>

              <tr>
                <td>remove(id)</td>
                <td>Dismisses a notification by ID</td>
              </tr>

              <tr>
                <td>clear()</td>
                <td>Dismisses all notifications</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Toast Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Toast Properties</h3>

          <p>
            Properties set on the mounted Toast component.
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
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>
                  Default appearance for notifications:
                  glass or solid.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Notification Options -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Notification Options</h3>

          <p>
            Available options when calling toast.add().
          </p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Option</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>severity</td>
                <td>String</td>
                <td>info</td>
                <td>success, info, warn or error</td>
              </tr>

              <tr>
                <td>summary</td>
                <td>String</td>
                <td>''</td>
                <td>Notification heading</td>
              </tr>

              <tr>
                <td>detail</td>
                <td>String</td>
                <td>''</td>
                <td>Notification description</td>
              </tr>

              <tr>
                <td>life</td>
                <td>Number</td>
                <td>3000</td>
                <td>
                  Lifetime in milliseconds.
                  Use 0 for persistent notifications.
                </td>
              </tr>

              <tr>
                <td>color</td>
                <td>String | null</td>
                <td>null</td>
                <td>
                  glass, mizu, blue, green, red, amber,
                  cyan, purple, gray, black, white or pink.
                  Defaults to the severity colour.
                </td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String | null</td>
                <td>null</td>
                <td>
                  glass or solid. Overrides the Toast
                  component's default variant.
                </td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>
                  MizuUI icon.
                  Defaults to the severity icon.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   Toast Documentation - Code Example
   ========================================== */

.docs-toast-code {
  width: 100%;
  margin: 0 0 1rem;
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

.docs-toast-code code {
  font: inherit;
}
</style>