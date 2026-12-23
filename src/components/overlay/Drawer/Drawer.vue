<script setup>
/* MizuUI - Drawer */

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
import {
  lockScroll,
  unlockScroll,
} from '../../../composables/useScrollLock.js'

defineOptions({ name: 'Drawer' })

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },

  position: {
    type: String,
    default: 'right',
    validator: (value) =>
      ['left', 'right', 'top', 'bottom'].includes(value),
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg', 'full'].includes(value),
  },

  title: {
    type: String,
    default: '',
  },

  closable: {
    type: Boolean,
    default: true,
  },

  closeOnBackdrop: {
    type: Boolean,
    default: true,
  },

  modal: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['update:modelValue', 'show', 'hide'])

const slots = useSlots()

// Must match the exit animation duration in CSS
const CLOSE_DURATION = 200

const drawerRef = ref(null)
const isClosing = ref(false)

let closeTimer = null
let previousFocus = null
let isLocked = false

const titleId = `${useId()}-title`

const hasTitle = computed(() =>
  Boolean(props.title || slots.header)
)

const hasHeader = computed(() =>
  hasTitle.value || props.closable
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
   Scroll Lock
   ========================================== */

function acquireLock() {
  if (!isLocked) {
    lockScroll()
    isLocked = true
  }
}

function releaseLock() {
  if (isLocked) {
    unlockScroll()
    isLocked = false
  }
}

/* ==========================================
   Open
   ========================================== */

async function openDrawer() {
  clearTimeout(closeTimer)
  closeTimer = null
  isClosing.value = false

  await nextTick()

  const drawer = drawerRef.value

  if (!drawer || drawer.open) return

  previousFocus = document.activeElement

  if (props.modal) {
    drawer.showModal()
    acquireLock()
  } else {
    drawer.show()
  }

  drawer.focus()

  emit('show')
}

/* ==========================================
   Close
   ========================================== */

function finishClose() {
  clearTimeout(closeTimer)
  closeTimer = null
  isClosing.value = false

  releaseLock()

  if (drawerRef.value?.open) {
    drawerRef.value.close()

    // Modal dialogs restore focus natively
    if (!props.modal && previousFocus?.isConnected) {
      previousFocus.focus()
    }

    emit('hide')
  }

  previousFocus = null
}

function closeDrawer() {
  if (!drawerRef.value?.open || isClosing.value) return

  if (prefersReducedMotion()) {
    finishClose()
    return
  }

  isClosing.value = true

  closeTimer = setTimeout(finishClose, CLOSE_DURATION)
}

function requestClose() {
  if (props.closable && !isClosing.value) {
    emit('update:modelValue', false)
  }
}

/* ==========================================
   Escape and Backdrop
   ========================================== */

function handleCancel(event) {
  // Prevent the browser from closing immediately
  event.preventDefault()
  requestClose()
}

// Non-modal dialogs do not fire a native cancel event
function handleKeydown(event) {
  if (event.key === 'Escape' && !props.modal) {
    event.stopPropagation()
    requestClose()
  }
}

function handleBackdropClick(event) {
  if (
    props.closeOnBackdrop &&
    event.target === drawerRef.value
  ) {
    requestClose()
  }
}

/* ==========================================
   Visibility
   ========================================== */

watch(
  () => props.modelValue,
  (visible) => {
    if (visible) {
      openDrawer()
    } else {
      closeDrawer()
    }
  },
  { immediate: true }
)

/* ==========================================
   Cleanup
   ========================================== */

onBeforeUnmount(() => {
  clearTimeout(closeTimer)
  releaseLock()

  if (drawerRef.value?.open) {
    drawerRef.value.close()
  }
})
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="drawerRef"
      class="mizu-drawer mizu-glass"
      :class="[
        `mizu-drawer--${position}`,
        `mizu-drawer--${size}`,
        {
          'mizu-drawer--closing': isClosing,
          'mizu-drawer--modal': modal,
        },
      ]"
      tabindex="-1"
      :aria-labelledby="hasTitle ? titleId : undefined"
      :aria-label="hasTitle ? undefined : 'Drawer'"
      @cancel="handleCancel"
      @keydown="handleKeydown"
      @click="handleBackdropClick"
    >
      <!-- Header -->
      <header
        v-if="hasHeader"
        class="mizu-drawer__header"
      >
        <div
          :id="titleId"
          class="mizu-drawer__title"
        >
          <slot name="header">
            {{ title }}
          </slot>
        </div>

        <button
          v-if="closable"
          type="button"
          class="mizu-drawer__close"
          aria-label="Close drawer"
          @click="requestClose"
        >
          <Icon name="times" />
        </button>
      </header>

      <!-- Content -->
      <div class="mizu-drawer__content">
        <slot />
      </div>

      <!-- Footer -->
      <footer
        v-if="$slots.footer"
        class="mizu-drawer__footer"
      >
        <slot name="footer" />
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped>
/* ==========================================
   MizuUI - Drawer
   ========================================== */

.mizu-drawer {
  --mizu-drawer-size: 28rem;

  position: fixed;
  z-index: 1100;

  margin: 0;
  padding: 0;

  max-width: 100vw;
  max-height: 100dvh;

  color: var(--mizu-text);
  overflow: hidden;
}

.mizu-drawer[open] {
  display: flex;
  flex-direction: column;
}

.mizu-drawer:focus {
  outline: none;
}

/* Ignore clicks while closing */
.mizu-drawer--closing {
  pointer-events: none;
}

/* ==========================================
   Size
   ========================================== */

.mizu-drawer--sm {
  --mizu-drawer-size: 20rem;
}

.mizu-drawer--md {
  --mizu-drawer-size: 28rem;
}

.mizu-drawer--lg {
  --mizu-drawer-size: 40rem;
}

.mizu-drawer--full {
  --mizu-drawer-size: 100%;
}

/* ==========================================
   Position
   ========================================== */

.mizu-drawer--left,
.mizu-drawer--right {
  top: 0;
  bottom: 0;
  width: min(var(--mizu-drawer-size), 100vw);
  height: 100dvh;
}

.mizu-drawer--left {
  left: 0;
  right: auto;
  border-radius: 0 1.25rem 1.25rem 0;
}

.mizu-drawer--right {
  right: 0;
  left: auto;
  border-radius: 1.25rem 0 0 1.25rem;
}

.mizu-drawer--top,
.mizu-drawer--bottom {
  left: 0;
  right: 0;
  width: 100vw;
  height: min(var(--mizu-drawer-size), 100dvh);
}

.mizu-drawer--top {
  top: 0;
  bottom: auto;
  border-radius: 0 0 1.25rem 1.25rem;
}

.mizu-drawer--bottom {
  bottom: 0;
  top: auto;
  border-radius: 1.25rem 1.25rem 0 0;
}

/* Top and bottom sheets default to a shorter height */
.mizu-drawer--top.mizu-drawer--md,
.mizu-drawer--bottom.mizu-drawer--md {
  --mizu-drawer-size: 50%;
}

.mizu-drawer--top.mizu-drawer--sm,
.mizu-drawer--bottom.mizu-drawer--sm {
  --mizu-drawer-size: 25%;
}

.mizu-drawer--top.mizu-drawer--lg,
.mizu-drawer--bottom.mizu-drawer--lg {
  --mizu-drawer-size: 75%;
}

.mizu-drawer--full {
  border-radius: 0;
}

/* ==========================================
   Frosted Backdrop
   ========================================== */

.mizu-drawer::backdrop {
  background: color-mix(in srgb, var(--mizu-scrim) 35%, transparent);

  -webkit-backdrop-filter:
    blur(20px)
    saturate(140%);

  backdrop-filter:
    blur(20px)
    saturate(140%);
}

@media (prefers-color-scheme: dark) {
  .mizu-drawer::backdrop {
    background: color-mix(in srgb, var(--mizu-backdrop) 50%, transparent);
  }
}

/* ==========================================
   Header
   ========================================== */

.mizu-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  flex-shrink: 0;

  padding: 1.25rem 1.5rem;
}

.mizu-drawer__title {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  font-size: 1.125rem;
  font-weight: 600;
}

/* ==========================================
   Close Button
   ========================================== */

.mizu-drawer__close {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 2rem;
  height: 2rem;
  margin-left: auto;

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

.mizu-drawer__close:hover {
  background: var(--mizu-glass-bg-hover);
  color: var(--mizu-text);
}

.mizu-drawer__close:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Content
   ========================================== */

.mizu-drawer__content {
  flex: 1 1 auto;
  min-height: 0;

  padding: 1.5rem;
  line-height: 1.6;

  overflow-y: auto;
  overscroll-behavior: contain;
}

.mizu-drawer__header + .mizu-drawer__content {
  padding-top: 0.5rem;
}

/* ==========================================
   Footer
   ========================================== */

.mizu-drawer__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;

  flex-shrink: 0;

  padding: 1rem 1.5rem;
}

/* ==========================================
   Animation
   ========================================== */

.mizu-drawer[open] {
  animation:
    mizu-drawer-enter-x
    250ms
    cubic-bezier(0.2, 0.9, 0.3, 1)
    backwards;
}

.mizu-drawer--right[open] {
  --mizu-drawer-from: translateX(100%);
}

.mizu-drawer--left[open] {
  --mizu-drawer-from: translateX(-100%);
}

.mizu-drawer--top[open] {
  --mizu-drawer-from: translateY(-100%);
}

.mizu-drawer--bottom[open] {
  --mizu-drawer-from: translateY(100%);
}

.mizu-drawer[open]::backdrop {
  animation:
    mizu-drawer-backdrop-enter
    250ms
    ease-out
    backwards;
}

.mizu-drawer--closing[open] {
  animation:
    mizu-drawer-exit
    200ms
    ease-in
    forwards;
}

.mizu-drawer--closing[open]::backdrop {
  animation:
    mizu-drawer-backdrop-exit
    200ms
    ease-in
    forwards;
}

@keyframes mizu-drawer-enter-x {
  from {
    opacity: 0.6;
    transform: var(--mizu-drawer-from);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes mizu-drawer-exit {
  from {
    opacity: 1;
    transform: none;
  }

  to {
    opacity: 0.6;
    transform: var(--mizu-drawer-from);
  }
}

@keyframes mizu-drawer-backdrop-enter {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes mizu-drawer-backdrop-exit {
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
  .mizu-drawer[open],
  .mizu-drawer[open]::backdrop,
  .mizu-drawer--closing[open],
  .mizu-drawer--closing[open]::backdrop {
    animation: none;
  }

  .mizu-drawer__close {
    transition: none;
  }
}
</style>
