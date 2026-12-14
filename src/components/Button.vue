<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },

  color: {
    type: String,
    default: '',
    validator: (value) =>
      [
        '',
        'blue',
        'green',
        'red',
        'amber',
        'cyan',
        'purple',
        'gray',
      ].includes(value),
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid', 'outlined', 'text'].includes(value),
  },

  rounded: {
    type: Boolean,
    default: true,
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  type: {
    type: String,
    default: 'button',
    validator: (value) =>
      ['button', 'submit', 'reset'].includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  block: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])

const classes = computed(() => [
  'mizu-component',
  'mizu-button',
  `mizu-button--${props.variant}`,
  `mizu-button--${props.size}`,

  {
    'mizu-glass': props.variant === 'glass',

    'mizu-glass--tinted':
      props.variant === 'glass' && !!props.color,

    'mizu-button--block': props.block,
    'mizu-button--rounded': props.rounded,
  },
])

const buttonStyle = computed(() => ({
  '--mizu-button-color': props.color
    ? `var(--mizu-${props.color})`
    : 'var(--mizu-gray)',
}))

function handleClick(event) {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="classes"
    :style="buttonStyle"
    @click="handleClick"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<style scoped>
/* ==========================================
   MizuUI - Button
   ========================================== */

.mizu-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  border-radius: 0.5rem;

  font-weight: 500;
  line-height: 1.2;
  letter-spacing: 0.01em;

  cursor: pointer;
  user-select: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Shape
   ========================================== */

.mizu-button--rounded {
  border-radius: var(--mizu-radius);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-button--sm {
  padding: 0.45rem 0.95rem;
  font-size: 0.875rem;
}

.mizu-button--md {
  padding: 0.7rem 1.35rem;
  font-size: 1rem;
}

.mizu-button--lg {
  padding: 0.95rem 1.9rem;
  font-size: 1.125rem;
}

/* ==========================================
   Glass
   ========================================== */

/*
  Glass appearance is managed by glass.css.
  This component only defines button typography.
*/

.mizu-button--glass {
  color: var(--mizu-text);
}

/* ==========================================
   Solid
   ========================================== */

.mizu-button--solid {
  color: #ffffff;
  background: var(--mizu-button-color);
  border: 1px solid transparent;
}

.mizu-button--solid:hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-button-color) 85%,
    black
  );
}

/* ==========================================
   Outlined
   ========================================== */

.mizu-button--outlined {
  color: var(--mizu-button-color);
  background: transparent;
  border: 1px solid var(--mizu-button-color);
}

.mizu-button--outlined:hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-button-color) 10%,
    transparent
  );
}

/* ==========================================
   Text
   ========================================== */

.mizu-button--text {
  color: var(--mizu-button-color);
  background: transparent;
  border: 1px solid transparent;
}

.mizu-button--text:hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-button-color) 10%,
    transparent
  );
}

/* ==========================================
   Common Behaviour
   ========================================== */

.mizu-button--block {
  display: flex;
  width: 100%;
}

.mizu-button:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

.mizu-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .mizu-button {
    transition: none;
  }
}

/* ==========================================
   Press Interaction
   ========================================== */

.mizu-button {
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.12s ease;
}

.mizu-button:active:not(:disabled) {
  transform: scale(0.97);
}
</style>