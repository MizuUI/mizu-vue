<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import Icon from '../../media/Icon/Icon.vue'
import { useToast } from '../../../composables/useToast.js'

/* ==========================================
   MizuUI - Toast
   ========================================== */

const props = defineProps({
  // Default for every toast; toast.add({ variant }) overrides it
  variant: {
    type: String,
    default: 'glass',
    validator: (value) => ['glass', 'solid'].includes(value),
  },
})

const { toasts, remove } = useToast()

/* ==========================================
   Top Layer

   A modal Dialog sits in the browser top layer,
   which z-index cannot rise above. The container
   is a manual popover so toasts stay visible and
   clickable above open dialogs.
   ========================================== */

const containerRef = ref(null)
let hideTimer = null

function raise() {
  const el = containerRef.value

  if (!el?.showPopover) return

  // Re-showing moves the container above anything opened since
  if (el.matches(':popover-open')) el.hidePopover()

  el.showPopover()
}

watch(
  () => toasts.value.length,
  async (count, previous) => {
    clearTimeout(hideTimer)

    if (count > 0) {
      await nextTick()

      if (count > previous) raise()
    } else {
      // Wait for the leave transition before hiding
      hideTimer = setTimeout(() => {
        if (containerRef.value?.matches(':popover-open')) {
          containerRef.value.hidePopover()
        }
      }, 500)
    }
  },
  { flush: 'post' }
)

onBeforeUnmount(() => clearTimeout(hideTimer))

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

function toastVariant(toast) {
  const variant = toast.variant || props.variant
  return variant === 'solid' ? 'solid' : 'glass'
}

function isGlass(toast) {
  return toastVariant(toast) === 'glass'
}

function toastClasses(toast) {
  return [
    `mizu-toast--${toast.severity}`,
    `mizu-toast--${toastVariant(toast)}`,
    `mizu-toast--color-${toastColor(toast)}`,
    { 'mizu-glass': isGlass(toast) },
  ]
}

/*
  Toast-local variables, all derived from existing tokens:

  --mizu-toast-accent       solid colour (icon)
  --mizu-toast-accent-fill  accent bar fill (colour or gradient)
  --mizu-toast-tint         glass colour wash (colour or gradient)
  --mizu-toast-glow         glass coloured elevation glow
  --mizu-toast-ring         glass inner rim (neutral glass only)

  glass -> neutral: faint slate wash, neutral glow, subtle rim
  mizu  -> brand gradient
  other -> matching colour token
*/
function toastStyle(toast) {
  const color = toastColor(toast)

  if (color === 'glass') {
    return {
      '--mizu-toast-accent': 'var(--mizu-text)',
      '--mizu-toast-accent-fill': 'var(--mizu-text-muted)',
      '--mizu-toast-tint': 'var(--mizu-text-muted)',
      '--mizu-toast-glow':
        'color-mix(in srgb, var(--mizu-text-muted) 30%, transparent)',
      '--mizu-toast-ring':
        'color-mix(in srgb, var(--mizu-text) 8%, transparent)',
    }
  }

  if (color === 'mizu') {
    return {
      '--mizu-toast-accent': 'var(--mizu-mizu)',
      '--mizu-toast-accent-fill': 'var(--mizu-gradient)',
      '--mizu-toast-tint': 'var(--mizu-gradient)',
      '--mizu-toast-glow': 'var(--mizu-glow)',
    }
  }

  const token = `var(--mizu-${color})`

  return {
    '--mizu-toast-accent': token,
    '--mizu-toast-accent-fill': token,
    '--mizu-toast-tint': token,
    '--mizu-toast-glow': `color-mix(in srgb, ${token} 35%, transparent)`,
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
      ref="containerRef"
      class="mizu-toast-container"
      popover="manual"
      role="region"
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
          :class="toastClasses(toast)"
          :style="toastStyle(toast)"
          :role="toast.severity === 'error' ? 'alert' : 'status'"
        >
          <!-- Specular Sheen (glass only) -->
          <span
            v-if="isGlass(toast)"
            class="mizu-toast__sheen"
            aria-hidden="true"
          />

          <!-- Accent Bar -->
          <span
            class="mizu-toast__accent"
            aria-hidden="true"
          />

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
  inset: 1.25rem 1.25rem auto auto;
  z-index: 9999;

  width: min(380px, calc(100vw - 2.5rem));
  height: auto;
  margin: 0;
  padding: 0;
  overflow: visible;

  border: 0;
  background: transparent;
  color: inherit;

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
   Toast - Shared Layout
   ========================================== */

.mizu-toast {
  position: relative;
  isolation: isolate;

  display: flex;
  align-items: flex-start;
  gap: 0.8rem;

  padding: 0.95rem 0.9rem 0.95rem 1.35rem;

  border-radius: 1rem;

  color: var(--mizu-text);
  font-family: var(--mizu-font-family);

  pointer-events: auto;
}

/* ==========================================
   Accent Bar - Shared
   ========================================== */

.mizu-toast__accent {
  position: absolute;
  top: 0.8rem;
  bottom: 0.8rem;
  left: 0.5rem;

  width: 3px;
  border-radius: 9999px;

  background: var(--mizu-toast-accent-fill);
}

/* ==========================================
   Icon - Shared
   ========================================== */

.mizu-toast__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2rem;
  height: 2rem;
  flex-shrink: 0;

  color: var(--mizu-toast-accent);
  font-size: 1.1rem;
}

/* ==========================================
   Glass Variant

   Base material (fill, highlight, edge ring,
   hover fill, fallback) comes from glass.css.
   No overflow: hidden - it clips the glass edge.
   ========================================== */

/* Deeper frost than standard controls */
.mizu-toast.mizu-glass {
  -webkit-backdrop-filter:
    blur(calc(var(--mizu-glass-blur) * 1.6))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(calc(var(--mizu-glass-blur) * 1.6))
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    var(--mizu-glass-shadow),
    inset 0 0 0 1px var(--mizu-toast-ring, transparent),
    0 12px 32px var(--mizu-glass-shadow-color),
    0 4px 20px var(--mizu-toast-glow);
}

.mizu-toast.mizu-glass:hover {
  box-shadow:
    var(--mizu-glass-shadow),
    inset 0 0 0 1px var(--mizu-toast-ring, transparent),
    0 14px 36px var(--mizu-glass-shadow-color),
    0 6px 26px var(--mizu-toast-glow);
}

/* ==========================================
   Toast Colour Wash

   A simple translucent gradient avoids
   masked layers and negative stacking.
   ========================================== */

.mizu-toast.mizu-glass::before {
  content: '';

  position: absolute;
  inset: 0;
  z-index: 0;

  border-radius: inherit;

  background: linear-gradient(
    100deg,
    color-mix(
      in srgb,
      var(--mizu-toast-accent) 18%,
      transparent
    ) 0%,
    color-mix(
      in srgb,
      var(--mizu-toast-accent) 8%,
      transparent
    ) 50%,
    transparent 100%
  );

  pointer-events: none;
}

/* ==========================================
   Specular Sheen
   ========================================== */

.mizu-toast__sheen {
  position: absolute;
  inset: 0;
  z-index: 0;

  border-radius: inherit;

  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--mizu-white) 20%, transparent),
    transparent 55%
  );

  pointer-events: none;
}

/* ==========================================
   Toast Foreground
   ========================================== */

.mizu-toast__accent,
.mizu-toast__icon,
.mizu-toast__content,
.mizu-toast__close {
  position: relative;
  z-index: 1;
}

.mizu-glass .mizu-toast__accent {
  box-shadow: 0 0 8px var(--mizu-toast-glow);
}

/* Icon badge */
.mizu-glass .mizu-toast__icon {
  border-radius: 50%;

  background: color-mix(
    in srgb,
    var(--mizu-toast-accent) 16%,
    var(--mizu-glass-bg)
  );

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 35%, transparent),
    inset 0 0 0 1px var(--mizu-glass-border),
    0 0 16px var(--mizu-toast-glow);
}

@media (prefers-color-scheme: dark) {
  .mizu-toast.mizu-glass::before {
    opacity: 0.3;
  }

  .mizu-toast__sheen {
    opacity: 0.45;
  }

  .mizu-glass .mizu-toast__icon {
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 12%, transparent),
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 18px var(--mizu-toast-glow);
  }
}

/* ==========================================
   Glass Variant - Neutral Glass Colour

   Placed after the dark-mode rules; extra
   classes so it wins in both schemes.
   ========================================== */

.mizu-toast.mizu-glass.mizu-toast--color-glass::before {
  opacity: 0.12;
}

/* Accent: a translucent sliver of glass */
.mizu-glass.mizu-toast--color-glass .mizu-toast__accent {
  width: 4px;

  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--mizu-white) 85%, transparent) 0%,
    color-mix(in srgb, var(--mizu-white) 35%, transparent) 50%,
    color-mix(in srgb, var(--mizu-white) 60%, transparent) 100%
  );

  box-shadow:
    inset 0 0 0 1px var(--mizu-toast-ring),
    0 0 8px color-mix(in srgb, var(--mizu-white) 50%, transparent);
}

/* Icon: a frosted bead of glass */
.mizu-glass.mizu-toast--color-glass .mizu-toast__icon {
  background:
    radial-gradient(
      120% 90% at 50% 0%,
      color-mix(in srgb, var(--mizu-white) 85%, transparent) 0%,
      color-mix(in srgb, var(--mizu-white) 35%, transparent) 55%,
      color-mix(in srgb, var(--mizu-white) 50%, transparent) 100%
    );

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 90%, transparent),
    inset 0 -1px 2px color-mix(in srgb, var(--mizu-white) 40%, transparent),
    inset 0 0 0 1px var(--mizu-toast-ring),
    0 0 14px color-mix(in srgb, var(--mizu-white) 55%, transparent);
}

@media (prefers-color-scheme: dark) {
  .mizu-glass.mizu-toast--color-glass .mizu-toast__accent {
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--mizu-white) 45%, transparent) 0%,
      color-mix(in srgb, var(--mizu-white) 15%, transparent) 50%,
      color-mix(in srgb, var(--mizu-white) 30%, transparent) 100%
    );

    box-shadow:
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 8px color-mix(in srgb, var(--mizu-white) 15%, transparent);
  }

  .mizu-glass.mizu-toast--color-glass .mizu-toast__icon {
    background:
      radial-gradient(
        120% 90% at 50% 0%,
        color-mix(in srgb, var(--mizu-white) 30%, transparent) 0%,
        color-mix(in srgb, var(--mizu-white) 10%, transparent) 55%,
        color-mix(in srgb, var(--mizu-white) 18%, transparent) 100%
      );

    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 14px color-mix(in srgb, var(--mizu-white) 12%, transparent);
  }
}

/* ==========================================
   Solid Variant

   The original Toast: an opaque surface with
   a colour line down the left edge. Colour is
   an accent only; the surface stays neutral.
   No shared glass edge, so overflow: hidden
   is safe and clips the line to the corners.
   ========================================== */

.mizu-toast--solid {
  overflow: hidden;

  border: 1px solid var(--mizu-glass-border);

  background: color-mix(
    in srgb,
    var(--mizu-surface) 85%,
    transparent
  );

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 25%, transparent),
    0 8px 24px var(--mizu-glass-shadow-color);
}

/* Flush full-height line, clipped by the radius */
.mizu-toast--solid .mizu-toast__accent {
  top: 0;
  bottom: 0;
  left: 0;

  border-radius: 0;
}

/* Neutral solid uses the text colour for the line */
.mizu-toast--solid.mizu-toast--color-glass .mizu-toast__accent {
  background: var(--mizu-text);
}

/* Plain icon, no badge */
.mizu-toast--solid .mizu-toast__icon {
  width: 24px;
  height: 24px;

  font-size: 1.25rem;
}

/* ==========================================
   Content
   ========================================== */

.mizu-toast__content {
  flex: 1;
  min-width: 0;

  padding-top: 0.1rem;
}

.mizu-toast__summary {
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
}

/* Slightly stronger than muted so it stays
   readable over coloured washes */
.mizu-toast__detail {
  margin-top: 0.2rem;

  font-size: 0.8rem;
  line-height: 1.5;

  color: color-mix(
    in srgb,
    var(--mizu-text) 35%,
    var(--mizu-text-muted)
  );

  overflow-wrap: anywhere;
}

/* ==========================================
   Close
   ========================================== */

.mizu-toast__close {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 1.75rem;
  height: 1.75rem;
  flex-shrink: 0;

  padding: 0;

  border: 0;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text-muted);

  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.mizu-toast__close:hover {
  background: var(--mizu-glass-bg-hover);
  color: var(--mizu-text);

  box-shadow: inset 0 0 0 1px var(--mizu-glass-border);
}

.mizu-toast__close:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

.mizu-toast__close svg {
  width: 15px;
  height: 15px;
}

/* ==========================================
   Animation
   ========================================== */

.mizu-toast-enter-active {
  transition:
    opacity 0.3s ease,
    transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-toast-leave-active {
  position: absolute;
  width: 100%;

  transition:
    opacity 0.2s ease-in,
    transform 0.2s ease-in;
}

.mizu-toast-move {
  transition: transform 0.3s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-toast-enter-from {
  opacity: 0;
  transform: translateX(24px) scale(0.97);
}

.mizu-toast-leave-to {
  opacity: 0;
  transform: translateX(24px) scale(0.98);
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

  .mizu-toast-enter-from,
  .mizu-toast-leave-to {
    transform: none;
  }
}
</style>