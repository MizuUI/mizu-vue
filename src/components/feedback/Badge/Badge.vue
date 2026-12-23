<script setup>
import { computed, useSlots } from 'vue'

/* ==========================================
   MizuUI - Badge

   Small count or status indicator. Used on its
   own it is an inline pill; wrapping content in
   the default slot overlays it on a corner.
   ========================================== */

defineOptions({
  name: 'Badge',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  value: {
    type: [Number, String],
    default: '',
  },

  max: {
    type: Number,
    default: 0,
  },

  dot: {
    type: Boolean,
    default: false,
  },

  showZero: {
    type: Boolean,
    default: false,
  },

  position: {
    type: String,
    default: 'top-right',
    validator: (value) =>
      ['top-right', 'top-left', 'bottom-right', 'bottom-left'].includes(value),
  },

  label: {
    type: String,
    default: '',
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

  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
})

const slots = useSlots()

/* ==========================================
   Display
   ========================================== */

const wraps = computed(() => !!slots.default)

const displayValue = computed(() => {
  const { value, max } = props

  if (typeof value === 'number' && max > 0 && value > max) {
    return `${max}+`
  }

  return String(value)
})

const hasValue = computed(() => {
  if (props.value === '' || props.value === null || props.value === undefined) {
    return false
  }

  const isZero = Number(props.value) === 0 && String(props.value).trim() !== ''

  return !isZero || props.showZero
})

const visible = computed(() => !wraps.value || props.dot || hasValue.value)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-badge',
  `mizu-badge--${props.size}`,
  `mizu-badge--${props.color}`,
  {
    'mizu-badge--dot': props.dot,
    'mizu-badge--overlay': wraps.value,
    [`mizu-badge--${props.position}`]: wraps.value,
  },
])

const badgeStyle = computed(() => ({
  '--mizu-badge-color':
    props.color === 'glass' ? 'var(--mizu-text)' : `var(--mizu-${props.color})`,
}))
</script>

<template>
  <span v-if="wraps" class="mizu-badge-wrapper">
    <slot />

    <span
      v-if="visible"
      :class="classes"
      :style="badgeStyle"
      :role="label ? 'status' : undefined"
      :aria-label="label || undefined"
      :aria-hidden="dot && !label ? 'true' : undefined"
    >
      <template v-if="!dot">{{ displayValue }}</template>
    </span>
  </span>

  <span
    v-else
    :class="classes"
    :style="badgeStyle"
    :role="dot && label ? 'status' : undefined"
    :aria-label="dot && label ? label : undefined"
    :aria-hidden="dot && !label ? 'true' : undefined"
  >
    <template v-if="!dot">{{ displayValue }}</template>
  </span>
</template>

<style scoped>
/* ==========================================
   MizuUI - Badge
   ========================================== */

.mizu-badge-wrapper {
  position: relative;
  display: inline-flex;
  vertical-align: middle;
}

.mizu-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  min-width: var(--mizu-badge-size);
  height: var(--mizu-badge-size);
  padding: 0 var(--mizu-badge-padding);

  border-radius: var(--mizu-radius);

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-badge-font-size);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;

  color: var(--mizu-white);
  background: var(--mizu-badge-color);
}

.mizu-badge--sm {
  --mizu-badge-size: 1rem;
  --mizu-badge-padding: 0.3125rem;
  --mizu-badge-font-size: 0.625rem;
}

.mizu-badge--md {
  --mizu-badge-size: 1.25rem;
  --mizu-badge-padding: 0.375rem;
  --mizu-badge-font-size: 0.75rem;
}

.mizu-badge--lg {
  --mizu-badge-size: 1.5rem;
  --mizu-badge-padding: 0.5rem;
  --mizu-badge-font-size: 0.8125rem;
}

/* ==========================================
   Default Glass
   ========================================== */

.mizu-badge--glass {
  color: var(--mizu-text);

  background: var(--mizu-glass-bg);
  border: 1px solid var(--mizu-glass-border);

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow: var(--mizu-glass-shadow);
}

/* ==========================================
   Colour Contrast
   ========================================== */

.mizu-badge--white {
  color: var(--mizu-ink);
}

.mizu-badge--amber,
.mizu-badge--cyan,
.mizu-badge--green {
  color: var(--mizu-ink);
}

/* ==========================================
   Mizu Gradient
   ========================================== */

.mizu-badge--mizu {
  background: var(--mizu-gradient);
}

/* ==========================================
   Dot
   ========================================== */

.mizu-badge--dot {
  min-width: 0;
  padding: 0;

  --mizu-badge-size: 0.5rem;
}

.mizu-badge--dot.mizu-badge--lg {
  --mizu-badge-size: 0.75rem;
}

.mizu-badge--dot.mizu-badge--sm {
  --mizu-badge-size: 0.375rem;
}

.mizu-badge--dot {
  width: var(--mizu-badge-size);
}

/* ==========================================
   Corner Overlay
   ========================================== */

.mizu-badge--overlay {
  position: absolute;
  z-index: 1;

  /* Ring separates the indicator from the content beneath */
  box-shadow: 0 0 0 2px var(--mizu-surface);
}

.mizu-badge--top-right {
  top: 0;
  right: 0;
  transform: translate(50%, -50%);
}

.mizu-badge--top-left {
  top: 0;
  left: 0;
  transform: translate(-50%, -50%);
}

.mizu-badge--bottom-right {
  bottom: 0;
  right: 0;
  transform: translate(50%, 50%);
}

.mizu-badge--bottom-left {
  bottom: 0;
  left: 0;
  transform: translate(-50%, 50%);
}
</style>
