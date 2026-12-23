<script setup>
import { computed } from 'vue'
import Button from '../../button/Button/Button.vue'
import Icon from '../../media/Icon/Icon.vue'
import ProgressBar from '../../feedback/ProgressBar/ProgressBar.vue'
import { FILE_UPLOAD_ICONS as ICONS } from './fileUploadIcons.js'
import { formatFileSize } from '../../../composables/useFileSelection.js'

/* ==========================================
   MizuUI - FileUploadItem

   Internal: a single row in the advanced
   FileUpload file list.
   ========================================== */

const props = defineProps({
  entry: {
    type: Object,
    required: true,
  },

  variant: {
    type: String,
    default: 'glass',
  },

  color: {
    type: String,
    default: 'mizu',
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  uploadEnabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['remove', 'retry'])

/* ==========================================
   State
   ========================================== */

const name = computed(() => props.entry.file.name)

const size = computed(() => formatFileSize(props.entry.file.size))

const percent = computed(() =>
  props.entry.total > 0
    ? Math.round((props.entry.loaded / props.entry.total) * 100)
    : 0
)

const isUploading = computed(() => props.entry.status === 'uploading')

const statusText = computed(() => {
  switch (props.entry.status) {
    case 'uploading':
      return props.entry.progressReported
        ? `Uploading ${percent.value}%`
        : 'Uploading…'

    case 'success':
      return 'Uploaded'

    case 'error':
      return props.entry.error || 'Upload failed'

    default:
      return props.uploadEnabled ? 'Ready to upload' : 'Selected'
  }
})

const statusIcon = computed(() => {
  if (props.entry.status === 'success') return ICONS.success
  if (props.entry.status === 'error') return ICONS.error

  return ''
})

const removeLabel = computed(() =>
  isUploading.value ? `Cancel upload of ${name.value}` : `Remove ${name.value}`
)

const classes = computed(() => [
  'mizu-file-item',
  `mizu-file-item--${props.variant}`,
  `mizu-file-item--${props.entry.status}`,
])
</script>

<template>
  <li :class="classes">
    <!-- Thumbnail -->
    <div class="mizu-file-item__thumb" aria-hidden="true">
      <img
        v-if="entry.previewUrl"
        :src="entry.previewUrl"
        alt=""
      />

      <Icon
        v-else
        :name="ICONS.file"
      />
    </div>

    <!-- Details -->
    <div class="mizu-file-item__body">
      <div class="mizu-file-item__row">
        <span
          class="mizu-file-item__name"
          :title="name"
        >
          {{ name }}
        </span>

        <span class="mizu-file-item__size">
          {{ size }}
        </span>
      </div>

      <ProgressBar
        v-if="isUploading"
        :value="entry.loaded"
        :max="entry.total || 1"
        :indeterminate="!entry.progressReported"
        :variant="variant"
        :color="color"
        :show-value="false"
        size="sm"
      />

      <span
        class="mizu-file-item__status"
        :class="`mizu-file-item__status--${entry.status}`"
      >
        <Icon
          v-if="statusIcon"
          :name="statusIcon"
          aria-hidden="true"
        />

        {{ statusText }}
      </span>
    </div>

    <!-- Actions -->
    <div class="mizu-file-item__actions">
      <Button
        v-if="entry.status === 'error' && uploadEnabled"
        :icon="ICONS.retry"
        color="gray"
        variant="text"
        size="sm"
        :disabled="disabled"
        :aria-label="`Retry ${name}`"
        :title="`Retry ${name}`"
        @click="emit('retry')"
      />

      <Button
        :icon="isUploading ? ICONS.clear : ICONS.remove"
        color="red"
        variant="text"
        size="sm"
        :disabled="disabled"
        :aria-label="removeLabel"
        :title="removeLabel"
        @click="emit('remove')"
      />
    </div>
  </li>
</template>

<style scoped>
/* ==========================================
   MizuUI - FileUploadItem
   ========================================== */

.mizu-file-item {
  display: flex;
  align-items: center;
  gap: 0.875rem;

  min-width: 0;
  padding: 0.75rem 0.875rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);

  transition: border-color 0.2s ease;
}

.mizu-file-item--solid {
  border-color: var(--mizu-border);
  background: color-mix(in srgb, var(--mizu-gray) 5%, transparent);
}

.mizu-file-item--success {
  border-color: color-mix(in srgb, var(--mizu-green) 40%, transparent);
}

.mizu-file-item--error {
  border-color: color-mix(in srgb, var(--mizu-red) 45%, transparent);
}

/* ==========================================
   Thumbnail
   ========================================== */

.mizu-file-item__thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 2.75rem;
  height: 2.75rem;

  overflow: hidden;

  border-radius: 0.65rem;

  background: color-mix(
    in srgb,
    var(--mizu-upload-color, var(--mizu-mizu)) 12%,
    transparent
  );

  color: var(--mizu-upload-color, var(--mizu-mizu));
  font-size: 1.25rem;
}

.mizu-file-item__thumb img {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;
}

/* ==========================================
   Details
   ========================================== */

.mizu-file-item__body {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  flex: 1;
  min-width: 0;
}

.mizu-file-item__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;

  min-width: 0;
}

.mizu-file-item__name {
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  font-size: var(--mizu-font-size-md);
  font-weight: 600;
  color: var(--mizu-text);
}

.mizu-file-item__size {
  flex-shrink: 0;

  font-size: var(--mizu-font-size-sm);
  font-variant-numeric: tabular-nums;
  color: var(--mizu-text-muted);
}

.mizu-file-item__status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);
}

.mizu-file-item__status--success {
  color: var(--mizu-green);
}

.mizu-file-item__status--error {
  color: var(--mizu-red);
}

/* ==========================================
   Actions
   ========================================== */

.mizu-file-item__actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;

  flex-shrink: 0;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-file-item {
    transition: none;
  }
}
</style>