<script setup>
import { computed, ref } from 'vue'
import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Rating
   ========================================== */

const props = defineProps({
  modelValue: {
    type: Number,
    default: 0,
  },

  stars: {
    type: Number,
    default: 5,
    validator: (value) =>
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 20,
  },

  readonly: {
    type: Boolean,
    default: false,
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  clearable: {
    type: Boolean,
    default: true,
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  color: {
    type: String,
    default: 'amber',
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

  glass: {
    type: Boolean,
    default: false,
  },

  icon: {
    type: String,
    default: 'star',
  },

  iconFill: {
    type: String,
    default: 'star-fill',
  },
})

const emit = defineEmits([
  'update:modelValue',
  'change',
])

/* ==========================================
   State
   ========================================== */

const hovered = ref(0)
const isHovering = ref(false)

const maximum = computed(() =>
  Number.isInteger(props.stars) && props.stars > 0
    ? Math.min(props.stars, 20)
    : 5
)

const value = computed(() => {
  const number = Number(props.modelValue)

  return Number.isFinite(number)
    ? Math.min(
        maximum.value,
        Math.max(0, Math.round(number))
      )
    : 0
})

const interactive = computed(() =>
  !props.readonly && !props.disabled
)

const activeValue = computed(() =>
  interactive.value && isHovering.value
    ? hovered.value
    : value.value
)

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-rating',
  `mizu-rating--${props.size}`,
  `mizu-rating--${props.color}`,
  {
    'mizu-glass': props.glass,
    'mizu-rating--glass': props.glass,
    'mizu-rating--readonly': props.readonly,
    'mizu-rating--disabled': props.disabled,
    'mizu-rating--interactive': interactive.value,
  },
])

/* ==========================================
   Interaction
   ========================================== */

function commit(nextValue) {
  if (!interactive.value) return
  if (nextValue === value.value) return

  emit('update:modelValue', nextValue)
  emit('change', nextValue)
}

function select(rating) {
  if (!interactive.value) return

  const nextValue =
    props.clearable && value.value === rating
      ? 0
      : rating

  commit(nextValue)
}

function handleHover(rating) {
  if (!interactive.value) return

  hovered.value = rating
  isHovering.value = true
}

function clearHover() {
  hovered.value = 0
  isHovering.value = false
}

function handleKeydown(event) {
  if (!interactive.value) return

  let nextValue = value.value

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      nextValue = Math.min(
        maximum.value,
        value.value + 1
      )
      break

    case 'ArrowLeft':
    case 'ArrowDown':
      nextValue = Math.max(
        0,
        value.value - 1
      )
      break

    case 'Home':
      nextValue = 0
      break

    case 'End':
      nextValue = maximum.value
      break

    default:
      return
  }

  event.preventDefault()
  commit(nextValue)
}

/* ==========================================
   Accessibility
   ========================================== */

const accessibleLabel = computed(() =>
  `${value.value} out of ${maximum.value} stars`
)

const root = ref(null)

function focus() {
  root.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <div
    ref="root"
    :class="classes"
    :role="interactive ? 'slider' : 'img'"
    :tabindex="interactive ? 0 : undefined"
    :aria-label="interactive ? 'Rating' : accessibleLabel"
    :aria-valuemin="interactive ? 0 : undefined"
    :aria-valuemax="interactive ? maximum : undefined"
    :aria-valuenow="interactive ? value : undefined"
    :aria-valuetext="interactive ? accessibleLabel : undefined"
    :aria-disabled="disabled || undefined"
    @keydown="handleKeydown"
    @mouseleave="clearHover"
    @blur="clearHover"
  >
    <span
      v-for="rating in maximum"
      :key="rating"
      class="mizu-rating__star"
      :class="{
        'mizu-rating__star--active':
          rating <= activeValue,
      }"
      aria-hidden="true"
      @mouseenter="handleHover(rating)"
      @click="select(rating)"
    >
      <!-- Empty Icon -->
      <span
        class="mizu-rating__icon
               mizu-rating__icon--empty"
      >
        <Icon :name="icon" />
      </span>

      <!-- Filled Icon -->
      <span
        class="mizu-rating__icon
               mizu-rating__icon--fill"
      >
        <Icon :name="iconFill" />
      </span>
    </span>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Rating
   ========================================== */

.mizu-rating {
  --mizu-rating-size: 1.5rem;
  --mizu-rating-gap: 0.25rem;

  --mizu-rating-color: var(--mizu-amber);

  display: inline-flex;
  align-items: center;
  gap: var(--mizu-rating-gap);

  width: fit-content;
  max-width: 100%;

  color: var(--mizu-text-muted);

  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* ==========================================
   Colours

   Uses shared MizuUI design tokens.
   ========================================== */

.mizu-rating--mizu {
  --mizu-rating-color: var(--mizu-mizu);
}

.mizu-rating--blue {
  --mizu-rating-color: var(--mizu-blue);
}

.mizu-rating--green {
  --mizu-rating-color: var(--mizu-green);
}

.mizu-rating--red {
  --mizu-rating-color: var(--mizu-red);
}

.mizu-rating--amber {
  --mizu-rating-color: var(--mizu-amber);
}

.mizu-rating--cyan {
  --mizu-rating-color: var(--mizu-cyan);
}

.mizu-rating--purple {
  --mizu-rating-color: var(--mizu-purple);
}

.mizu-rating--gray {
  --mizu-rating-color: var(--mizu-gray);
}

.mizu-rating--black {
  --mizu-rating-color: var(--mizu-black);
}

.mizu-rating--white {
  --mizu-rating-color: var(--mizu-white);
}

.mizu-rating--pink {
  --mizu-rating-color: var(--mizu-pink);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-rating--sm {
  --mizu-rating-size: 1.125rem;
  --mizu-rating-gap: 0.15rem;
}

.mizu-rating--md {
  --mizu-rating-size: 1.5rem;
  --mizu-rating-gap: 0.25rem;
}

.mizu-rating--lg {
  --mizu-rating-size: 2rem;
  --mizu-rating-gap: 0.35rem;
}

/* ==========================================
   Glass

   Reuses MizuUI's shared glass material.
   ========================================== */

.mizu-rating--glass {
  padding: 0.5rem 0.75rem;
  border-radius: 9999px;
}

.mizu-rating--glass.mizu-rating--sm {
  padding: 0.4rem 0.6rem;
}

.mizu-rating--glass.mizu-rating--lg {
  padding: 0.65rem 0.9rem;
}

/* ==========================================
   Stars
   ========================================== */

.mizu-rating__star {
  position: relative;

  display: inline-grid;
  place-items: center;

  width: var(--mizu-rating-size);
  height: var(--mizu-rating-size);

  flex-shrink: 0;

  font-size: var(--mizu-rating-size);
  line-height: 1;
}

/* ==========================================
   Icon Layers

   Both icons remain mounted to prevent
   layout changes during selection.
   ========================================== */

.mizu-rating__icon {
  grid-area: 1 / 1;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;

  font-size: inherit;
  line-height: 1;

  pointer-events: none;
}

.mizu-rating__icon :deep(svg) {
  width: 1em;
  height: 1em;
}

/* Empty Stars */

.mizu-rating__icon--empty {
  color: var(--mizu-text-muted);
  opacity: 0.65;
}

/* Filled Stars */

.mizu-rating__icon--fill {
  color: var(--mizu-rating-color);

  opacity: 0;

  transition:
    opacity 0.18s ease;
}

.mizu-rating__star--active
.mizu-rating__icon--fill {
  opacity: 1;
}

/* ==========================================
   Interaction
   ========================================== */

.mizu-rating--interactive {
  cursor: pointer;
}

.mizu-rating--interactive
.mizu-rating__star {
  transition:
    filter 0.18s ease;
}

.mizu-rating--interactive
.mizu-rating__star:hover {
  filter: brightness(1.15);
}

/* ==========================================
   Focus
   ========================================== */

.mizu-rating:focus {
  outline: none;
}

.mizu-rating:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 5px;
  border-radius: 0.5rem;
}

/* ==========================================
   Readonly
   ========================================== */

.mizu-rating--readonly {
  cursor: default;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-rating--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-rating__icon--fill,
  .mizu-rating__star {
    transition: none;
  }
}
</style>