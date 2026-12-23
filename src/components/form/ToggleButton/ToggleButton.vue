<script setup>
import { computed } from 'vue'
import Button from '../../button/Button/Button.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: '',
  },
  onLabel: {
    type: String,
    default: undefined,
  },
  offLabel: {
    type: String,
    default: undefined,
  },
  icon: {
    type: String,
    default: '',
  },
  onIcon: {
    type: String,
    default: undefined,
  },
  offIcon: {
    type: String,
    default: undefined,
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
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  rounded: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'change'])

/* ==========================================
   Labels and Icons
   ========================================== */

const currentLabel = computed(() =>
  props.modelValue
    ? props.onLabel ?? props.label
    : props.offLabel ?? props.label
)

const currentIcon = computed(() =>
  props.modelValue
    ? props.onIcon ?? props.icon
    : props.offIcon ?? props.icon
)

/* ==========================================
   Appearance
   ========================================== */

// Glass maps to Button's neutral colour.
// All other colours remain visible in both states.
const buttonColor = computed(() =>
  props.color === 'glass' ? 'neutral' : props.color
)

// Off uses coloured glass; on uses solid colour.
// Neutral glass stays glass in both states.
const buttonVariant = computed(() =>
  props.modelValue && props.color !== 'glass'
    ? 'solid'
    : 'glass'
)

/* ==========================================
   Toggle
   ========================================== */

function toggle() {
  if (props.disabled) return

  const value = !props.modelValue

  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <Button
    class="mizu-toggle-button"
    :class="{ 'mizu-toggle-button--on': modelValue }"
    :label="currentLabel"
    :icon="currentIcon"
    :icon-pos="iconPos"
    :color="buttonColor"
    :variant="buttonVariant"
    :size="size"
    :rounded="rounded"
    :disabled="disabled"
    :aria-pressed="modelValue"
    @click="toggle"
  >
    <!-- Preserve optional custom content -->
    <template v-if="$slots.default" #default>
      <slot :on="modelValue" />
    </template>
  </Button>
</template>

<style scoped>
/* ==========================================
   MizuUI - ToggleButton

   Off: coloured or neutral glass.
   On: solid colour or pressed-in neutral glass.
   ========================================== */

/* ==========================================
   Glass - Pressed State
   ========================================== */

:deep(.mizu-toggle-button--on.mizu-button--glass),
:deep(.mizu-toggle-button--on.mizu-button--glass:hover:not(:disabled)) {
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.2),
      transparent 60%
    ),
    var(--mizu-glass-bg-hover);

  box-shadow:
    inset 0 2px 6px rgba(15, 23, 42, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
</style>