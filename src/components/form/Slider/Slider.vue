<script setup>
import {
  computed,
  ref,
  watch,
  useAttrs,
  useId,
} from 'vue'

defineOptions({
  inheritAttrs: false,
})

/* ==========================================
   MizuUI - Slider
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  modelValue: {
    type: [Number, Array],
    default: 0,
  },

  min: {
    type: Number,
    default: 0,
  },

  max: {
    type: Number,
    default: 100,
  },

  step: {
    type: Number,
    default: 1,
  },

  range: {
    type: Boolean,
    default: false,
  },

  orientation: {
    type: String,
    default: 'horizontal',
    validator: (value) =>
      ['horizontal', 'vertical'].includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  showValue: {
    type: Boolean,
    default: false,
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid'].includes(value),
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

  ariaLabel: {
    type: String,
    default: 'Slider',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'change',
])

/* ==========================================
   State
   ========================================== */

const uid = useId()

// Accessibility attributes belong on the native range input, not the wrapper
const attrs = useAttrs()
const FORWARDED = ['id', 'aria-describedby', 'aria-invalid']

const inputAttrs = computed(() =>
  Object.fromEntries(
    Object.entries(attrs).filter(([key]) => FORWARDED.includes(key))
  )
)

const rootAttrs = computed(() =>
  Object.fromEntries(
    Object.entries(attrs).filter(([key]) => !FORWARDED.includes(key))
  )
)

const rootRef = ref(null)

function focus() {
  rootRef.value?.querySelector('input')?.focus()
}

defineExpose({ focus })

const startId = `${uid}-start`
const endId = `${uid}-end`

const activeThumb = ref('end')

/* ==========================================
   Bounds
   ========================================== */

const minimum = computed(() =>
  Number.isFinite(props.min)
    ? props.min
    : 0
)

const maximum = computed(() =>
  Number.isFinite(props.max) && props.max > minimum.value
    ? props.max
    : minimum.value + 100
)

const interval = computed(() =>
  Number.isFinite(props.step) && props.step > 0
    ? props.step
    : 1
)

/* ==========================================
   Value Helpers
   ========================================== */

function clamp(value) {
  const number = Number(value)

  if (!Number.isFinite(number)) {
    return minimum.value
  }

  return Math.min(
    maximum.value,
    Math.max(minimum.value, number)
  )
}

function roundToStep(value) {
  const clamped = clamp(value)

  const steps = Math.round(
    (clamped - minimum.value) / interval.value
  )

  const rounded =
    minimum.value + steps * interval.value

  // Avoid floating-point precision artefacts
  return Number(clamp(rounded).toFixed(10))
}

/* ==========================================
   Normalised Values
   ========================================== */

const normalizedValue = computed(() => {
  if (!props.range) {
    const value = Array.isArray(props.modelValue)
      ? props.modelValue[0]
      : props.modelValue

    return roundToStep(value ?? minimum.value)
  }

  const values = Array.isArray(props.modelValue)
    ? props.modelValue
    : [minimum.value, maximum.value]

  const start = roundToStep(
    values[0] ?? minimum.value
  )

  const end = roundToStep(
    values[1] ?? maximum.value
  )

  return [
    Math.min(start, end),
    Math.max(start, end),
  ]
})

/* ==========================================
   Percentage
   ========================================== */

function percentage(value) {
  const total = maximum.value - minimum.value

  if (total <= 0) return 0

  return (
    (clamp(value) - minimum.value) /
    total
  ) * 100
}

const startPercentage = computed(() =>
  props.range
    ? percentage(normalizedValue.value[0])
    : 0
)

const endPercentage = computed(() =>
  props.range
    ? percentage(normalizedValue.value[1])
    : percentage(normalizedValue.value)
)

/* ==========================================
   Display Value
   ========================================== */

const displayValue = computed(() => {
  if (props.range) {
    return `${normalizedValue.value[0]} – ${normalizedValue.value[1]}`
  }

  return String(normalizedValue.value)
})

/* ==========================================
   Value Equality
   ========================================== */

function valuesEqual(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    return (
      a.length === b.length &&
      a.every((value, index) =>
        Object.is(value, b[index])
      )
    )
  }

  return Object.is(a, b)
}

/* ==========================================
   Update Value
   ========================================== */

function updateValue(value, thumb = 'end') {
  if (props.disabled) return

  const nextValue = roundToStep(value)

  if (!props.range) {
    if (!valuesEqual(normalizedValue.value, nextValue)) {
      emit('update:modelValue', nextValue)
    }

    return
  }

  const current = [...normalizedValue.value]

  if (thumb === 'start') {
    current[0] = Math.min(
      nextValue,
      current[1]
    )
  } else {
    current[1] = Math.max(
      nextValue,
      current[0]
    )
  }

  if (!valuesEqual(normalizedValue.value, current)) {
    emit('update:modelValue', current)
  }
}

/* ==========================================
   Change Event
   ========================================== */

function handleChange() {
  emit('change', normalizedValue.value)
}

/* ==========================================
   Input Handlers
   ========================================== */

function handleSingleInput(event) {
  updateValue(event.target.valueAsNumber)
}

function handleStartInput(event) {
  activeThumb.value = 'start'

  updateValue(
    event.target.valueAsNumber,
    'start'
  )
}

function handleEndInput(event) {
  activeThumb.value = 'end'

  updateValue(
    event.target.valueAsNumber,
    'end'
  )
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-slider',

  `mizu-slider--${props.variant}`,
  `mizu-slider--${props.color}`,
  `mizu-slider--${props.size}`,
  `mizu-slider--${props.orientation}`,

  {
    'mizu-slider--range': props.range,
    'mizu-slider--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-slider-color':
    `var(--mizu-${props.color})`,

  '--mizu-slider-start':
    `${startPercentage.value}%`,

  '--mizu-slider-end':
    `${endPercentage.value}%`,
}))

/* ==========================================
   Active Thumb
   ========================================== */

watch(
  () => props.range,
  () => {
    activeThumb.value = 'end'
  }
)
</script>

<template>
  <div
    ref="rootRef"
    v-bind="rootAttrs"
    :class="classes"
    :style="styles"
  >
    <!-- ======================================
         Slider
         ====================================== -->

    <div class="mizu-slider__control">
      <!-- ==================================
           Track
           ================================== -->

      <div
        class="mizu-slider__track"
        aria-hidden="true"
      >
        <div class="mizu-slider__fill" />
      </div>

      <!-- ==================================
           Single Value
           ================================== -->

      <input
        v-if="!range"
        v-bind="inputAttrs"
        :id="inputAttrs.id ?? endId"
        class="mizu-slider__input"
        type="range"
        :min="minimum"
        :max="maximum"
        :step="interval"
        :value="normalizedValue"
        :disabled="disabled"
        :aria-label="ariaLabel"
        @input="handleSingleInput"
        @change="handleChange"
      />

      <!-- ==================================
           Range Start
           ================================== -->

      <template v-else>
        <input
          v-bind="inputAttrs"
          :id="inputAttrs.id ?? startId"
          class="mizu-slider__input mizu-slider__input--start"
          :class="{
            'mizu-slider__input--active':
              activeThumb === 'start',
          }"
          type="range"
          :min="minimum"
          :max="normalizedValue[1]"
          :step="interval"
          :value="normalizedValue[0]"
          :disabled="disabled"
          :aria-label="`${ariaLabel} minimum`"
          @pointerdown="activeThumb = 'start'"
          @focus="activeThumb = 'start'"
          @input="handleStartInput"
          @change="handleChange"
        />

        <!-- ==================================
             Range End
             ================================== -->

        <input
          :id="endId"
          :aria-describedby="inputAttrs['aria-describedby']"
          :aria-invalid="inputAttrs['aria-invalid']"
          class="mizu-slider__input mizu-slider__input--end"
          :class="{
            'mizu-slider__input--active':
              activeThumb === 'end',
          }"
          type="range"
          :min="normalizedValue[0]"
          :max="maximum"
          :step="interval"
          :value="normalizedValue[1]"
          :disabled="disabled"
          :aria-label="`${ariaLabel} maximum`"
          @pointerdown="activeThumb = 'end'"
          @focus="activeThumb = 'end'"
          @input="handleEndInput"
          @change="handleChange"
        />
      </template>
    </div>

    <!-- ======================================
         Value
         ====================================== -->

    <span
      v-if="showValue"
      class="mizu-slider__value"
      aria-live="off"
    >
      {{ displayValue }}
    </span>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Slider
   ========================================== */

.mizu-slider {
  background: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;

  --mizu-slider-color: var(--mizu-mizu);

  --mizu-slider-start: 0%;
  --mizu-slider-end: 0%;

  --mizu-slider-track-size: 0.375rem;
  --mizu-slider-thumb-size: 1.25rem;

  display: flex;
  align-items: center;
  gap: 1rem;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-slider--sm {
  --mizu-slider-track-size: 0.25rem;
  --mizu-slider-thumb-size: 1rem;
}

.mizu-slider--md {
  --mizu-slider-track-size: 0.375rem;
  --mizu-slider-thumb-size: 1.25rem;
}

.mizu-slider--lg {
  --mizu-slider-track-size: 0.5rem;
  --mizu-slider-thumb-size: 1.5rem;
}

/* ==========================================
   Control
   ========================================== */

.mizu-slider__control {
  position: relative;

  flex: 1;
  min-width: 0;

  height: max(
    var(--mizu-slider-thumb-size),
    2rem
  );

  display: flex;
  align-items: center;
}

/* ==========================================
   Track
   ========================================== */

.mizu-slider__track {
  position: absolute;

  left: calc(var(--mizu-slider-thumb-size) / 2);
  right: calc(var(--mizu-slider-thumb-size) / 2);

  height: var(--mizu-slider-track-size);

  border-radius: 999px;
  overflow: hidden;

  background: color-mix(
    in srgb,
    var(--mizu-text) 12%,
    transparent
  );

  pointer-events: none;
}

/* ==========================================
    rack
   ========================================== */

.mizu-slider__track {
  position: absolute;

  left: calc(var(--mizu-slider-thumb-size) / 2);
  right: calc(var(--mizu-slider-thumb-size) / 2);

  height: var(--mizu-slider-track-size);

  border: none;
  border-radius: 999px;

  background: color-mix(
    in srgb,
    var(--mizu-text) 15%,
    transparent
  );

  overflow: hidden;
  pointer-events: none;
}

/* ==========================================
   Fill
   ========================================== */

.mizu-slider__fill {
  position: absolute;

  top: 0;
  bottom: 0;

  left: var(--mizu-slider-start);
  right: calc(100% - var(--mizu-slider-end));

  border-radius: inherit;

  background: var(--mizu-slider-color);

  pointer-events: none;
}

/* ==========================================
   Native Range Input
   ========================================== */

.mizu-slider__input {
  position: absolute;

  inset: 0;

  width: 100%;
  height: 100%;

  margin: 0;
  padding: 0;

  background: transparent;

  -webkit-appearance: none;
  appearance: none;

  outline: none;

  cursor: pointer;
}

/* ==========================================
   Native Track
   ========================================== */

.mizu-slider__input::-webkit-slider-runnable-track {
  height: var(--mizu-slider-track-size);
  background: transparent;
  border: none;
}

.mizu-slider__input::-moz-range-track {
  height: var(--mizu-slider-track-size);
  background: transparent;
  border: none;
}

/* ==========================================
   Thumb
   ========================================== */

.mizu-slider__input::-webkit-slider-thumb {
  width: var(--mizu-slider-thumb-size);
  height: var(--mizu-slider-thumb-size);

  margin-top: calc(
    (
      var(--mizu-slider-track-size) -
      var(--mizu-slider-thumb-size)
    ) / 2
  );

  border: 2px solid var(--mizu-slider-color);
  border-radius: 50%;

  background: var(--mizu-slider-color);

  -webkit-appearance: none;
  appearance: none;

  box-shadow: 0 2px 6px color-mix(
    in srgb,
    var(--mizu-slider-color) 25%,
    transparent
  );

  cursor: grab;

  transition:
    box-shadow 0.15s ease,
    transform 0.15s ease;
}

.mizu-slider__input::-moz-range-thumb {
  width: var(--mizu-slider-thumb-size);
  height: var(--mizu-slider-thumb-size);

  box-sizing: border-box;

  border: 2px solid var(--mizu-slider-color);
  border-radius: 50%;

  background: var(--mizu-slider-color);

  box-shadow: 0 2px 6px color-mix(
    in srgb,
    var(--mizu-slider-color) 25%,
    transparent
  );

  cursor: grab;

  transition:
    box-shadow 0.15s ease,
    transform 0.15s ease;
}

.mizu-slider__input::-moz-range-thumb {
  width: var(--mizu-slider-thumb-size);
  height: var(--mizu-slider-thumb-size);

  box-sizing: border-box;

  border: 3px solid var(--mizu-slider-color);
  border-radius: 50%;

  background: var(--mizu-surface);

  box-shadow: 0 2px 6px color-mix(
    in srgb,
    var(--mizu-text) 12%,
    transparent
  );

  cursor: grab;
}

/* ==========================================
   Thumb Hover
   ========================================== */

@media (hover: hover) {
  .mizu-slider__input:hover:not(:disabled)
  ::-webkit-slider-thumb {
    box-shadow: 0 0 0 5px color-mix(
      in srgb,
      var(--mizu-slider-color) 12%,
      transparent
    );
  }
}

/* ==========================================
   Focus
   ========================================== */

.mizu-slider__input:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 4px color-mix(
    in srgb,
    var(--mizu-slider-color) 25%,
    transparent
  );
}

.mizu-slider__input:focus-visible::-moz-range-thumb {
  box-shadow: 0 0 0 4px color-mix(
    in srgb,
    var(--mizu-slider-color) 25%,
    transparent
  );
}

/* ==========================================
   Range Inputs
   ========================================== */

.mizu-slider--range .mizu-slider__input {
  pointer-events: none;
}

.mizu-slider--range
.mizu-slider__input::-webkit-slider-thumb {
  pointer-events: auto;
}

.mizu-slider--range
.mizu-slider__input::-moz-range-thumb {
  pointer-events: auto;
}

.mizu-slider__input--start {
  z-index: 2;
}

.mizu-slider__input--end {
  z-index: 3;
}

.mizu-slider__input--active {
  z-index: 4;
}

/* ==========================================
   Value
   ========================================== */

.mizu-slider__value {
  flex-shrink: 0;

  min-width: 2.5rem;

  font-size: var(--mizu-font-size-md);
  font-weight: 500;

  color: var(--mizu-text-muted);

  font-variant-numeric: tabular-nums;
  text-align: right;
}

/* ==========================================
   Vertical
   ========================================== */

.mizu-slider--vertical {
  flex-direction: column;

  width: auto;
  height: 12rem;
}

.mizu-slider--vertical .mizu-slider__control {
  width: max(
    var(--mizu-slider-thumb-size),
    2rem
  );

  height: 100%;
  min-height: 0;
}

.mizu-slider--vertical .mizu-slider__track {
  top: calc(var(--mizu-slider-thumb-size) / 2);
  bottom: calc(var(--mizu-slider-thumb-size) / 2);

  left: 50%;
  right: auto;

  width: var(--mizu-slider-track-size);
  height: auto;

  transform: translateX(-50%);
}

.mizu-slider--vertical .mizu-slider__fill {
  top: calc(100% - var(--mizu-slider-end));
  bottom: var(--mizu-slider-start);

  left: 0;
  right: 0;
}

.mizu-slider--vertical .mizu-slider__input {
  width: 100%;
  height: 100%;

  writing-mode: vertical-lr;
  direction: rtl;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-slider--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mizu-slider--disabled .mizu-slider__input {
  cursor: not-allowed;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-slider,
  .mizu-slider__input,
  .mizu-slider__input::-webkit-slider-thumb,
  .mizu-slider__input::-moz-range-thumb {
    transition: none;
  }
}
</style>