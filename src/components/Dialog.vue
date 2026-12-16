<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: '',
  },

  closable: {
    type: Boolean,
    default: true,
  },

  dismissableMask: {
    type: Boolean,
    default: true,
  },

  width: {
    type: String,
    default: '32rem',
  },
})

const emit = defineEmits(['update:visible'])

const dialogRef = ref(null)

async function openDialog() {
  await nextTick()

  if (dialogRef.value && !dialogRef.value.open) {
    dialogRef.value.showModal()
  }
}

function closeDialog() {
  if (dialogRef.value?.open) {
    dialogRef.value.close()
  }
}

function requestClose() {
  if (props.closable) {
    emit('update:visible', false)
  }
}

function handleCancel(event) {
  if (!props.closable) {
    event.preventDefault()
  } else {
    event.preventDefault()
    requestClose()
  }
}

function handleBackdropClick(event) {
  if (
    props.dismissableMask &&
    props.closable &&
    event.target === dialogRef.value
  ) {
    requestClose()
  }
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      openDialog()
    } else {
      closeDialog()
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  closeDialog()
})
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialogRef"
      class="mizu-dialog mizu-glass"
      :style="{ '--mizu-dialog-width': width }"
      :aria-label="title || 'Dialog'"
      @cancel="handleCancel"
      @click="handleBackdropClick"
    >
      <!-- Header -->
      <header class="mizu-dialog__header">
        <div class="mizu-dialog__title">
          <slot name="header">
            {{ title }}
          </slot>
        </div>

        <button
          v-if="closable"
          type="button"
          class="mizu-dialog__close"
          aria-label="Close dialog"
          @click="requestClose"
        >
          &times;
        </button>
      </header>

      <!-- Content -->
      <div class="mizu-dialog__content">
        <slot />
      </div>

      <!-- Footer -->
      <footer
        v-if="$slots.footer"
        class="mizu-dialog__footer"
      >
        <slot name="footer" />
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped>
/* ==========================================
   MizuUI - Dialog
   ========================================== */

.mizu-dialog {
  width: min(var(--mizu-dialog-width), calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);

  margin: auto;
  padding: 0;

  border-radius: 1.25rem;
  color: var(--mizu-text);

  overflow: visible;
}

/* ==========================================
   Frosted Backdrop
   ========================================== */

.mizu-dialog::backdrop {
  background: rgba(235, 240, 250, 0.35);

  -webkit-backdrop-filter: blur(20px) saturate(140%);
  backdrop-filter: blur(20px) saturate(140%);
}

@media (prefers-color-scheme: dark) {
  .mizu-dialog::backdrop {
    background: rgba(5, 7, 15, 0.5);
  }
}

/* ==========================================
   Header
   ========================================== */

.mizu-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--mizu-border);
}

.mizu-dialog__title {
  font-size: 1.125rem;
  font-weight: 600;
}

/* ==========================================
   Close Button
   ========================================== */

.mizu-dialog__close {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2rem;
  height: 2rem;

  border: none;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text-muted);

  font-size: 1.5rem;
  cursor: pointer;
}

.mizu-dialog__close:hover {
  background: var(--mizu-glass-bg-hover);
  color: var(--mizu-text);
}

.mizu-dialog__close:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Content
   ========================================== */

.mizu-dialog__content {
  padding: 1.5rem;
  line-height: 1.6;
}

/* ==========================================
   Footer
   ========================================== */

.mizu-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;

  padding: 1rem 1.5rem;
  border-top: 1px solid var(--mizu-border);
}
</style>