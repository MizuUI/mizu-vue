<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  for: {
    type: String,
    default: undefined,
  },
  variant: {
    type: String,
    default: 'standard',
    validator: (value) =>
      ['standard', 'inline', 'floating'].includes(value),
  },
  required: {
    type: Boolean,
    default: false,
  },
  invalid: {
    type: Boolean,
    default: false,
  },
  floating: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const classes = computed(() => [
  'mizu-label',
  `mizu-label--${props.variant}`,
  {
    'mizu-label--floating-active':
      props.variant === 'floating' && props.floating,
    'mizu-label--required': props.required,
    'mizu-label--invalid': props.invalid,
    'mizu-label--disabled': props.disabled,
  },
])
</script>

<template>
  <label
    :for="props.for"
    :class="classes"
  >
    <span class="mizu-label__text">
      <slot>{{ label }}</slot>
    </span>

    <span
      v-if="required"
      class="mizu-label__required"
      aria-hidden="true"
    >
      *
    </span>
  </label>
</template>

<style scoped>
/* ==========================================
   MizuUI - Label
   ========================================== */

.mizu-label {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;

  position: relative;

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  line-height: 1.4;

  color: var(--mizu-text);

  cursor: pointer;
  user-select: none;

  transition:
    color 0.18s ease,
    font-size 0.18s ease,
    transform 0.18s ease;
}

/* ==========================================
   Standard
   ========================================== */

.mizu-label--standard {
  position: relative;
}

/* ==========================================
   Inline
   ========================================== */

.mizu-label--inline {
  position: relative;
  white-space: nowrap;
}

/* ==========================================
   Floating - Resting
   ========================================== */

.mizu-label--floating {
  position: absolute;
  z-index: 2;

  top: 50%;
  left: 1rem;

  max-width: calc(100% - 2rem);

  transform: translateY(-50%);

  color: var(--mizu-text-muted);

  pointer-events: none;
  white-space: nowrap;

  transition:
    top 0.18s ease,
    left 0.18s ease,
    transform 0.18s ease,
    font-size 0.18s ease,
    color 0.18s ease,
    opacity 0.18s ease;
}

/* ==========================================
   Floating - Active
   ========================================== */

.mizu-label--floating-active {
  top: 0;
  left: 0.85rem;

  transform: translateY(-50%);

  font-size: 0.6875rem;
  font-weight: 500;

  color: var(--mizu-text);
}

/* ==========================================
   Floating Glass Surface
   ========================================== */

.mizu-label--floating-active::before {
  content: '';

  position: absolute;
  z-index: -1;

  inset: -0.1rem -0.35rem;

  border-radius: 0.375rem;

  background: color-mix(
    in srgb,
    var(--mizu-glass-bg) 65%,
    var(--mizu-surface)
  );

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  border: 1px solid color-mix(
    in srgb,
    var(--mizu-glass-border) 45%,
    transparent
  );
}

/* ==========================================
   Required
   ========================================== */

.mizu-label__required {
  color: var(--mizu-red);
  font-weight: 700;
}

/* ==========================================
   Invalid
   ========================================== */

.mizu-label--invalid {
  color: var(--mizu-red);
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-label--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-label {
    transition: none;
  }
}
</style>