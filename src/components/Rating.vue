<script setup>
import { computed, ref } from 'vue'
import Icon from './Icon.vue'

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
    default: 'gold',
  },

  // Optional custom icons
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
    ? Math.min(maximum.value, Math.max(0, number))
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

const classes = computed(() => [
  'mizu-rating',
  `mizu-rating--${props.size}`,
  {
    'mizu-rating--readonly': props.readonly,
    'mizu-rating--disabled': props.disabled,
    'mizu-rating--interactive': interactive.value,
  },
])

/* ==========================================
   Colour
   ========================================== */

const palette = {
  gold: '#f5b942',
  mizu: 'var(--mizu-primary)',
  primary: 'var(--mizu-primary)',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
}

const ratingStyle = computed(() => ({
  '--mizu-rating-color':
    palette[props.color] || props.color,
}))

/* ==========================================
   Interaction
   ========================================== */

function select(rating) {
  if (!interactive.value) return

  const nextValue =
    props.clearable && value.value === rating
      ? 0
      : rating

  if (nextValue === value.value) return

  emit('update:modelValue', nextValue)
  emit('change', nextValue)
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
      nextValue = Math.min(maximum.value, value.value + 1)
      break

    case 'ArrowLeft':
    case 'ArrowDown':
      nextValue = Math.max(0, value.value - 1)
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

  if (nextValue === value.value) return

  emit('update:modelValue', nextValue)
  emit('change', nextValue)
}

/* ==========================================
   Accessibility
   ========================================== */

const accessibleLabel = computed(() =>
  `${value.value} out of ${maximum.value} stars`
)
</script>

<template>
  <div
    :class="classes"
    :style="ratingStyle"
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
        'mizu-rating__star--active': rating <= activeValue,
        'mizu-rating__star--hovered':
          isHovering && rating <= hovered,
      }"
      :aria-hidden="true"
      @mouseenter="handleHover(rating)"
      @click="select(rating)"
    >
      <Icon
        :name="rating <= activeValue ? iconFill : icon"
      />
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

  display: inline-flex;
  align-items: center;
  gap: var(--mizu-rating-gap);

  width: fit-content;
  max-width: 100%;

  color: var(--mizu-text-muted);

  user-select: none;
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
   Stars
   ========================================== */

.mizu-rating__star {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: var(--mizu-rating-size);
  height: var(--mizu-rating-size);

  flex-shrink: 0;

  font-size: var(--mizu-rating-size);
  line-height: 1;

  color: var(--mizu-text-muted);

  transition:
    color 0.18s ease,
    transform 0.18s cubic-bezier(0.2, 0.9, 0.3, 1);
}

/* Filled stars */
.mizu-rating__star--active {
  color: var(--mizu-rating-color);
}

/* ==========================================
   Interaction
   ========================================== */

.mizu-rating--interactive {
  cursor: pointer;
}

.mizu-rating--interactive
.mizu-rating__star:hover {
  transform: scale(1.2);
}

.mizu-rating--interactive
.mizu-rating__star--hovered {
  color: var(--mizu-rating-color);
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
  border-radius: 0.375rem;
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
  .mizu-rating__star {
    transition: none;
  }

  .mizu-rating--interactive
  .mizu-rating__star:hover {
    transform: none;
  }
}
</style>