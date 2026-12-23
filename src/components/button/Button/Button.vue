<script setup>
import { computed, ref } from 'vue'
import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Button
   ========================================== */

const props = defineProps({
  label: {
    type: String,
    default: '',
  },

  icon: {
    type: String,
    default: '',
  },

  iconPos: {
    type: String,
    default: 'left',
    validator: (value) => ['left', 'right'].includes(value),
  },

  color: {
    type: String,
    default: 'glass',
    validator: (value) =>
      [
        'glass',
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

  ripple: {
    type: Boolean,
    default: false,
  },

  sheen: {
    type: Boolean,
    default: false,
  },

  lift: {
    type: Boolean,
    default: false,
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },

  type: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  block: {
    type: Boolean,
    default: false,
  },

  // Blocks clicks and shows a spinner, for example while submitting
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])

/* ==========================================
   Classes
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-button',
  `mizu-button--${props.variant}`,
  `mizu-button--${props.size}`,
  `mizu-button--color-${props.color}`,
  {
    'mizu-glass': props.variant === 'glass',
    'mizu-glass--interactive': props.variant === 'glass',
    'mizu-button--block': props.block,
    'mizu-button--colored': props.color !== 'glass',
    'mizu-button--rounded': props.rounded,
    'mizu-button--sheen': props.sheen,
    'mizu-button--lift': props.lift,
    'mizu-button--loading': props.loading,
    'mizu-button--icon-only': props.icon && !props.label,
  },
])

/* ==========================================
   Colour
   ========================================== */

// Glass is the default untinted appearance.
// Other variants retain the existing grey
// fallback when no colour is selected.

const buttonStyle = computed(() => ({
  '--mizu-button-color':
    props.color === 'glass'
      ? 'var(--mizu-gray)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Icon
   ========================================== */

// Accepts "mi mi-save", "mi-save" or "save"
const iconName = computed(() =>
  props.icon.trim().replace(/^(mi\s+)?mi-/, '')
)

// Mizu outlined/text buttons use gradient text,
// so their icons need a solid colour.
const iconColor = computed(() =>
  props.color === 'mizu' &&
  (props.variant === 'outlined' || props.variant === 'text')
    ? 'var(--mizu-mizu)'
    : undefined
)

/* ==========================================
   Ripple
   ========================================== */

const ripples = ref([])
let rippleId = 0

function createRipple(event) {
  if (!props.ripple || props.disabled || props.loading) return

  const rect = event.currentTarget.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height) * 2

  ripples.value.push({
    id: ++rippleId,
    x: event.clientX - rect.left - size / 2,
    y: event.clientY - rect.top - size / 2,
    size,
  })
}

function removeRipple(id) {
  ripples.value = ripples.value.filter(
    (ripple) => ripple.id !== id
  )
}

/* ==========================================
   Click
   ========================================== */

function handleClick(event) {
  if (props.loading) {
    event.preventDefault()
    return
  }

  if (!props.disabled) {
    emit('click', event)
  }
}

const buttonRef = ref(null)

defineExpose({
  focus: (options) => buttonRef.value?.focus(options),
})
</script>

<template>
  <button
    ref="buttonRef"
    :type="type"
    :disabled="disabled"
    :aria-busy="loading || undefined"
    :class="classes"
    :style="buttonStyle"
    @pointerdown="createRipple"
    @click="handleClick"
  >
    <span class="mizu-button__content">
      <span
        v-if="loading"
        class="mizu-button__spinner"
        aria-hidden="true"
      />

      <slot>
        <Icon
          v-if="icon && !loading && iconPos === 'left'"
          :name="iconName"
          :color="iconColor"
          class="mizu-button__icon"
        />

        <span v-if="label">{{ label }}</span>

        <Icon
          v-if="icon && iconPos === 'right'"
          :name="iconName"
          :color="iconColor"
          class="mizu-button__icon"
        />
      </slot>
    </span>

    <span
      v-for="item in ripples"
      :key="item.id"
      class="mizu-button__ripple"
      :style="{
        left: `${item.x}px`,
        top: `${item.y}px`,
        width: `${item.size}px`,
        height: `${item.size}px`,
      }"
      aria-hidden="true"
      @animationend="removeRipple(item.id)"
    />
  </button>
</template>

<style scoped>
/* ==========================================
   MizuUI - Button
   ========================================== */

.mizu-button {
  position: relative;
  overflow: hidden;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  border-radius: 0.5rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.01em;

  cursor: pointer;
  user-select: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease,
    filter 0.2s ease;
}

.mizu-button__content {
  position: relative;
  z-index: 1;

  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

/* ==========================================
   Icons
   ========================================== */

.mizu-button__icon {
  font-size: 1em;
  line-height: 1;
}

/* Icon-only buttons are square, or circular when rounded */
.mizu-button--icon-only.mizu-button--sm {
  padding: 0.45rem;
}

.mizu-button--icon-only.mizu-button--md {
  padding: 0.7rem;
}

.mizu-button--icon-only.mizu-button--lg {
  padding: 0.95rem;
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

/* Small */
.mizu-button--sm {
  min-height: var(--mizu-control-height-sm);
  padding: 0 var(--mizu-control-padding-sm);
  font-size: var(--mizu-font-size-sm);
}

/* Medium - Default */
.mizu-button--md {
  min-height: var(--mizu-control-height-md);
  padding: 0 var(--mizu-control-padding-md);
  font-size: var(--mizu-font-size-md);
}

/* Large */
.mizu-button--lg {
  min-height: var(--mizu-control-height-lg);
  padding: 0 var(--mizu-control-padding-lg);
  font-size: var(--mizu-font-size-lg);
}

/* ==========================================
   Glass Colour Tint
   ========================================== */

.mizu-button--glass.mizu-button--colored {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-button-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-button-color) 45%,
    transparent
  );
}

/* ==========================================
   Mizu Glass - Translucent Brand Gradient
   ========================================== */

.mizu-button--glass.mizu-button--color-mizu {
  --mizu-glass-bg: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 35%, transparent) 0%,
    color-mix(in srgb, var(--mizu-brand-violet) 35%, transparent) 35%,
    color-mix(in srgb, var(--mizu-brand-cyan) 35%, transparent) 100%
  );

  --mizu-glass-bg-hover: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 45%, transparent) 0%,
    color-mix(in srgb, var(--mizu-brand-violet) 45%, transparent) 35%,
    color-mix(in srgb, var(--mizu-brand-cyan) 45%, transparent) 100%
  );
}

/* ==========================================
   Solid
   ========================================== */

.mizu-button--solid {
  color: var(--mizu-white);
  border: 1px solid color-mix(in srgb, var(--mizu-white) 35%, transparent);

  /* Softened fill with a gentle gloss, so solid sits in the glass family */
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--mizu-white) 24%, transparent),
      transparent 60%
    ),
    color-mix(in srgb, var(--mizu-button-color) 78%, transparent);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 40%, transparent),
    0 6px 16px -8px color-mix(in srgb, var(--mizu-button-color) 55%, transparent);
}

.mizu-button--solid:hover:not(:disabled) {
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--mizu-white) 30%, transparent),
      transparent 60%
    ),
    color-mix(in srgb, var(--mizu-button-color) 88%, transparent);
}

/* White solid needs dark text */
.mizu-button--solid.mizu-button--color-white {
  color: var(--mizu-black);
}

/* ==========================================
   Mizu Solid - Brand Gradient
   ========================================== */

.mizu-button--solid.mizu-button--color-mizu {
  border: 0;
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--mizu-white) 22%, transparent),
      transparent 60%
    ),
    var(--mizu-gradient);
  text-shadow: 0 1px 1px color-mix(in srgb, var(--mizu-shade) 15%, transparent);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--mizu-shade) 12%, transparent),
    0 8px 20px -8px var(--mizu-glow),
    0 1px 2px color-mix(in srgb, var(--mizu-ink) 20%, transparent);
}

/* Darken the gradient on hover */
.mizu-button--solid.mizu-button--color-mizu:hover:not(:disabled) {
  background:
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--mizu-white) 22%, transparent),
      transparent 60%
    ),
    var(--mizu-gradient);
  filter: brightness(0.94);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--mizu-shade) 12%, transparent),
    0 14px 28px -10px var(--mizu-glow),
    0 1px 2px color-mix(in srgb, var(--mizu-ink) 20%, transparent);
}

/* Darken further while pressed */
.mizu-button--solid.mizu-button--color-mizu:active:not(:disabled) {
  filter: brightness(0.86);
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
   Mizu Gradient Text
   ========================================== */

.mizu-button--color-mizu.mizu-button--text .mizu-button__content,
.mizu-button--color-mizu.mizu-button--outlined .mizu-button__content {
  background: var(--mizu-gradient);
  background-clip: text;
  -webkit-background-clip: text;

  color: transparent;
  -webkit-text-fill-color: transparent;
}

/* ==========================================
   Mizu Gradient Outline
   ========================================== */

.mizu-button--color-mizu.mizu-button--outlined {
  border: 1px solid transparent;
  background: transparent;
}

.mizu-button--color-mizu.mizu-button--outlined::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;

  padding: 1px;
  border-radius: inherit;

  background: var(--mizu-gradient);

  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);

  -webkit-mask-composite: xor;
  mask-composite: exclude;

  pointer-events: none;
}

.mizu-button--color-mizu.mizu-button--outlined:hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-mizu) 10%,
    transparent
  );
}

.mizu-button--color-mizu.mizu-button--text {
  background: transparent;
  border: 1px solid transparent;
}

/* ==========================================
   Optional Sheen
   ========================================== */

.mizu-button--sheen::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;

  border-radius: inherit;
  pointer-events: none;

  background: linear-gradient(
    105deg,
    transparent 35%,
    color-mix(in srgb, var(--mizu-white) 35%, transparent) 50%,
    transparent 65%
  );

  background-size: 250% 100%;
  background-position: 150% 0;
}

.mizu-button--sheen:hover:not(:disabled)::before {
  background-position: -50% 0;
  transition: background-position 700ms ease-out;
}

/* ==========================================
   Optional Lift
   ========================================== */

.mizu-button--lift:hover:not(:disabled) {
  transform: translateY(-3px);
}

.mizu-button--lift:active:not(:disabled) {
  transform: translateY(-1px) scale(0.98);
}

/* ==========================================
   Ripple
   ========================================== */

.mizu-button__ripple {
  position: absolute;
  z-index: 0;

  border-radius: 50%;
  background: currentColor;
  opacity: 0.25;

  pointer-events: none;
  transform: scale(0);
  animation: mizu-ripple 600ms ease-out forwards;
}

@keyframes mizu-ripple {
  to {
    transform: scale(1);
    opacity: 0;
  }
}

/* ==========================================
   Common Behaviour
   ========================================== */

.mizu-button--block {
  display: flex;
  width: 100%;
}

.mizu-button:active:not(:disabled) {
  transform: scale(0.98);
}

/* ==========================================
   Loading
   ========================================== */

.mizu-button--loading {
  cursor: progress;
}

.mizu-button__spinner {
  flex: none;

  width: 1em;
  height: 1em;

  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;

  animation: mizu-button-spin 0.7s linear infinite;
}

@keyframes mizu-button-spin {
  to {
    transform: rotate(360deg);
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-button {
    transition: none;
  }

  .mizu-button:active,
  .mizu-button--lift:hover:not(:disabled),
  .mizu-button--lift:active:not(:disabled) {
    transform: none;
  }

  .mizu-button__ripple,
  .mizu-button--sheen::before {
    display: none;
  }

  .mizu-button__spinner {
    animation-duration: 2s;
  }
}
</style>