<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import { useToast } from '../composables/useToast.js'

/* ==========================================
   MizuUI - Toast
   ========================================== */

const { toasts, remove } = useToast()

/* ==========================================
   Severity Defaults
   ========================================== */

const severityColors = {
  success: 'green',
  info: 'blue',
  warn: 'amber',
  error: 'red',
}

const severityIcons = {
  success: 'mi mi-check-circle',
  info: 'mi mi-info-circle',
  warn: 'mi mi-exclamation-triangle',
  error: 'mi mi-times-circle',
}

/* ==========================================
   Appearance
   ========================================== */

function toastColor(toast) {
  return toast.color || severityColors[toast.severity] || 'blue'
}

function toastIcon(toast) {
  return toast.icon || severityIcons[toast.severity] || 'mi mi-info-circle'
}

function toastStyle(toast) {
  const color = toastColor(toast)

  return {
    '--mizu-toast-accent':
      color === 'glass'
        ? 'var(--mizu-text)'
        : `var(--mizu-${color})`,
  }
}

/* ==========================================
   Dismiss
   ========================================== */

function dismiss(id) {
  remove(id)
}
</script>

<template>
  <Teleport to="body">
    <div
      class="mizu-toast-container"
      aria-label="Notifications"
    >
      <TransitionGroup
        name="mizu-toast"
        tag="div"
        class="mizu-toast-stack"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="mizu-toast"
          :class="[
            `mizu-toast--${toast.severity}`,
            `mizu-toast--color-${toastColor(toast)}`,
          ]"
          :style="toastStyle(toast)"
          :role="toast.severity === 'error' ? 'alert' : 'status'"
        >
          <!-- Severity / Custom Icon -->
          <span
            class="mizu-toast__icon"
            aria-hidden="true"
          >
            <Icon :name="toastIcon(toast)" />
          </span>

          <!-- Content -->
          <div class="mizu-toast__content">
            <div
              v-if="toast.summary"
              class="mizu-toast__summary"
            >
              {{ toast.summary }}
            </div>

            <div
              v-if="toast.detail"
              class="mizu-toast__detail"
            >
              {{ toast.detail }}
            </div>
          </div>

          <!-- Close -->
          <button
            type="button"
            class="mizu-toast__close"
            aria-label="Dismiss notification"
            @click="dismiss(toast.id)"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
/* ==========================================
   MizuUI - Toast Container
   ========================================== */

.mizu-toast-container {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 9999;

  width: min(380px, calc(100vw - 2.5rem));

  pointer-events: none;
}

/* ==========================================
   Stack
   ========================================== */

.mizu-toast-stack {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* ==========================================
   Toast
   ========================================== */

.mizu-toast {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;

  position: relative;

  padding: 0.9rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-left: 3px solid var(--mizu-toast-accent);
  border-radius: 0.75rem;

  background: color-mix(
    in srgb,
    var(--mizu-surface) 85%,
    transparent
  );

  -webkit-backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 8px 24px rgba(15, 23, 42, 0.18);

  color: var(--mizu-text);
  font-family: var(--mizu-font-family);

  pointer-events: auto;
}

/* ==========================================
   Mizu Gradient Accent
   ========================================== */

.mizu-toast--color-mizu {
  border-left-color: transparent;

  background:
    linear-gradient(
      color-mix(
        in srgb,
        var(--mizu-surface) 85%,
        transparent
      ),
      color-mix(
        in srgb,
        var(--mizu-surface) 85%,
        transparent
      )
    ) padding-box,
    var(--mizu-gradient) border-box;
}

/* ==========================================
   Icon
   ========================================== */

.mizu-toast__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 24px;
  height: 24px;
  flex-shrink: 0;

  color: var(--mizu-toast-accent);
  font-size: 1.25rem;
}

/* ==========================================
   Content
   ========================================== */

.mizu-toast__content {
  flex: 1;
  min-width: 0;
}

.mizu-toast__summary {
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
}

.mizu-toast__detail {
  margin-top: 0.2rem;

  font-size: 0.8rem;
  line-height: 1.5;

  color: var(--mizu-text-muted);

  overflow-wrap: anywhere;
}

/* ==========================================
   Close
   ========================================== */

.mizu-toast__close {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 24px;
  height: 24px;
  flex-shrink: 0;

  padding: 0;

  border: 0;
  border-radius: 0.375rem;

  background: transparent;
  color: var(--mizu-text-muted);

  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.mizu-toast__close:hover {
  background: var(--mizu-glass-bg-hover);
  color: var(--mizu-text);
}

.mizu-toast__close:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

.mizu-toast__close svg {
  width: 16px;
  height: 16px;
}

/* ==========================================
   Animation
   ========================================== */

.mizu-toast-enter-active,
.mizu-toast-leave-active,
.mizu-toast-move {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.mizu-toast-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.mizu-toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.mizu-toast-leave-active {
  position: absolute;
  width: 100%;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-toast-enter-active,
  .mizu-toast-leave-active,
  .mizu-toast-move,
  .mizu-toast__close {
    transition: none;
  }
}
</style>