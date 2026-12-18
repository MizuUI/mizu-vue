<script setup>
import { Button, Toast, useToast } from '@/index.js'

/* ==========================================
   MizuUI - Toast Documentation
   ========================================== */

const toast = useToast()

/* ==========================================
   Severity Examples
   ========================================== */

function showSuccess() {
  toast.add({
    severity: 'success',
    summary: 'Success',
    detail: 'Your changes have been saved successfully.',
  })
}

function showInfo() {
  toast.add({
    severity: 'info',
    summary: 'Information',
    detail: 'Your request is being processed.',
  })
}

function showWarning() {
  toast.add({
    severity: 'warn',
    summary: 'Warning',
    detail: 'Some fields may require your attention.',
  })
}

function showError() {
  toast.add({
    severity: 'error',
    summary: 'Error',
    detail: 'Something went wrong. Please try again.',
    icon: 'mi mi-times-circle',
  })
}

/* ==========================================
   Custom Colours
   ========================================== */

const colors = [
  'glass',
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

function showColor(color) {
  toast.add({
    severity: 'info',
    color,
    summary: `${color.charAt(0).toUpperCase()}${color.slice(1)} Toast`,
    detail: 'Using a custom MizuUI accent colour.',
  })
}

/* ==========================================
   Custom Icons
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

function showCustomAppearance() {
  toast.add({
    severity: 'success',
    summary: 'MizuUI',
    detail: 'Custom colour and icon working together.',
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
   Clear
   ========================================== */

function clearAll() {
  toast.clear()
}
</script>

<template>
  <!-- Toast Host -->
  <Toast />

  <!-- Introduction -->
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Toast
    </div>

    <h2>Toast</h2>

    <p>
      Toast displays lightweight notifications using MizuUI's
      signature frosted-glass appearance.
      Notifications appear in the top-right corner and can
      dismiss automatically or remain until manually closed.
    </p>

    <p>
      Use the useToast composable to display notifications
      from anywhere in your application.
      Toast supports severity defaults, optional MizuUI colours
      and custom icons.
    </p>
  </section>

  <!-- Severity -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Severity</h3>

      <p>
        Four severity levels are supported: success, info,
        warning and error.
        Each tints the frosted glass with its severity colour,
        together with a matching accent bar and icon.
      </p>

      <p>
        Each severity has its own default icon.
        Warning uses an exclamation triangle, while Error
        uses a circle containing an X.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Success"
        color="green"
        @click="showSuccess"
      />

      <Button
        label="Info"
        color="blue"
        @click="showInfo"
      />

      <Button
        label="Warning"
        color="amber"
        @click="showWarning"
      />

      <Button
        label="Error"
        color="red"
        @click="showError"
      />
    </div>
  </section>

  <!-- Custom Colours -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Custom Colours</h3>

      <p>
        Override the default severity colour using any
        existing MizuUI colour.
      </p>

      <p>
        The colour tints the frosted-glass body, accent bar
        and icon. Glass remains neutral, and Mizu uses a
        subtle tint of the signature brand gradient.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        v-for="color in colors"
        :key="color"
        :label="color"
        :color="color"
        @click="showColor(color)"
      />
    </div>
  </section>

  <!-- Custom Icons -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Custom Icons</h3>

      <p>
        Use the icon property to override the default
        severity icon with an icon from MizuUI's icon set.
      </p>

      <p>
        Icons inherit the notification's accent colour.
        When no custom icon is provided, the severity's
        default icon is displayed.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Save Icon"
        icon="mi mi-save"
        color="green"
        @click="showSaveIcon"
      />

      <Button
        label="Search Icon"
        icon="mi mi-search"
        color="blue"
        @click="showSearchIcon"
      />
    </div>
  </section>

  <!-- Custom Appearance -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Custom Appearance</h3>

      <p>
        Custom colours and icons can be combined.
        Both properties are optional and do not change
        the notification's severity or dismissal behaviour.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Mizu Toast"
        color="mizu"
        icon="mi mi-star"
        @click="showCustomAppearance"
      />
    </div>
  </section>

  <!-- Lifetime -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Lifetime</h3>

      <p>
        Notifications disappear automatically after 3 seconds
        unless a different lifetime is supplied.
      </p>

      <p>
        The life property is measured in milliseconds.
        Use 0 to keep a notification visible until dismissed.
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

  <!-- Multiple -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Multiple Notifications</h3>

      <p>
        Multiple notifications are stacked vertically in the
        top-right corner. Each notification maintains its own
        dismissal timer.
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

  <!-- Manual Dismissal -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Manual Dismissal</h3>

      <p>
        Every notification includes a close button.
        Closing a notification removes it immediately,
        regardless of its remaining lifetime.
      </p>

      <p>
        Persistent notifications remain visible until
        dismissed manually or cleared using toast.clear().
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Show Persistent Toast"
        color="purple"
        @click="showPersistent"
      />
    </div>
  </section>

  <!-- Usage -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Usage</h3>

      <p>
        Import useToast and call add() to display a notification.
        The Toast component must be mounted once in the
        application shell.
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

  <!-- Properties -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Notification Properties</h3>

      <p>
        Available options when calling toast.add().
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
            Optional MizuUI colour used to tint the notification.
            Defaults to the severity colour.
            </td>
          </tr>

          <tr>
            <td>icon</td>
            <td>String</td>
            <td>''</td>
            <td>
              Optional MizuUI icon.
              Defaults to the severity icon.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>