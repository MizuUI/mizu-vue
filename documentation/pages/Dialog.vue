<script setup>
import { ref } from 'vue'
import { Button, Dialog } from '../../src/index.js'

const showDialog = ref(false)
const showFixedDialog = ref(false)
</script>

<template>
  <section class="docs-intro">
    <div class="docs-breadcrumb">
      Components / Dialog
    </div>

    <h2>Dialog</h2>

    <p>
      A modal dialog featuring MizuUI's signature frosted-glass
      appearance, smooth opening and closing animations,
      and configurable dismissal behaviour.
    </p>
  </section>

  <!-- Default -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Default</h3>
      <p>
        The background is softly blurred while the dialog
        remains clear and readable.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Open Dialog"
        color="blue"
        @click="showDialog = true"
      />
    </div>
  </section>

  <!-- Animations -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Animations</h3>

      <p>
        Dialogs smoothly fade and scale into view.
        Closing uses a shorter exit animation, while the
        frosted backdrop fades independently.
        Animations automatically respect reduced-motion preferences.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Preview Animation"
        icon="mi mi-external-link"
        color="mizu"
        variant="solid"
        @click="showDialog = true"
      />
    </div>
  </section>

  <!-- Non-closable -->
  <section class="docs-section">
    <div class="docs-section-heading">
      <h3>Controlled Closing</h3>
      <p>
        Prevent closing via Escape or the backdrop.
        The dialog must be closed using an explicit action.
      </p>
    </div>

    <div class="docs-preview">
      <Button
        label="Open Controlled Dialog"
        color="purple"
        @click="showFixedDialog = true"
      />
    </div>
  </section>

  <!-- Default dialog -->
  <Dialog
    v-model:visible="showDialog"
    title="Customer Details"
  >
    <p>
      This is a MizuUI glass dialog with a frosted backdrop.
    </p>

    <template #footer>
      <Button
        label="Cancel"
        @click="showDialog = false"
      />

      <Button
        label="Save Changes"
        color="blue"
        @click="showDialog = false"
      />
    </template>
  </Dialog>

  <!-- Controlled dialog -->
  <Dialog
    v-model:visible="showFixedDialog"
    title="Important Information"
    :closable="false"
    :dismissable-mask="false"
  >
    <p>
      This dialog cannot be dismissed by clicking outside
      or pressing Escape.
    </p>

    <template #footer>
      <Button
        label="Continue"
        color="purple"
        @click="showFixedDialog = false"
      />
    </template>
  </Dialog>
</template>