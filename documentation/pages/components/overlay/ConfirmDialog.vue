<script setup>
import { ref } from 'vue'
import {
  Button,
  ConfirmDialog,
} from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - ConfirmDialog Documentation
   ========================================== */

/* ==========================================
   Interactive State
   ========================================== */

const basicVisible = ref(false)
const deleteVisible = ref(false)
const customVisible = ref(false)
const loadingVisible = ref(false)
const loading = ref(false)

const colourVisible = ref(false)
const selectedColour = ref('mizu')

const lastAction = ref('No confirmation made yet')

let loadingTimer = null

/* ==========================================
   MizuUI Colours
   ========================================== */

const colours = [
  { label: 'Mizu', value: 'mizu' },
  { label: 'Blue', value: 'blue' },
  { label: 'Green', value: 'green' },
  { label: 'Red', value: 'red' },
  { label: 'Amber', value: 'amber' },
  { label: 'Cyan', value: 'cyan' },
  { label: 'Purple', value: 'purple' },
  { label: 'Gray', value: 'gray' },
  { label: 'Black', value: 'black' },
  { label: 'White', value: 'white' },
  { label: 'Pink', value: 'pink' },
]

/* ==========================================
   Actions
   ========================================== */

function handleConfirm(action) {
  lastAction.value = `Confirmed: ${action}`
}

function handleCancel(action) {
  lastAction.value = `Cancelled: ${action}`
}

function openColour(colour) {
  selectedColour.value = colour
  colourVisible.value = true
}

/* ==========================================
   Loading Example
   ========================================== */

function simulateAsyncConfirm() {
  if (loading.value) return

  loading.value = true
  lastAction.value = 'Processing confirmation...'

  clearTimeout(loadingTimer)

  loadingTimer = setTimeout(() => {
    loading.value = false
    loadingVisible.value = false
    lastAction.value = 'Confirmed: Async operation completed'
    loadingTimer = null
  }, 1800)
}

/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { ConfirmDialog, Button } from '@mizuui/mizu-vue'

const visible = ref(false)

function handleConfirm() {
  console.log('Confirmed')
}
<\/script>

<template>
  <Button
    label="Open confirmation"
    @click="visible = true"
  />

  <ConfirmDialog
    v-model:visible="visible"
    title="Confirm action"
    message="Are you sure you want to continue?"
    @confirm="handleConfirm"
  />
</template>`

const basicCode = `<ConfirmDialog
  v-model:visible="visible"
  title="Confirm action"
  message="Are you sure you want to continue?"
  confirm-label="Continue"
  cancel-label="Cancel"
/>`

const deleteCode = `<ConfirmDialog
  v-model:visible="visible"
  title="Delete deployment?"
  message="This action cannot be undone."
  confirm-label="Delete"
  color="red"
  icon="exclamation-triangle"
  @confirm="deleteDeployment"
/>`

const colourCode = `<ConfirmDialog
  v-model:visible="visible"
  title="Confirm action"
  message="Continue with this action?"
  color="purple"
/>`

const customCode = `<ConfirmDialog
  v-model:visible="visible"
  title="Publish changes?"
  confirm-label="Publish"
  color="green"
>
  <p>
    Your changes will become visible
    to everyone with access.
  </p>
</ConfirmDialog>`

const loadingCode = `<ConfirmDialog
  v-model:visible="visible"
  title="Save changes?"
  message="Your changes will be saved."
  :loading="saving"
  :close-on-confirm="false"
  @confirm="saveChanges"
/>`

const eventsCode = `<ConfirmDialog
  v-model:visible="visible"
  @confirm="handleConfirm"
  @cancel="handleCancel"
  @show="handleShow"
  @hide="handleHide"
/>`
</script>

<template>
  <Documentation title="ConfirmDialog">
    <template #description>
      <p>
        Ask users to confirm important actions
        before they are performed.
      </p>

      <p>
        ConfirmDialog builds on MizuUI's Dialog
        component and provides configurable
        confirmation buttons, colours, icons,
        loading states and custom content.
      </p>

      <p>
        Use ConfirmDialog for destructive actions,
        irreversible operations and decisions
        that require explicit acknowledgement.
      </p>
    </template>

    <template #examples>
      <!-- ======================================
           Usage
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Usage</h3>

          <p>
            Import ConfirmDialog and control its
            visibility using v-model:visible.
          </p>

          <p>
            Listen for the confirm event to perform
            the requested action.
          </p>
        </div>

        <pre class="docs-confirm-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Default
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Default</h3>

          <p>
            The default confirmation uses MizuUI's
            accent colour and provides Confirm
            and Cancel actions.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Open Confirmation"
            color="mizu"
            @click="basicVisible = true"
          />

          <ConfirmDialog
            v-model:visible="basicVisible"
            title="Confirm action"
            message="Are you sure you want to continue?"
            confirm-label="Continue"
            @confirm="handleConfirm('Continue')"
            @cancel="handleCancel('Continue')"
          />
        </div>

        <pre class="docs-confirm-code"><code>{{ basicCode }}</code></pre>
      </section>

      <!-- ======================================
           Destructive Confirmation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Destructive Confirmation</h3>

          <p>
            Use the red colour and a warning icon
            for destructive or irreversible actions.
          </p>

          <p>
            Clearly describe the consequences
            before the user confirms.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Delete Deployment"
            color="red"
            @click="deleteVisible = true"
          />

          <ConfirmDialog
            v-model:visible="deleteVisible"
            title="Delete deployment?"
            message="This will permanently delete the deployment. This action cannot be undone."
            confirm-label="Delete"
            color="red"
            icon="exclamation-triangle"
            @confirm="handleConfirm('Delete deployment')"
            @cancel="handleCancel('Delete deployment')"
          />
        </div>

        <pre class="docs-confirm-code"><code>{{ deleteCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            ConfirmDialog supports all eleven
            official MizuUI colours.
          </p>

          <p>
            The selected colour controls the
            confirmation button and optional icon.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-confirm-colours">
            <Button
              v-for="colour in colours"
              :key="colour.value"
              :label="colour.label"
              :color="colour.value"
              @click="openColour(colour.value)"
            />
          </div>

          <ConfirmDialog
            v-model:visible="colourVisible"
            title="Confirm action"
            message="Continue with the selected colour?"
            :color="selectedColour"
            confirm-label="Continue"
            @confirm="handleConfirm(`${selectedColour} confirmation`)"
            @cancel="handleCancel(`${selectedColour} confirmation`)"
          />
        </div>

        <pre class="docs-confirm-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Custom Content
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Content</h3>

          <p>
            Use the default slot to provide custom
            confirmation content instead of the
            message property.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Publish Changes"
            color="green"
            @click="customVisible = true"
          />

          <ConfirmDialog
            v-model:visible="customVisible"
            title="Publish changes?"
            confirm-label="Publish"
            color="green"
            @confirm="handleConfirm('Publish changes')"
            @cancel="handleCancel('Publish changes')"
          >
            <p>
              Your changes will become visible
              to everyone with access.
            </p>

            <p class="docs-confirm-muted">
              You can make further changes after publishing.
            </p>
          </ConfirmDialog>
        </div>

        <pre class="docs-confirm-code"><code>{{ customCode }}</code></pre>
      </section>

      <!-- ======================================
           Loading
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Loading</h3>

          <p>
            Use loading to disable confirmation
            controls while an asynchronous
            operation is in progress.
          </p>

          <p>
            Set closeOnConfirm to false so the
            dialog remains open until the
            operation succeeds.
          </p>
        </div>

        <div class="docs-preview">
          <Button
            label="Save Changes"
            color="blue"
            @click="loadingVisible = true"
          />

          <ConfirmDialog
            v-model:visible="loadingVisible"
            title="Save changes?"
            message="Your changes will be saved."
            confirm-label="Save"
            color="blue"
            :loading="loading"
            :close-on-confirm="false"
            @confirm="simulateAsyncConfirm"
            @cancel="handleCancel('Save changes')"
          />
        </div>

        <pre class="docs-confirm-code"><code>{{ loadingCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            Interact with the examples above to
            see the latest confirmation or
            cancellation event.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-confirm-status"
            role="status"
            aria-live="polite"
          >
            {{ lastAction }}
          </span>
        </div>
      </section>
    </template>

    <template #api>
      <!-- ======================================
           Properties
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for ConfirmDialog.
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
                <td>visible</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Controls dialog visibility</td>
              </tr>

              <tr>
                <td>title</td>
                <td>String</td>
                <td>Confirm action</td>
                <td>Dialog heading</td>
              </tr>

              <tr>
                <td>message</td>
                <td>String</td>
                <td>''</td>
                <td>Confirmation message</td>
              </tr>

              <tr>
                <td>confirmLabel</td>
                <td>String</td>
                <td>Confirm</td>
                <td>Confirmation button label</td>
              </tr>

              <tr>
                <td>cancelLabel</td>
                <td>String</td>
                <td>Cancel</td>
                <td>Cancellation button label</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>mizu</td>
                <td>
                  mizu, blue, green, red, amber, cyan,
                  purple, gray, black, white or pink
                </td>
              </tr>

              <tr>
                <td>icon</td>
                <td>String</td>
                <td>''</td>
                <td>Optional icon name</td>
              </tr>

              <tr>
                <td>loading</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables actions while processing</td>
              </tr>

              <tr>
                <td>closable</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Allows dismissal using Escape or close button</td>
              </tr>

              <tr>
                <td>dismissableMask</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Allows backdrop dismissal</td>
              </tr>

              <tr>
                <td>closeOnConfirm</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Closes after confirmation when enabled</td>
              </tr>

              <tr>
                <td>width</td>
                <td>String</td>
                <td>26rem</td>
                <td>Dialog width</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Events
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>

          <p>
            ConfirmDialog emits the following events.
          </p>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Payload</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>update:visible</td>
                <td>Boolean</td>
                <td>Emitted when visibility changes</td>
              </tr>

              <tr>
                <td>confirm</td>
                <td>None</td>
                <td>Emitted when Confirm is clicked</td>
              </tr>

              <tr>
                <td>cancel</td>
                <td>None</td>
                <td>Emitted when Cancel or dismissal is requested</td>
              </tr>

              <tr>
                <td>show</td>
                <td>None</td>
                <td>Emitted when the dialog opens</td>
              </tr>

              <tr>
                <td>hide</td>
                <td>None</td>
                <td>Emitted after the dialog closes</td>
              </tr>
            </tbody>
          </table>
        </div>

        <pre class="docs-confirm-code"><code>{{ eventsCode }}</code></pre>
      </section>
    </template>

    <template #accessibility>
      <!-- ======================================
           Accessibility
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            ConfirmDialog inherits the accessibility
            behaviour of the Dialog component.
          </p>

          <ul class="docs-confirm-list">
            <li>
              Uses the native dialog element
              and modal focus behaviour.
            </li>

            <li>
              Provides a visible title and
              accessible dialog label.
            </li>

            <li>
              Supports Escape to cancel
              when closable is enabled.
            </li>

            <li>
              Prevents backdrop dismissal
              by default.
            </li>

            <li>
              Disables actions during loading
              to prevent duplicate confirmation.
            </li>

            <li>
              Respects reduced-motion preferences.
            </li>
          </ul>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
/* ==========================================
   MizuUI - ConfirmDialog Documentation
   ========================================== */

/* ==========================================
   Introduction
   ========================================== */

.docs-intro {
  margin-bottom: 3rem;
}

.docs-intro > * + * {
  margin-top: 1rem;
}

/* ==========================================
   Section Spacing
   ========================================== */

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
   Preview Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}

.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}

.docs-section > .docs-confirm-code {
  margin-top: 1.5rem;
}

/* ==========================================
   Colours
   ========================================== */

.docs-confirm-colours {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  width: 100%;
}

/* ==========================================
   Custom Content
   ========================================== */

.docs-confirm-muted {
  margin-top: 0.75rem;

  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);
}

/* ==========================================
   Interaction
   ========================================== */

.docs-confirm-status {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Accessibility
   ========================================== */

.docs-confirm-list {
  margin: 0;
  padding-left: 1.5rem;

  color: var(--mizu-text);
  line-height: 1.75;
}

.docs-confirm-list li + li {
  margin-top: 0.5rem;
}

/* ==========================================
   Code Examples
   ========================================== */

.docs-confirm-code {
  display: block;

  width: 100%;
  margin: 0;
  padding: 1rem 1.25rem;

  overflow-x: auto;
  box-sizing: border-box;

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

.docs-confirm-code code {
  font: inherit;
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 640px) {
  .docs-intro {
    margin-bottom: 2rem;
  }

  .docs-section + .docs-section {
    margin-top: 2.5rem;
  }

  .docs-section-heading {
    margin-bottom: 1.25rem;
  }

  .docs-confirm-colours {
    gap: 0.5rem;
  }

  .docs-confirm-code {
    padding: 0.875rem 1rem;
  }
}
</style>