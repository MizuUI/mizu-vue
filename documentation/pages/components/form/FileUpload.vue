<script setup>
import { ref } from 'vue'
import { FileUpload, Button } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'


/* ==========================================
   MizuUI - FileUpload Documentation
   ========================================== */


/* ==========================================
   Interactive Examples
   ========================================== */

const basicFiles = ref([])
const advancedFiles = ref([])
const multipleFiles = ref([])
const validatedFiles = ref([])
const manualFiles = ref([])
const automaticFiles = ref([])
const solidFiles = ref([])
const glassFiles = ref([])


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
   Simulated Upload

   Demonstrates progress without sending
   files to a server.

   Each upload takes approximately 3 seconds.

   Supports cancellation through AbortSignal.
   ========================================== */

function simulateUpload(file, { onProgress, signal }) {
  return new Promise((resolve, reject) => {
    const duration = 3000
    const interval = 100
    const steps = duration / interval

    let currentStep = 0
    let settled = false
    let timer = null

    function cleanup() {
      if (timer !== null) {
        clearInterval(timer)
        timer = null
      }

      signal.removeEventListener('abort', abort)
    }

    function finish(callback) {
      if (settled) return

      settled = true
      cleanup()
      callback()
    }

    function abort() {
      finish(() => {
        reject(
          new DOMException(
            'Upload cancelled',
            'AbortError'
          )
        )
      })
    }

    if (signal.aborted) {
      abort()
      return
    }

    signal.addEventListener(
      'abort',
      abort,
      { once: true }
    )

    timer = setInterval(() => {
      if (settled) return

      currentStep += 1

      const percentage = Math.min(
        1,
        currentStep / steps
      )

      const loaded = Math.round(
        file.size * percentage
      )

      onProgress(
        loaded,
        file.size || 1
      )

      if (percentage >= 1) {
        finish(() => {
          resolve({
            success: true,
            filename: file.name,
            simulated: true,
          })
        })
      }
    }, interval)
  })
}


/* ==========================================
   Retry Demonstration

   The first attempt for each file fails.
   Subsequent attempts succeed.

   No network requests are made.
   ========================================== */

const retryAttempts = new WeakMap()


async function simulateRetry(file, context) {
  const attempts = retryAttempts.get(file) || 0

  retryAttempts.set(file, attempts + 1)

  await simulateUpload(file, context)

  if (attempts === 0) {
    throw new Error(
      'Simulated upload failure. Please retry.'
    )
  }

  return {
    success: true,
    filename: file.name,
    simulated: true,
  }
}


/* ==========================================
   Interaction
   ========================================== */

const lastAction = ref('No file interaction yet')


function handleSelect(event) {
  const count = event.files.length

  if (!count && event.rejected?.length) {
    lastAction.value =
      `${event.rejected.length} files rejected`

    return
  }

  lastAction.value =
    `${count} ${count === 1 ? 'file' : 'files'} selected`
}


function handleRemove(event) {
  lastAction.value =
    `${event.file.name} removed`
}


function handleProgress(event) {
  lastAction.value =
    `${event.file.name}: ${event.percent}%`
}


function handleUpload(event) {
  lastAction.value =
    `${event.file.name} uploaded successfully (simulation)`
}


function handleError(event) {
  lastAction.value =
    `${event.file.name}: ${event.error?.message || 'Upload failed'}`
}


function handleClear() {
  lastAction.value = 'File selection cleared'
}


function handleComplete(event) {
  const successful = event.files.length
  const failed = event.failed.length

  lastAction.value =
    `Batch complete: ${successful} successful, ${failed} failed`
}


/* ==========================================
   Programmatic Control
   ========================================== */

const uploaderRef = ref(null)


function chooseFiles() {
  uploaderRef.value?.choose()
}


function startUpload() {
  uploaderRef.value?.upload()
}


function clearFiles() {
  uploaderRef.value?.clear()
}


function cancelUploads() {
  uploaderRef.value?.cancelAll()
}


/* ==========================================
   Code Examples
   ========================================== */

const usageCode = `<script setup>
import { ref } from 'vue'
import { FileUpload } from '@mizuui/mizu-vue'

const files = ref([])

async function uploadFile(file, { onProgress, signal }) {
  // Implement your application's upload request.
  // Call onProgress(loadedBytes, totalBytes).
  // Respect signal for cancellation.
}
<\/script>

<template>
  <FileUpload
    v-model="files"
    :upload-handler="uploadFile"
  />
</template>`


const basicCode = `<FileUpload
  v-model="files"
  mode="basic"
  :upload-handler="uploadFile"
/>`


const advancedCode = `<FileUpload
  v-model="files"
  mode="advanced"
  multiple
  :upload-handler="uploadFile"
/>`


const multipleCode = `<FileUpload
  v-model="files"
  multiple
  :upload-handler="uploadFile"
/>`


const glassCode = `<FileUpload
  variant="glass"
  multiple
  :upload-handler="uploadFile"
/>`


const solidCode = `<FileUpload
  variant="solid"
  multiple
  :upload-handler="uploadFile"
/>`


const colourCode = `<FileUpload
  mode="basic"
  color="blue"
  :upload-handler="uploadFile"
/>`


const validationCode = `<FileUpload
  v-model="files"
  multiple
  accept=".pdf,.xlsx,image/*"
  :max-file-size="10485760"
  :file-limit="5"
  :upload-handler="uploadFile"
/>`


const manualCode = `<FileUpload
  v-model="files"
  multiple
  :upload-handler="uploadFile"
/>`


const automaticCode = `<FileUpload
  v-model="files"
  multiple
  auto
  :upload-handler="uploadFile"
/>`


const retryCode = `<FileUpload
  multiple
  :upload-handler="uploadFile"
/>`


const navigationCode = `<script setup>
import { ref } from 'vue'

const uploader = ref(null)
<\/script>

<template>
  <FileUpload
    ref="uploader"
    :upload-handler="uploadFile"
  />

  <button @click="uploader?.choose()">
    Choose
  </button>

  <button @click="uploader?.upload()">
    Upload
  </button>

  <button @click="uploader?.cancelAll()">
    Cancel
  </button>

  <button @click="uploader?.clear()">
    Clear
  </button>
</template>`


const simulationCode = `function simulateUpload(file, { onProgress, signal }) {
  return new Promise((resolve, reject) => {
    const steps = 30
    let current = 0

    let timer

    function abort() {
      clearInterval(timer)
      reject(new DOMException('Cancelled', 'AbortError'))
    }

    if (signal.aborted) {
      abort()
      return
    }

    signal.addEventListener('abort', abort, { once: true })

    timer = setInterval(() => {
      current += 1

      const loaded = Math.round(
        file.size * (current / steps)
      )

      onProgress(loaded, file.size || 1)

      if (current >= steps) {
        clearInterval(timer)
        signal.removeEventListener('abort', abort)
        resolve({ success: true })
      }
    }, 100)
  })
}`


const handlerCode = `async function uploadFile(
  file,
  { onProgress, signal }
) {
  // Upload the file using your application API.
  //
  // Report uploaded bytes:
  // onProgress(uploadedBytes, totalBytes)
  //
  // Use signal to support cancellation.
  //
  // Resolve when the upload succeeds.
  // Throw an error when the upload fails.
}`


const xhrCode = `function uploadFile(file, { onProgress, signal }) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    const formData = new FormData()

    formData.append('file', file)

    xhr.open('POST', '/api/files')

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        onProgress(event.loaded, event.total)
      }
    })

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response)
      } else {
        reject(new Error('Upload failed'))
      }
    })

    xhr.addEventListener('error', () => {
      reject(new Error('Network error'))
    })

    xhr.addEventListener('abort', () => {
      reject(
        new DOMException('Cancelled', 'AbortError')
      )
    })

    if (signal.aborted) {
      xhr.abort()
      return
    }

    signal.addEventListener(
      'abort',
      () => xhr.abort(),
      { once: true }
    )

    xhr.send(formData)
  })
}`
</script>


<template>
  <Documentation title="FileUpload">
    <template #description>
      <p>
        Select and upload files using MizuUI's
        lightweight FileUpload component.
      </p>

      <p>
        FileUpload supports a compact file picker
        and an advanced frosted-glass
        drag-and-drop experience.
      </p>

      <p>
        Both modes support uploading, progress
        tracking, cancellation and retry.
      </p>

      <p>
        All interactive examples on this page use
        simulated uploads. No files are transmitted
        to a server.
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
            Import FileUpload from MizuUI and use
            v-model to access the selected files.
          </p>

          <p>
            Supply an uploadHandler function to
            perform uploads. Advanced mode is the default.
          </p>

          <p>
            The application controls where files
            are uploaded, while FileUpload handles
            selection, validation and progress.
          </p>
        </div>

        <pre class="docs-upload-code"><code>{{ usageCode }}</code></pre>
      </section>

      <!-- ======================================
           Basic
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic</h3>

          <p>
            Basic mode provides a compact file picker
            using the existing MizuUI Button component.
          </p>

          <p>
            Select a file and click Upload to start
            the simulated upload.
          </p>

          <p>
            ProgressBar appears beneath the file
            controls and displays the upload progress.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              v-model="basicFiles"
              mode="basic"
              :upload-handler="simulateUpload"
              @select="handleSelect"
              @progress="handleProgress"
              @upload="handleUpload"
              @error="handleError"
              @clear="handleClear"
            />

            <span class="docs-upload-detail">
              {{ basicFiles.length }}
              {{ basicFiles.length === 1 ? 'file' : 'files' }}
              selected
            </span>
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ basicCode }}</code></pre>
      </section>

      <!-- ======================================
           Advanced
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Advanced</h3>

          <p>
            Advanced mode provides a frosted-glass
            drag-and-drop area with a file list.
          </p>

          <p>
            Drag files into the drop zone or click
            Choose files to open the native picker.
          </p>

          <p>
            Once files are selected, click Upload
            to start the simulation.
          </p>

          <p>
            Each file displays its own progress
            indicator using MizuUI ProgressBar.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              v-model="advancedFiles"
              mode="advanced"
              multiple
              :upload-handler="simulateUpload"
              @select="handleSelect"
              @remove="handleRemove"
              @upload="handleUpload"
              @error="handleError"
              @clear="handleClear"
            />
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ advancedCode }}</code></pre>
      </section>

      <!-- ======================================
           Multiple Files
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Files</h3>

          <p>
            Enable multiple to select more than
            one file at a time.
          </p>

          <p>
            Each selected file appears with its name,
            size and optional image thumbnail.
          </p>

          <p>
            Click Upload to simulate uploading
            all pending files simultaneously.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              v-model="multipleFiles"
              multiple
              :upload-handler="simulateUpload"
            />

            <span class="docs-upload-detail">
              {{ multipleFiles.length }}
              {{ multipleFiles.length === 1 ? 'file' : 'files' }}
              selected
            </span>
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ multipleCode }}</code></pre>
      </section>

      <!-- ======================================
           Variants
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Variants</h3>

          <p>
            Choose between Glass and Solid.
          </p>

          <p>
            Glass uses MizuUI's shared frosted material.
            Solid uses a standard surface without
            the frosted-glass treatment.
          </p>

          <p>
            Both variants support the same upload
            functionality.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-stack">
            <div class="docs-upload-example">
              <h4>Glass</h4>

              <FileUpload
                v-model="glassFiles"
                variant="glass"
                multiple
                :upload-handler="simulateUpload"
              />
            </div>

            <div class="docs-upload-example">
              <h4>Solid</h4>

              <FileUpload
                v-model="solidFiles"
                variant="solid"
                multiple
                :upload-handler="simulateUpload"
              />
            </div>
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ glassCode }}</code></pre>

        <pre class="docs-upload-code"><code>{{ solidCode }}</code></pre>
      </section>

      <!-- ======================================
           Colours
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            FileUpload supports all eleven MizuUI
            colour tokens.
          </p>

          <p>
            The selected colour controls the Choose
            button, drag-over accents and progress bar.
          </p>

          <p>
            Select a file in any example to test
            the compact upload experience.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-colour-grid">
            <div
              v-for="colour in colours"
              :key="colour.value"
              class="docs-upload-colour"
            >
              <h4>{{ colour.label }}</h4>

              <FileUpload
                mode="basic"
                :color="colour.value"
                :upload-handler="simulateUpload"
              />
            </div>
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ colourCode }}</code></pre>
      </section>

      <!-- ======================================
           Validation
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Validation</h3>

          <p>
            Restrict selected files using accept,
            maxFileSize and fileLimit.
          </p>

          <p>
            Maximum file size is measured in bytes.
            This example allows PDF, Excel and image
            files up to 10 MiB each, with a maximum
            of five files.
          </p>

          <p>
            Invalid files are rejected with a
            descriptive error message.
          </p>

          <p>
            Accepted files can be uploaded using
            the simulated handler.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              v-model="validatedFiles"
              multiple
              accept=".pdf,.xlsx,image/*"
              :max-file-size="10485760"
              :file-limit="5"
              :upload-handler="simulateUpload"
            />
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ validationCode }}</code></pre>
      </section>

      <!-- ======================================
           Manual Upload
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Manual Upload</h3>

          <p>
            Supply uploadHandler to connect FileUpload
            to your application's upload logic.
          </p>

          <p>
            When auto is false, selected files remain
            pending until Upload is clicked.
          </p>

          <p>
            This example simulates a three-second
            upload without sending files to a server.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              v-model="manualFiles"
              multiple
              :upload-handler="simulateUpload"
              @select="handleSelect"
              @progress="handleProgress"
              @upload="handleUpload"
              @error="handleError"
              @complete="handleComplete"
              @clear="handleClear"
            />
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ manualCode }}</code></pre>
      </section>

      <!-- ======================================
           Automatic Upload
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Automatic Upload</h3>

          <p>
            Enable auto to begin uploading files
            immediately after selection.
          </p>

          <p>
            No manual Upload button is required.
          </p>

          <p>
            Each file displays its own progress
            indicator while uploading.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              v-model="automaticFiles"
              multiple
              auto
              :upload-handler="simulateUpload"
            />
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ automaticCode }}</code></pre>
      </section>

      <!-- ======================================
           Cancellation and Retry
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Cancellation and Retry</h3>

          <p>
            Active uploads can be cancelled without
            removing the selected file.
          </p>

          <p>
            Cancelled files return to Pending and
            can be uploaded again.
          </p>

          <p>
            Failed uploads display a Retry button.
            This example deliberately fails on
            the first attempt for each file.
          </p>

          <p>
            Select a file, click Upload, then click
            Retry after the simulated failure.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              multiple
              :upload-handler="simulateRetry"
              @error="handleError"
              @upload="handleUpload"
            />
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ retryCode }}</code></pre>
      </section>

      <!-- ======================================
           Simulated Upload Handler
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Simulated Upload Handler</h3>

          <p>
            The documentation uses a simulated upload
            handler to demonstrate progress without
            contacting a server.
          </p>

          <p>
            It reports uploaded bytes every 100 milliseconds
            and completes after approximately three seconds.
          </p>

          <p>
            The handler also supports cancellation
            through AbortSignal.
          </p>
        </div>

        <pre class="docs-upload-code"><code>{{ simulationCode }}</code></pre>
      </section>

      <!-- ======================================
           Upload Handler
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Upload Handler</h3>

          <p>
            FileUpload does not make HTTP requests
            automatically.
          </p>

          <p>
            The consuming application supplies an
            uploadHandler function.
          </p>

          <p>
            The handler receives the File object,
            a progress callback and an AbortSignal.
          </p>

          <p>
            Report uploaded bytes through onProgress.
            Resolve when uploading succeeds or
            reject when uploading fails.
          </p>
        </div>

        <pre class="docs-upload-code"><code>{{ handlerCode }}</code></pre>
      </section>

      <!-- ======================================
           XMLHttpRequest Example
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>XMLHttpRequest Example</h3>

          <p>
            XMLHttpRequest supports upload progress
            events, making it suitable for applications
            requiring accurate byte-level progress.
          </p>

          <p>
            The example below demonstrates uploading
            a file to an application endpoint.
          </p>

          <p>
            Replace /api/files with your application's
            upload endpoint.
          </p>
        </div>

        <pre class="docs-upload-code"><code>{{ xhrCode }}</code></pre>
      </section>

      <!-- ======================================
           Programmatic Control
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Programmatic Control</h3>

          <p>
            FileUpload exposes choose, upload, clear
            and cancelAll methods.
          </p>

          <p>
            Use a Vue template ref to call these
            methods from application logic.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-upload-feature">
            <FileUpload
              ref="uploaderRef"
              :upload-handler="simulateUpload"
            />

            <div class="docs-upload-actions">
              <Button
                label="Choose"
                color="mizu"
                @click="chooseFiles"
              />

              <Button
                label="Upload"
                color="green"
                @click="startUpload"
              />

              <Button
                label="Cancel"
                color="gray"
                variant="outlined"
                @click="cancelUploads"
              />

              <Button
                label="Clear"
                color="gray"
                @click="clearFiles"
              />
            </div>
          </div>
        </div>

        <pre class="docs-upload-code"><code>{{ navigationCode }}</code></pre>
      </section>

      <!-- ======================================
           Interaction
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Interaction</h3>

          <p>
            FileUpload emits events when files are
            selected, removed, uploaded or cleared.
          </p>

          <p>
            Interact with the examples above to
            see the latest event.
          </p>
        </div>

        <div class="docs-preview">
          <span
            class="docs-interaction"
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
            Available properties for FileUpload.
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
                <td>modelValue</td>
                <td>Array</td>
                <td>undefined</td>
                <td>Selected File objects through v-model</td>
              </tr>

              <tr>
                <td>mode</td>
                <td>String</td>
                <td>advanced</td>
                <td>basic or advanced</td>
              </tr>

              <tr>
                <td>variant</td>
                <td>String</td>
                <td>glass</td>
                <td>glass or solid</td>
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
                <td>multiple</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Allows multiple files to be selected</td>
              </tr>

              <tr>
                <td>accept</td>
                <td>String</td>
                <td>''</td>
                <td>Accepted file types or extensions</td>
              </tr>

              <tr>
                <td>disabled</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Disables file selection and upload actions</td>
              </tr>

              <tr>
                <td>maxFileSize</td>
                <td>Number</td>
                <td>null</td>
                <td>Maximum file size in bytes</td>
              </tr>

              <tr>
                <td>fileLimit</td>
                <td>Number</td>
                <td>null</td>
                <td>Maximum number of selected files</td>
              </tr>

              <tr>
                <td>auto</td>
                <td>Boolean</td>
                <td>false</td>
                <td>Uploads immediately after selection in either mode</td>
              </tr>

              <tr>
                <td>uploadHandler</td>
                <td>Function</td>
                <td>null</td>
                <td>Application-provided asynchronous upload function</td>
              </tr>

              <tr>
                <td>showPreview</td>
                <td>Boolean</td>
                <td>true</td>
                <td>Displays image thumbnails in advanced mode</td>
              </tr>

              <tr>
                <td>chooseLabel</td>
                <td>String</td>
                <td>''</td>
                <td>Custom choose button text</td>
              </tr>

              <tr>
                <td>uploadLabel</td>
                <td>String</td>
                <td>Upload</td>
                <td>Custom upload button text</td>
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
            FileUpload emits the following events.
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
                <td>update:modelValue</td>
                <td>File[]</td>
                <td>Emitted when the selected files change</td>
              </tr>

              <tr>
                <td>select</td>
                <td>Object</td>
                <td>Contains accepted and rejected files</td>
              </tr>

              <tr>
                <td>remove</td>
                <td>Object</td>
                <td>Contains the removed file</td>
              </tr>

              <tr>
                <td>clear</td>
                <td>None</td>
                <td>Emitted when all files are cleared</td>
              </tr>

              <tr>
                <td>progress</td>
                <td>Object</td>
                <td>Contains file, loaded bytes, total bytes and percentage</td>
              </tr>

              <tr>
                <td>upload</td>
                <td>Object</td>
                <td>Contains the uploaded file and handler result</td>
              </tr>

              <tr>
                <td>error</td>
                <td>Object</td>
                <td>Contains the failed file and error</td>
              </tr>

              <tr>
                <td>complete</td>
                <td>Object</td>
                <td>Contains successful and failed files from the upload batch</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ======================================
           Methods
           ====================================== -->

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Methods</h3>

          <p>
            Access these methods using a Vue template ref.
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
                <td>choose()</td>
                <td>Opens the native file picker</td>
              </tr>

              <tr>
                <td>upload()</td>
                <td>Uploads pending and failed files using uploadHandler</td>
              </tr>

              <tr>
                <td>cancelAll()</td>
                <td>Cancels active uploads and returns them to Pending</td>
              </tr>

              <tr>
                <td>clear()</td>
                <td>Removes all files and cancels active uploads</td>
              </tr>
            </tbody>
          </table>
        </div>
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
            FileUpload uses native file inputs
            and accessible MizuUI buttons.
          </p>

          <p>
            Files can be selected using the keyboard
            without requiring drag and drop.
          </p>

          <p>
            File removal and retry buttons provide
            descriptive accessible labels.
          </p>

          <p>
            Status changes are announced through
            an aria-live region.
          </p>

          <p>
            ProgressBar exposes upload progress
            to assistive technologies.
          </p>

          <p>
            Animations respect reduced-motion
            preferences.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>


<style scoped>
/* ==========================================
   MizuUI - FileUpload Documentation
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
   Preview and Table Spacing
   ========================================== */

.docs-section > .docs-preview {
  margin-top: 1.5rem;
  margin-bottom: 0;
}

.docs-section > .docs-table-wrapper {
  margin-top: 1.5rem;
}

.docs-section > .docs-upload-code {
  margin-top: 1.5rem;
}

.docs-section > .docs-upload-code + .docs-upload-code {
  margin-top: 1rem;
}


/* ==========================================
   Feature Examples
   ========================================== */

.docs-upload-feature {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  width: 100%;
}


/* ==========================================
   Stacked Examples
   ========================================== */

.docs-upload-stack {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  width: 100%;
}

.docs-upload-example {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  width: 100%;
}

.docs-upload-example h4 {
  margin: 0;

  font-size: 0.875rem;
  font-weight: 600;
  color: var(--mizu-text);
}


/* ==========================================
   Colours
   ========================================== */

.docs-upload-colour-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 180px), 1fr));

  gap: 1.5rem;
  width: 100%;
}

.docs-upload-colour {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}

.docs-upload-colour h4 {
  margin: 0;

  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Detail Text
   ========================================== */

.docs-upload-detail {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text-muted);
}


/* ==========================================
   Programmatic Actions
   ========================================== */

.docs-upload-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}


/* ==========================================
   Code Examples
   ========================================== */

.docs-upload-code {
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

.docs-upload-code code {
  font: inherit;
}


/* ==========================================
   Responsive Spacing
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

  .docs-upload-stack {
    gap: 1.5rem;
  }

  .docs-upload-code {
    padding: 0.875rem 1rem;
  }
}
</style>