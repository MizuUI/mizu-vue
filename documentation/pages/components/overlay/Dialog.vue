<script setup>
import { ref } from 'vue'
import { Button, Dialog } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
const showDialog = ref(false)
const showFixedDialog = ref(false)
</script>

<template>
  <Documentation title="Dialog">
    <template #description>
      <p>
        A modal dialog featuring MizuUI's signature frosted-glass
        appearance, smooth opening and closing animations,
        and configurable dismissal behaviour.
      </p>
    </template>

    <template #examples>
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

    <template #api>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>
          <p>Available properties for the Dialog component.</p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr><th>Property</th><th>Type</th><th>Default</th><th>Description</th></tr>
            </thead>

            <tbody>
            <tr>
              <td>visible</td>
              <td>Boolean</td>
              <td>false</td>
              <td>Whether the dialog is open (v-model:visible)</td>
            </tr>
            <tr>
              <td>title</td>
              <td>String</td>
              <td>''</td>
              <td>Title shown in the header</td>
            </tr>
            <tr>
              <td>closable</td>
              <td>Boolean</td>
              <td>true</td>
              <td>Allow closing with Escape and the close button</td>
            </tr>
            <tr>
              <td>dismissable-mask</td>
              <td>Boolean</td>
              <td>true</td>
              <td>Allow closing by clicking the backdrop</td>
            </tr>
            <tr>
              <td>width</td>
              <td>String</td>
              <td>'32rem'</td>
              <td>Dialog width (any CSS length)</td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>
          <p>Events emitted by the Dialog component.</p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr><th>Event</th><th>Description</th></tr>
            </thead>

            <tbody>
            <tr>
              <td>update:visible</td>
              <td>Emitted with false when the dialog requests to close</td>
            </tr>
            <tr>
              <td>show</td>
              <td>Emitted after the dialog opens</td>
            </tr>
            <tr>
              <td>hide</td>
              <td>Emitted after the dialog closes</td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Slots</h3>
          <p>Slots available on the Dialog component.</p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr><th>Slot</th><th>Description</th></tr>
            </thead>

            <tbody>
            <tr>
              <td>default</td>
              <td>Dialog content</td>
            </tr>
            <tr>
              <td>header</td>
              <td>Replaces the title text in the header</td>
            </tr>
            <tr>
              <td>footer</td>
              <td>Footer actions</td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>
