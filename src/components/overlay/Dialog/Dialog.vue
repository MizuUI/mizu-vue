<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  useId,
  useSlots,
  watch,
} from 'vue'
import Icon from '../../media/Icon/Icon.vue'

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

const emit = defineEmits([
  'update:visible',
  'show',
  'hide',
])

const slots = useSlots()

// Must match the exit animation duration in CSS
const CLOSE_DURATION = 200

const dialogRef = ref(null)
const isClosing = ref(false)

let closeTimer = null

const titleId = `${useId()}-title`

const hasTitle = computed(() =>
  Boolean(props.title || slots.header)
)

/* ==========================================
   Reduced Motion
   ========================================== */

function prefersReducedMotion() {
  return window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches
}

/* ==========================================
   Open
   ========================================== */

async function openDialog() {
  clearTimeout(closeTimer)
  closeTimer = null
  isClosing.value = false

  await nextTick()

  const dialog = dialogRef.value

  if (!dialog || dialog.open) return

  dialog.showModal()

  // Focus the dialog rather than the close button
  dialog.focus()

  emit('show')
}

/* ==========================================
   Close
   ========================================== */

function finishClose() {
  clearTimeout(closeTimer)
  closeTimer = null
  isClosing.value = false

  if (dialogRef.value?.open) {
    dialogRef.value.close()
    emit('hide')
  }
}

function closeDialog() {
  if (
    !dialogRef.value?.open ||
    isClosing.value
  ) {
    return
  }

  if (prefersReducedMotion()) {
    finishClose()
    return
  }

  isClosing.value = true

  closeTimer = setTimeout(
    finishClose,
    CLOSE_DURATION
  )
}

function requestClose() {
  if (
    props.closable &&
    !isClosing.value
  ) {
    emit('update:visible', false)
  }
}

/* ==========================================
   Escape and Backdrop
   ========================================== */

function handleCancel(event) {
  // Prevent the browser from closing immediately
  event.preventDefault()

  if (props.closable) {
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

/* ==========================================
   Visibility
   ========================================== */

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

/* ==========================================
   Cleanup
   ========================================== */

onBeforeUnmount(() => {
  clearTimeout(closeTimer)

  if (dialogRef.value?.open) {
    dialogRef.value.close()
  }
})
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialogRef"
      class="mizu-dialog mizu-glass"
      :class="{ 'mizu-dialog--closing': isClosing }"
      :style="{ '--mizu-dialog-width': width }"
      tabindex="-1"
      :aria-labelledby="hasTitle ? titleId : undefined"
      :aria-label="hasTitle ? undefined : 'Dialog'"
      @cancel="handleCancel"
      @click="handleBackdropClick"
    >
      <!-- Header -->
      <header class="mizu-dialog__header">
        <div
          :id="titleId"
          class="mizu-dialog__title"
        >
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
          <Icon name="times" />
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
  width: min(
    var(--mizu-dialog-width),
    calc(100vw - 2rem)
  );

  max-height: calc(100dvh - 2rem);

  margin: auto;
  padding: 0;

  border-radius: 1.25rem;
  color: var(--mizu-text);

  overflow: hidden;
}

/* ==========================================
   Open Dialog Layout
   ========================================== */

.mizu-dialog[open] {
  display: flex;
  flex-direction: column;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-dialog:focus {
  outline: none;
}

/* Ignore clicks while closing */
.mizu-dialog--closing {
  pointer-events: none;
}

/* ==========================================
   Frosted Backdrop
   ========================================== */

.mizu-dialog::backdrop {
  background: color-mix(in srgb, var(--mizu-scrim) 35%, transparent);

  -webkit-backdrop-filter:
    blur(20px)
    saturate(140%);

  backdrop-filter:
    blur(20px)
    saturate(140%);
}

@media (prefers-color-scheme: dark) {
  .mizu-dialog::backdrop {
    background: color-mix(in srgb, var(--mizu-backdrop) 50%, transparent);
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

  flex-shrink: 0;

  padding: 1.25rem 1.5rem;

  border: none;
}

.mizu-dialog__title {
  display: flex;
  align-items: center;
  gap: 0.5rem;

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
  flex-shrink: 0;

  width: 2rem;
  height: 2rem;

  border: none;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text-muted);

  font-size: 1rem;
  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease;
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

   Scrolls when content exceeds available
   dialog height.
   ========================================== */

.mizu-dialog__content {
  flex: 1 1 auto;
  min-height: 0;

  padding: 1.5rem;
  line-height: 1.6;

  overflow-y: auto;
  overscroll-behavior: contain;
}

/* ==========================================
   Footer

   Remains visible beneath scrollable content.
   ========================================== */

.mizu-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;

  flex-shrink: 0;

  padding: 1rem 1.5rem;

  border: none;
}

/* ==========================================
   Animation
   ========================================== */

.mizu-dialog[open] {
  animation:
    mizu-dialog-enter
    250ms
    cubic-bezier(0.2, 0.9, 0.3, 1)
    backwards;
}

.mizu-dialog[open]::backdrop {
  animation:
    mizu-backdrop-enter
    250ms
    ease-out
    backwards;
}

.mizu-dialog--closing[open] {
  animation:
    mizu-dialog-exit
    200ms
    ease-in
    forwards;
}

.mizu-dialog--closing[open]::backdrop {
  animation:
    mizu-backdrop-exit
    200ms
    ease-in
    forwards;
}

@keyframes mizu-dialog-enter {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.97);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes mizu-dialog-exit {
  from {
    opacity: 1;
    transform: none;
  }

  to {
    opacity: 0;
    transform: translateY(4px) scale(0.97);
  }
}

@keyframes mizu-backdrop-enter {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes mizu-backdrop-exit {
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-dialog[open],
  .mizu-dialog[open]::backdrop,
  .mizu-dialog--closing[open],
  .mizu-dialog--closing[open]::backdrop {
    animation: none;
  }

  .mizu-dialog__close {
    transition: none;
  }
}
</style>