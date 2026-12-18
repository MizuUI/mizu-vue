<script setup>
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

function toastClasses(toast) {
  return [
    'mizu-glass',
    `mizu-toast--${toast.severity}`,
    `mizu-toast--color-${toastColor(toast)}`,
  ]
}

/*
  Toast-local variables, all derived from existing tokens:

  --mizu-toast-accent       solid colour (icon, focus of the glow)
  --mizu-toast-accent-fill  accent bar fill (colour or gradient)
  --mizu-toast-tint         colour wash behind the content
                            (colour or gradient, so Mizu works too)
  --mizu-toast-glow         coloured elevation glow
  --mizu-toast-ring         optional inner rim (glass only)

  glass -> neutral frosted glass: faint slate wash,
           neutral glow and a subtle rim for definition
  mizu  -> brand gradient wash
  other -> wash using the matching colour token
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
          :class="toastClasses(toast)"
          :style="toastStyle(toast)"
          :role="toast.severity === 'error' ? 'alert' : 'status'"
        >
          <!-- Specular Sheen -->
          <span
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

   Base material (fill, highlight, edge ring,
   hover fill, fallback) comes from glass.css.
   Toast deepens the frost and elevation only.
   No overflow: hidden - it clips the glass edge.
   ========================================== */

.mizu-toast {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;

  padding: 0.95rem 0.9rem 0.95rem 1.35rem;

  border-radius: 1rem;

  color: var(--mizu-text);
  font-family: var(--mizu-font-family);

  pointer-events: auto;
}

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
   Colour Wash

   Strongest behind the icon, fading across
   the toast. Works for colours and the Mizu
   gradient alike. ::after is reserved for
   the shared glass edge.
   ========================================== */

.mizu-toast::before {
  content: '';

  position: absolute;
  inset: 0;
  z-index: -1;

  border-radius: inherit;

  background: var(--mizu-toast-tint, none);
  opacity: 0.22;

  -webkit-mask-image: linear-gradient(
    100deg,
    #000 0%,
    rgba(0, 0, 0, 0.5) 50%,
    rgba(0, 0, 0, 0.25) 100%
  );

  mask-image: linear-gradient(
    100deg,
    #000 0%,
    rgba(0, 0, 0, 0.5) 50%,
    rgba(0, 0, 0, 0.25) 100%
  );

  pointer-events: none;
}

/* ==========================================
   Specular Sheen

   Light catching the top of the glass.
   Painted above the wash, below content.
   ========================================== */

.mizu-toast__sheen {
  position: absolute;
  inset: 0;
  z-index: -1;

  border-radius: inherit;

  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.3) 0%,
    rgba(255, 255, 255, 0.08) 35%,
    transparent 60%
  );

  pointer-events: none;
}

/* ==========================================
   Accent Bar
   ========================================== */

.mizu-toast__accent {
  position: absolute;
  top: 0.8rem;
  bottom: 0.8rem;
  left: 0.5rem;

  width: 3px;
  border-radius: 9999px;

  background: var(--mizu-toast-accent-fill);

  box-shadow: 0 0 8px var(--mizu-toast-glow);
}

/* ==========================================
   Icon Badge
   ========================================== */

.mizu-toast__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 2rem;
  height: 2rem;
  flex-shrink: 0;

  border-radius: 50%;

  background: color-mix(
    in srgb,
    var(--mizu-toast-accent) 16%,
    var(--mizu-glass-bg)
  );

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    inset 0 0 0 1px var(--mizu-glass-border),
    0 0 16px var(--mizu-toast-glow);

  color: var(--mizu-toast-accent);
  font-size: 1.1rem;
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
   Dark Mode
   ========================================== */

@media (prefers-color-scheme: dark) {
  .mizu-toast::before {
    opacity: 0.3;
  }

  .mizu-toast__sheen {
    opacity: 0.45;
  }

  .mizu-toast__icon {
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.12),
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 18px var(--mizu-toast-glow);
  }
}

/* ==========================================
   Neutral Glass

   A faint slate wash for depth; stays neutral.
   Two classes and placed after Dark Mode so it
   wins in both colour schemes.
   ========================================== */

.mizu-toast.mizu-toast--color-glass::before {
  opacity: 0.12;
}

/* Glass accent: a translucent sliver of glass,
   not a solid grey stroke */
.mizu-toast--color-glass .mizu-toast__accent {
  width: 4px;

  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.85) 0%,
    rgba(255, 255, 255, 0.35) 50%,
    rgba(255, 255, 255, 0.6) 100%
  );

  box-shadow:
    inset 0 0 0 1px var(--mizu-toast-ring),
    0 0 8px rgba(255, 255, 255, 0.5);
}

@media (prefers-color-scheme: dark) {
  .mizu-toast--color-glass .mizu-toast__accent {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.45) 0%,
      rgba(255, 255, 255, 0.15) 50%,
      rgba(255, 255, 255, 0.3) 100%
    );

    box-shadow:
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 8px rgba(255, 255, 255, 0.15);
  }
}

/* Glass icon badge: a frosted bead of glass,
   not a grey disc */
.mizu-toast--color-glass .mizu-toast__icon {
  background:
    radial-gradient(
      120% 90% at 50% 0%,
      rgba(255, 255, 255, 0.85) 0%,
      rgba(255, 255, 255, 0.35) 55%,
      rgba(255, 255, 255, 0.5) 100%
    );

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -1px 2px rgba(255, 255, 255, 0.4),
    inset 0 0 0 1px var(--mizu-toast-ring),
    0 0 14px rgba(255, 255, 255, 0.55);
}

@media (prefers-color-scheme: dark) {
  .mizu-toast--color-glass .mizu-toast__icon {
    background:
      radial-gradient(
        120% 90% at 50% 0%,
        rgba(255, 255, 255, 0.3) 0%,
        rgba(255, 255, 255, 0.1) 55%,
        rgba(255, 255, 255, 0.18) 100%
      );

    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.3),
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 14px rgba(255, 255, 255, 0.12);
  }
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