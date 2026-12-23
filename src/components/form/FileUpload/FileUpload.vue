<script setup>
import {
  computed,
  onBeforeUnmount,
  ref,
  watch,
} from 'vue'

import Button from '../../button/Button/Button.vue'
import Icon from '../../media/Icon/Icon.vue'
import ProgressBar from '../../feedback/ProgressBar/ProgressBar.vue'
import FileUploadItem from './FileUploadItem.vue'

import { FILE_UPLOAD_ICONS as ICONS } from './fileUploadIcons.js'

import {
  formatFileSize,
  useFileSelection,
} from '../../../composables/useFileSelection.js'

import { useFileDrop } from '../../../composables/useFileDrop.js'


/* ==========================================
   MizuUI - FileUpload

   Basic:
   Compact file picker with upload progress.

   Advanced:
   Drag and drop, file list, previews,
   individual progress and upload controls.

   Uploads are handled by the consuming app.
   ========================================== */


/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  modelValue: {
    type: Array,
    default: undefined,
  },

  mode: {
    type: String,
    default: 'advanced',
    validator: (value) =>
      ['basic', 'advanced'].includes(value),
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid'].includes(value),
  },

  color: {
    type: String,
    default: 'mizu',
    validator: (value) =>
      [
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
      ].includes(value),
  },

  multiple: {
    type: Boolean,
    default: false,
  },

  accept: {
    type: String,
    default: '',
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  maxFileSize: {
    type: Number,
    default: null,
  },

  fileLimit: {
    type: Number,
    default: null,
  },

  auto: {
    type: Boolean,
    default: false,
  },

  uploadHandler: {
    type: Function,
    default: null,
  },

  showPreview: {
    type: Boolean,
    default: true,
  },

  chooseLabel: {
    type: String,
    default: '',
  },

  uploadLabel: {
    type: String,
    default: 'Upload',
  },
})


/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'select',
  'remove',
  'clear',
  'progress',
  'upload',
  'error',
  'complete',
])


/* ==========================================
   Selection
   ========================================== */

const inputRef = ref(null)
const liveMessage = ref('')

const controllers = new Map()

const isAdvanced = computed(() =>
  props.mode === 'advanced'
)

const {
  entries,
  files,
  messages,
  addFiles,
  removeEntry,
  clear: clearSelection,
} = useFileSelection({
  multiple: () => props.multiple,
  accept: () => props.accept,
  maxFileSize: () => props.maxFileSize,
  fileLimit: () => props.fileLimit,
  showPreview: () =>
    isAdvanced.value && props.showPreview,
})


/* ==========================================
   State
   ========================================== */

const hasFiles = computed(() =>
  entries.value.length > 0
)

const isUploading = computed(() =>
  entries.value.some(
    (entry) => entry.status === 'uploading'
  )
)

const uploadEnabled = computed(() =>
  typeof props.uploadHandler === 'function'
)

const pendingEntries = computed(() =>
  entries.value.filter(
    (entry) => entry.status === 'pending'
  )
)

const failedEntries = computed(() =>
  entries.value.filter(
    (entry) => entry.status === 'error'
  )
)

const hasUploadableFiles = computed(() =>
  pendingEntries.value.length > 0 ||
  failedEntries.value.length > 0
)

const limitReached = computed(() =>
  props.multiple &&
  Number(props.fileLimit) > 0 &&
  entries.value.length >= Number(props.fileLimit)
)

const chooseDisabled = computed(() =>
  props.disabled ||
  limitReached.value ||
  (!props.multiple && isUploading.value)
)

const canUpload = computed(() =>
  uploadEnabled.value &&
  !props.disabled &&
  hasUploadableFiles.value
)

const showUploadButton = computed(() =>
  hasFiles.value &&
  (!props.auto || (hasUploadableFiles.value && !isUploading.value))
)


/* ==========================================
   Appearance
   ========================================== */

const buttonVariant = computed(() =>
  props.variant === 'glass'
    ? 'glass'
    : 'solid'
)

const classes = computed(() => [
  'mizu-file-upload',
  `mizu-file-upload--${props.mode}`,
  `mizu-file-upload--${props.variant}`,
  `mizu-file-upload--color-${props.color}`,
  {
    'mizu-file-upload--disabled': props.disabled,
  },
])

const rootStyle = computed(() => ({
  '--mizu-upload-color':
    `var(--mizu-${props.color})`,
}))


/* ==========================================
   Labels
   ========================================== */

const chooseText = computed(() =>
  props.chooseLabel ||
  (props.multiple ? 'Choose files' : 'Choose file')
)

const basicLabel = computed(() => {
  if (!hasFiles.value) {
    return props.multiple
      ? 'No files chosen'
      : 'No file chosen'
  }

  if (entries.value.length === 1) {
    return entries.value[0].file.name
  }

  return `${entries.value.length} files selected`
})

const hintText = computed(() => {
  const parts = []

  if (props.accept) {
    parts.push(
      props.accept
        .split(',')
        .map((rule) => rule.trim())
        .filter(Boolean)
        .join(', ')
    )
  }

  if (Number(props.maxFileSize) > 0) {
    parts.push(
      `Up to ${formatFileSize(props.maxFileSize)}`
    )
  }

  if (
    props.multiple &&
    Number(props.fileLimit) > 0
  ) {
    parts.push(
      `Maximum ${props.fileLimit} files`
    )
  }

  return parts.join(' · ')
})

const summaryText = computed(() => {
  const count = entries.value.length

  const totalSize = entries.value.reduce(
    (total, entry) =>
      total + (entry.file.size || 0),
    0
  )

  return [
    `${count} ${count === 1 ? 'file' : 'files'}`,
    formatFileSize(totalSize),
  ].join(' · ')
})


/* ==========================================
   Basic Progress

   Basic mode displays one compact overall
   progress indicator instead of file rows.
   ========================================== */

const basicProgress = computed(() => {
  const total = entries.value.reduce(
    (sum, entry) =>
      sum + (entry.total || entry.file.size || 0),
    0
  )

  const loaded = entries.value.reduce(
    (sum, entry) => {
      if (entry.status === 'success') {
        return sum + (
          entry.total || entry.file.size || 0
        )
      }

      return sum + (entry.loaded || 0)
    },
    0
  )

  return {
    loaded,
    total,
  }
})

const basicProgressIndeterminate = computed(() =>
  isUploading.value &&
  entries.value.some(
    (entry) =>
      entry.status === 'uploading' &&
      !entry.progressReported
  )
)

const basicStatus = computed(() => {
  if (!hasFiles.value) return ''

  if (isUploading.value) {
    return basicProgressIndeterminate.value
      ? 'Uploading...'
      : 'Uploading files...'
  }

  if (failedEntries.value.length) {
    return failedEntries.value.length === 1
      ? 'Upload failed. You can retry.'
      : `${failedEntries.value.length} uploads failed. You can retry.`
  }

  if (
    entries.value.every(
      (entry) => entry.status === 'success'
    )
  ) {
    return entries.value.length === 1
      ? 'File uploaded successfully'
      : 'Files uploaded successfully'
  }

  return uploadEnabled.value
    ? 'Ready to upload'
    : 'Files selected'
})


/* ==========================================
   Helpers
   ========================================== */

function announce(message) {
  liveMessage.value = message
}

function emitModel() {
  emit(
    'update:modelValue',
    files.value.slice()
  )
}

function abortEntry(entry) {
  const controller = controllers.get(entry.id)

  if (!controller) return

  controller.abort()
  controllers.delete(entry.id)
}

function abortAll() {
  entries.value.forEach(abortEntry)
}


/* ==========================================
   Choose Files
   ========================================== */

function choose() {
  if (chooseDisabled.value) return

  inputRef.value?.click()
}


/* ==========================================
   Selection Handling
   ========================================== */

function handleFiles(fileList) {
  if (chooseDisabled.value) return

  const incoming = Array.from(fileList || [])

  if (!incoming.length) return

  /*
   * Single-file selection replaces the
   * previous file.
   *
   * Abort any existing upload before replacing
   * the entry. Validation still happens inside
   * useFileSelection.
   */
  if (!props.multiple && hasFiles.value) {
    const nextFile = incoming[0]

    const acceptedType = (() => {
      if (!props.accept) return true

      const rules = props.accept
        .split(',')
        .map((rule) => rule.trim().toLowerCase())
        .filter(Boolean)

      const name = nextFile.name.toLowerCase()
      const type = (nextFile.type || '').toLowerCase()

      return rules.some((rule) => {
        if (rule.startsWith('.')) {
          return name.endsWith(rule)
        }

        if (rule.endsWith('/*')) {
          return type.startsWith(
            rule.slice(0, -1)
          )
        }

        return type === rule
      })
    })()

    const acceptedSize =
      !(Number(props.maxFileSize) > 0) ||
      nextFile.size <= props.maxFileSize

    if (acceptedType && acceptedSize) {
      abortAll()
    }
  }

  const { accepted, rejected } = addFiles(incoming)

  if (!accepted.length && !rejected.length) {
    return
  }

  emit('select', {
    files: accepted.map(
      (entry) => entry.file
    ),
    rejected,
  })

  if (accepted.length) {
    emitModel()

    announce(
      `${accepted.length} ${
        accepted.length === 1
          ? 'file'
          : 'files'
      } selected`
    )

    if (props.auto && uploadEnabled.value) {
      uploadEntries(accepted)
    }
  }
}

function onInputChange(event) {
  handleFiles(event.target.files)

  // Allows selecting the same file again.
  event.target.value = ''
}


/* ==========================================
   Drag and Drop
   ========================================== */

const {
  isDragging,
  dropHandlers,
} = useFileDrop({
  disabled: () => chooseDisabled.value,
  onDrop: handleFiles,
})

function onDropzoneClick(event) {
  if (event.target.closest('button')) return

  choose()
}


/* ==========================================
   Upload Lifecycle
   ========================================== */

async function uploadEntry(entry) {
  if (
    !uploadEnabled.value ||
    props.disabled ||
    controllers.has(entry.id) ||
    !['pending', 'error'].includes(entry.status)
  ) {
    return 'skipped'
  }

  const controller = new AbortController()

  controllers.set(entry.id, controller)

  entry.status = 'uploading'
  entry.loaded = 0
  entry.total = entry.file.size || 0
  entry.progressReported = false
  entry.error = ''

  const onProgress = (loaded, total) => {
    if (controller.signal.aborted) return

    const totalBytes =
      Number.isFinite(Number(total)) &&
      Number(total) > 0
        ? Number(total)
        : entry.total || 1

    const loadedBytes =
      Number.isFinite(Number(loaded))
        ? Number(loaded)
        : 0

    entry.total = totalBytes

    entry.loaded = Math.min(
      totalBytes,
      Math.max(0, loadedBytes)
    )

    entry.progressReported = true

    emit('progress', {
      file: entry.file,
      loaded: entry.loaded,
      total: totalBytes,
      percent: Math.round(
        (entry.loaded / totalBytes) * 100
      ),
    })
  }

  try {
    const result = await props.uploadHandler(
      entry.file,
      {
        onProgress,
        signal: controller.signal,
      }
    )

    if (controller.signal.aborted) {
      return 'cancelled'
    }

    entry.status = 'success'
    entry.loaded = entry.total

    emit('upload', {
      file: entry.file,
      result,
    })

    announce(
      `${entry.file.name} uploaded successfully`
    )

    return 'success'
  } catch (error) {
    if (controller.signal.aborted) {
      return 'cancelled'
    }

    entry.status = 'error'
    entry.error =
      error?.message || 'Upload failed'

    emit('error', {
      file: entry.file,
      error,
    })

    announce(
      `${entry.file.name} failed to upload`
    )

    return 'error'
  } finally {
    if (controllers.get(entry.id) === controller) {
      controllers.delete(entry.id)
    }
  }
}


/* ==========================================
   Upload Batch
   ========================================== */

async function uploadEntries(queue) {
  if (
    !uploadEnabled.value ||
    props.disabled ||
    !queue.length
  ) {
    return
  }

  const results = await Promise.all(
    queue.map(uploadEntry)
  )

  emit('complete', {
    files: queue
      .filter(
        (_, index) =>
          results[index] === 'success'
      )
      .map((entry) => entry.file),

    failed: queue
      .filter(
        (_, index) =>
          results[index] === 'error'
      )
      .map((entry) => entry.file),
  })
}

function upload() {
  if (!canUpload.value) {
    return Promise.resolve()
  }

  const queue = entries.value.filter(
    (entry) =>
      entry.status === 'pending' ||
      entry.status === 'error'
  )

  return uploadEntries(queue)
}


/* ==========================================
   Retry
   ========================================== */

function retry(entry) {
  if (
    props.disabled ||
    entry.status !== 'error'
  ) {
    return
  }

  return uploadEntries([entry])
}


/* ==========================================
   Cancel
   ========================================== */

function cancelEntry(entry) {
  if (entry.status !== 'uploading') return

  abortEntry(entry)

  entry.status = 'pending'
  entry.loaded = 0
  entry.progressReported = false
  entry.error = ''

  announce(
    `${entry.file.name} upload cancelled`
  )
}

function cancelAll() {
  entries.value
    .filter(
      (entry) => entry.status === 'uploading'
    )
    .forEach(cancelEntry)
}


/* ==========================================
   Remove
   ========================================== */

function remove(entry) {
  abortEntry(entry)

  const removed = removeEntry(entry.id)

  if (!removed) return

  emit('remove', {
    file: removed.file,
  })

  emitModel()

  announce(
    `${removed.file.name} removed`
  )
}


/* ==========================================
   Clear
   ========================================== */

function clear() {
  abortAll()
  clearSelection()

  emit('clear')
  emitModel()

  announce('All files cleared')
}


/* ==========================================
   v-model Reset

   An empty value from the parent clears
   the component and aborts active uploads.
   ========================================== */

watch(
  () => props.modelValue,
  (value) => {
    if (
      (!value || value.length === 0) &&
      hasFiles.value
    ) {
      abortAll()
      clearSelection()
    }
  }
)


/* ==========================================
   Cleanup
   ========================================== */

onBeforeUnmount(() => {
  abortAll()
  controllers.clear()
})


/* ==========================================
   Public Methods
   ========================================== */

defineExpose({
  choose,
  upload,
  clear,
  cancelAll,
})
</script>


<template>
  <div
    :class="classes"
    :style="rootStyle"
  >
    <!-- ======================================
         Native File Input
         ====================================== -->

    <input
      ref="inputRef"
      class="mizu-file-upload__input"
      type="file"
      :accept="accept || undefined"
      :multiple="multiple"
      :disabled="chooseDisabled"
      tabindex="-1"
      aria-hidden="true"
      @change="onInputChange"
    />


    <!-- ======================================
         Basic Mode
         ====================================== -->

    <template v-if="!isAdvanced">
      <div class="mizu-file-upload__basic">
        <Button
          :label="chooseText"
          icon="plus"
          :color="color"
          :variant="buttonVariant"
          :disabled="chooseDisabled"
          @click="choose"
        />

        <span
          class="mizu-file-upload__filename"
          :class="{
            'mizu-file-upload__filename--empty':
              !hasFiles,
          }"
          :title="hasFiles ? basicLabel : undefined"
        >
          {{ basicLabel }}
        </span>

        <div
          v-if="hasFiles"
          class="mizu-file-upload__basic-actions"
        >
          <Button
            v-if="showUploadButton"
            :label="uploadLabel"
            :icon="ICONS.upload"
            color="green"
            :variant="buttonVariant"
            :disabled="!canUpload"
            @click="upload"
          />

          <Button
            :icon="ICONS.clear"
            color="gray"
            variant="text"
            size="sm"
            :disabled="disabled"
            aria-label="Clear selected files"
            title="Clear selected files"
            @click="clear"
          />
        </div>
      </div>


      <!-- Basic Progress -->

      <div
        v-if="hasFiles"
        class="mizu-file-upload__basic-progress"
      >
        <ProgressBar
          v-if="
            isUploading ||
            entries.some(
              (entry) => entry.status === 'success'
            )
          "
          :value="basicProgress.loaded"
          :max="basicProgress.total || 1"
          :indeterminate="
            basicProgressIndeterminate
          "
          :variant="variant"
          :color="color"
          size="sm"
          :show-value="true"
        />

        <div class="mizu-file-upload__basic-status">
          <span>{{ basicStatus }}</span>

          <Button
            v-if="isUploading"
            label="Cancel"
            color="gray"
            variant="text"
            size="sm"
            @click="cancelAll"
          />
        </div>
      </div>
    </template>


    <!-- ======================================
         Advanced Mode
         ====================================== -->

    <template v-else>
      <div
        class="mizu-file-upload__dropzone"
        :class="{
          'mizu-glass':
            variant === 'glass',

          'mizu-file-upload__dropzone--dragging':
            isDragging,

          'mizu-file-upload__dropzone--disabled':
            chooseDisabled,
        }"
        v-on="dropHandlers"
        @click="onDropzoneClick"
      >
        <!-- Drop Zone Heading -->

        <p class="mizu-file-upload__title">
          <template v-if="isDragging">
            Drop files to add
          </template>

          <template v-else-if="limitReached">
            File limit reached
          </template>

          <template v-else>
            {{
              multiple
                ? 'Drag and drop files here'
                : 'Drag and drop a file here'
            }}
          </template>
        </p>

        <p
          v-if="hintText"
          class="mizu-file-upload__hint"
        >
          {{ hintText }}
        </p>


        <!-- Main Action Buttons -->

        <div class="mizu-file-upload__dropzone-actions">
          <Button
            :label="chooseText"
            icon="plus"
            :color="color"
            :variant="buttonVariant"
            :disabled="chooseDisabled"
            @click="choose"
          />

          <Button
            v-if="showUploadButton"
            :label="uploadLabel"
            :icon="ICONS.upload"
            color="green"
            :variant="buttonVariant"
            :disabled="!canUpload"
            @click="upload"
          />
        </div>
      </div>
    </template>


    <!-- ======================================
         Validation Messages
         ====================================== -->

    <ul
      v-if="messages.length"
      class="mizu-file-upload__messages"
      role="alert"
    >
      <li
        v-for="(message, index) in messages"
        :key="`${index}-${message}`"
      >
        {{ message }}
      </li>
    </ul>


    <!-- ======================================
         Advanced File List
         ====================================== -->

    <div
      v-if="isAdvanced && hasFiles"
      class="mizu-file-upload__files"
    >
      <div class="mizu-file-upload__files-header">
        <span class="mizu-file-upload__summary">
          {{ summaryText }}
        </span>

        <div class="mizu-file-upload__actions">
          <Button
            v-if="isUploading"
            label="Cancel uploads"
            color="gray"
            variant="outlined"
            size="sm"
            :disabled="disabled"
            @click="cancelAll"
          />

          <Button
            label="Clear"
            color="gray"
            variant="outlined"
            size="sm"
            :disabled="disabled"
            @click="clear"
          />
        </div>
      </div>


      <!-- Individual Files -->

      <ul class="mizu-file-upload__list">
        <FileUploadItem
          v-for="entry in entries"
          :key="entry.id"
          :entry="entry"
          :variant="variant"
          :color="color"
          :disabled="disabled"
          :upload-enabled="uploadEnabled"
          @remove="
            entry.status === 'uploading'
              ? cancelEntry(entry)
              : remove(entry)
          "
          @retry="retry(entry)"
        />
      </ul>
    </div>


    <!-- ======================================
         Accessibility Announcements
         ====================================== -->

    <span
      class="mizu-file-upload__live"
      aria-live="polite"
    >
      {{ liveMessage }}
    </span>
  </div>
</template>


<style scoped>
/* ==========================================
   MizuUI - FileUpload
   ========================================== */

.mizu-file-upload {
  --mizu-upload-color: var(--mizu-mizu);

  display: flex;
  flex-direction: column;
  gap: 1rem;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}


.mizu-file-upload__input {
  display: none;
}


.mizu-file-upload__live {
  position: absolute;

  width: 1px;
  height: 1px;

  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
}


/* ==========================================
   Basic Mode
   ========================================== */

.mizu-file-upload__basic {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;

  min-width: 0;
}


.mizu-file-upload__filename {
  flex: 1;
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  font-size: var(--mizu-font-size-md);
  color: var(--mizu-text);
}


.mizu-file-upload__filename--empty {
  color: var(--mizu-text-muted);
}


.mizu-file-upload__basic-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}


/* ==========================================
   Basic Progress
   ========================================== */

.mizu-file-upload__basic-progress {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  width: 100%;
}


.mizu-file-upload__basic-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);
}


/* ==========================================
   Advanced Drop Zone
   ========================================== */

.mizu-file-upload__dropzone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  min-height: 10rem;
  padding: 2rem 1.5rem;

  border: 1.5px dashed var(--mizu-glass-border);
  border-radius: 1.25rem;

  text-align: center;
  cursor: pointer;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}


.mizu-file-upload--solid
.mizu-file-upload__dropzone {
  border-color: var(--mizu-border);

  background: color-mix(
    in srgb,
    var(--mizu-gray) 6%,
    transparent
  );
}


.mizu-file-upload__dropzone:hover:not(
  .mizu-file-upload__dropzone--disabled
) {
  border-color: color-mix(
    in srgb,
    var(--mizu-upload-color) 60%,
    transparent
  );
}


/* ==========================================
   Drag Over
   ========================================== */

.mizu-file-upload__dropzone--dragging {
  border-style: solid;
  border-color: var(--mizu-upload-color);

  box-shadow:
    inset 0 0 0 999px color-mix(
      in srgb,
      var(--mizu-upload-color) 8%,
      transparent
    ),
    0 0 0 4px color-mix(
      in srgb,
      var(--mizu-upload-color) 18%,
      transparent
    );
}


.mizu-file-upload--color-mizu
.mizu-file-upload__dropzone--dragging {
  box-shadow:
    inset 0 0 0 999px color-mix(
      in srgb,
      var(--mizu-mizu) 8%,
      transparent
    ),
    0 0 0 4px color-mix(
      in srgb,
      var(--mizu-mizu) 18%,
      transparent
    ),
    0 12px 32px -12px var(--mizu-glow);
}


.mizu-file-upload__dropzone--disabled {
  cursor: not-allowed;
}


.mizu-file-upload--disabled
.mizu-file-upload__dropzone {
  opacity: 0.55;
}


/* ==========================================
   Drop Zone Content
   ========================================== */

.mizu-file-upload__title {
  margin: 0;

  font-size: var(--mizu-font-size-md);
  font-weight: 600;
  color: var(--mizu-text);
}


.mizu-file-upload__hint {
  margin: 0;

  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);
}


/* ==========================================
   Drop Zone Actions
   ========================================== */

.mizu-file-upload__dropzone-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;

  margin-top: 0.25rem;
}


/* ==========================================
   Validation Messages
   ========================================== */

.mizu-file-upload__messages {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  margin: 0;
  padding: 0.75rem 1rem;

  list-style: none;

  border: 1px solid color-mix(
    in srgb,
    var(--mizu-red) 35%,
    transparent
  );

  border-radius: 0.875rem;

  background: color-mix(
    in srgb,
    var(--mizu-red) 10%,
    transparent
  );

  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-red);
}


/* ==========================================
   Advanced File List
   ========================================== */

.mizu-file-upload__files {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  min-width: 0;
}


.mizu-file-upload__files-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}


.mizu-file-upload__summary {
  font-size: var(--mizu-font-size-sm);
  font-variant-numeric: tabular-nums;
  color: var(--mizu-text-muted);
}


.mizu-file-upload__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}


.mizu-file-upload__list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  margin: 0;
  padding: 0;

  list-style: none;
}


/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 640px) {
  .mizu-file-upload__dropzone {
    padding: 1.5rem 1rem;
  }

  .mizu-file-upload__basic {
    align-items: flex-start;
  }

  .mizu-file-upload__basic-actions {
    flex-wrap: wrap;
  }
}


/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-file-upload__dropzone {
    transition: none;
  }
}
</style>