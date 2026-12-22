<script setup>
import { computed } from 'vue'

/* ==========================================
   MizuUI - ProgressBar
   ========================================== */

const props = defineProps({
  value: {
    type: Number,
    default: 0,
  },

  max: {
    type: Number,
    default: 100,
    validator: (value) =>
      Number.isFinite(value) && value > 0,
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['solid', 'glass'].includes(value),
  },

  color: {
    type: String,
    default: 'mizu',
    validator: (value) =>
      [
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
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  showValue: {
    type: Boolean,
    default: true,
  },

  label: {
    type: String,
    default: '',
  },

  indeterminate: {
    type: Boolean,
    default: false,
  },

  striped: {
    type: Boolean,
    default: false,
  },

  animated: {
    type: Boolean,
    default: true,
  },
})

/* ==========================================
   Value
   ========================================== */

const maximum = computed(() => {
  const max = Number(props.max)

  return Number.isFinite(max) && max > 0
    ? max
    : 100
})

const clampedValue = computed(() => {
  const value = Number(props.value)

  if (!Number.isFinite(value)) return 0

  return Math.min(
    maximum.value,
    Math.max(0, value)
  )
})

const percentage = computed(() =>
  (clampedValue.value / maximum.value) * 100
)

const formattedValue = computed(() =>
  `${Math.round(percentage.value)}%`
)

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-progress',
  `mizu-progress--${props.variant}`,
  `mizu-progress--${props.color}`,
  `mizu-progress--${props.size}`,
  {
    'mizu-progress--indeterminate': props.indeterminate,
    'mizu-progress--striped': props.striped,
    'mizu-progress--animated': props.animated,
  },
])

const fillStyle = computed(() => ({
  width: props.indeterminate
    ? undefined
    : `${percentage.value}%`,
}))
</script>

<template>
  <div
    :class="classes"
    role="progressbar"
    :aria-label="label || 'Progress'"
    :aria-valuemin="indeterminate ? undefined : 0"
    :aria-valuemax="indeterminate ? undefined : maximum"
    :aria-valuenow="indeterminate ? undefined : clampedValue"
    :aria-valuetext="indeterminate ? 'In progress' : formattedValue"
  >
    <!-- ======================================
         Header
         ====================================== -->

    <div
      v-if="label || (showValue && !indeterminate)"
      class="mizu-progress__header"
    >
      <span
        v-if="label"
        class="mizu-progress__label"
      >
        {{ label }}
      </span>

      <span
        v-if="showValue && !indeterminate"
        class="mizu-progress__value"
      >
        {{ formattedValue }}
      </span>
    </div>

    <!-- ======================================
         Track
         ====================================== -->

    <div
      class="mizu-progress__track"
      :class="{
        'mizu-glass': variant === 'glass',
      }"
      aria-hidden="true"
    >
      <div
        class="mizu-progress__fill"
        :style="fillStyle"
      />
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - ProgressBar
   ========================================== */

.mizu-progress {
  --mizu-progress-height: 0.75rem;
  --mizu-progress-color: var(--mizu-mizu);
  --mizu-progress-fill: var(--mizu-gradient);

  --mizu-progress-stripe-size: 1rem;
  --mizu-progress-stripe:
    color-mix(in srgb, var(--mizu-white) 22%, transparent);

  --mizu-progress-indeterminate-width: 35%;

  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

/* ==========================================
   Colours

   Uses shared MizuUI design tokens.
   ========================================== */

.mizu-progress--mizu {
  --mizu-progress-color: var(--mizu-mizu);
  --mizu-progress-fill: var(--mizu-gradient);
}

.mizu-progress--blue {
  --mizu-progress-color: var(--mizu-blue);
  --mizu-progress-fill: var(--mizu-blue);
}

.mizu-progress--green {
  --mizu-progress-color: var(--mizu-green);
  --mizu-progress-fill: var(--mizu-green);
}

.mizu-progress--red {
  --mizu-progress-color: var(--mizu-red);
  --mizu-progress-fill: var(--mizu-red);
}

.mizu-progress--amber {
  --mizu-progress-color: var(--mizu-amber);
  --mizu-progress-fill: var(--mizu-amber);
}

.mizu-progress--cyan {
  --mizu-progress-color: var(--mizu-cyan);
  --mizu-progress-fill: var(--mizu-cyan);
}

.mizu-progress--purple {
  --mizu-progress-color: var(--mizu-purple);
  --mizu-progress-fill: var(--mizu-purple);
}

.mizu-progress--gray {
  --mizu-progress-color: var(--mizu-gray);
  --mizu-progress-fill: var(--mizu-gray);
}

.mizu-progress--black {
  --mizu-progress-color: var(--mizu-black);
  --mizu-progress-fill: var(--mizu-black);
}

.mizu-progress--white {
  --mizu-progress-color: var(--mizu-white);
  --mizu-progress-fill: var(--mizu-white);
}

.mizu-progress--pink {
  --mizu-progress-color: var(--mizu-pink);
  --mizu-progress-fill: var(--mizu-pink);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-progress--sm {
  --mizu-progress-height: 0.375rem;
  --mizu-progress-stripe-size: 0.75rem;
}

.mizu-progress--md {
  --mizu-progress-height: 0.75rem;
  --mizu-progress-stripe-size: 1rem;
}

.mizu-progress--lg {
  --mizu-progress-height: 1.25rem;
  --mizu-progress-stripe-size: 1.25rem;
}

/* ==========================================
   Header
   ========================================== */

.mizu-progress__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  min-width: 0;
}

.mizu-progress__label {
  font-size: var(--mizu-font-size-md);
  font-weight: 500;
  color: var(--mizu-text);
}

.mizu-progress__value {
  flex-shrink: 0;

  font-size: var(--mizu-font-size-md);
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  color: var(--mizu-text-muted);
}

/* ==========================================
   Track
   ========================================== */

.mizu-progress__track {
  position: relative;

  width: 100%;
  height: var(--mizu-progress-height);

  overflow: hidden;

  border-radius: var(--mizu-radius);

  background: var(--mizu-border);
}

/* ==========================================
   Glass Track

   Uses the shared glass material.
   ========================================== */

.mizu-progress--glass .mizu-progress__track {
  background: var(--mizu-glass-bg);
}

/* ==========================================
   Fill
   ========================================== */

.mizu-progress__fill {
  position: relative;

  width: 0;
  height: 100%;

  overflow: hidden;

  border-radius: inherit;

  background: var(--mizu-progress-fill);
}

/* Width transition only when animated */
.mizu-progress--animated .mizu-progress__fill {
  transition:
    width 450ms cubic-bezier(0.2, 0.9, 0.3, 1);
}

/* ==========================================
   Stripes

   A small square tile repeats seamlessly,
   so the animation loops without a jump.
   ========================================== */

.mizu-progress--striped
.mizu-progress__fill::after {
  content: '';

  position: absolute;
  inset: 0;

  background-image:
    linear-gradient(
      45deg,
      var(--mizu-progress-stripe) 25%,
      transparent 25%,
      transparent 50%,
      var(--mizu-progress-stripe) 50%,
      var(--mizu-progress-stripe) 75%,
      transparent 75%,
      transparent
    );

  background-size:
    var(--mizu-progress-stripe-size)
    var(--mizu-progress-stripe-size);

  pointer-events: none;
}

/* ==========================================
   Animated Stripes

   Moves exactly one tile per loop.
   ========================================== */

.mizu-progress--striped.mizu-progress--animated
.mizu-progress__fill::after {
  animation:
    mizu-progress-stripes
    0.8s linear infinite;
}

@keyframes mizu-progress-stripes {
  from {
    background-position: 0 0;
  }

  to {
    background-position:
      var(--mizu-progress-stripe-size) 0;
  }
}

/* ==========================================
   Indeterminate

   Track-relative sweep: `left` percentages
   are measured against the track, so the
   segment width can change without
   recalculating the travel distance.
   ========================================== */

.mizu-progress--indeterminate
.mizu-progress__fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;

  width: var(--mizu-progress-indeterminate-width);
  height: auto;

  transition: none;

  animation:
    mizu-progress-indeterminate
    1.4s
    cubic-bezier(0.45, 0, 0.55, 1)
    infinite;
}

@keyframes mizu-progress-indeterminate {
  from {
    left: calc(
      -1 * var(--mizu-progress-indeterminate-width)
    );
  }

  to {
    left: 100%;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-progress__fill,
  .mizu-progress--animated .mizu-progress__fill {
    transition: none;
  }

  .mizu-progress--indeterminate
  .mizu-progress__fill {
    animation: none;
    left: 0;
    width: 100%;
    opacity: 0.5;
  }

  .mizu-progress--striped.mizu-progress--animated
  .mizu-progress__fill::after {
    animation: none;
  }
}
</style>