<script setup>
import { computed } from 'vue'
import Button from './Button.vue'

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

const isColouredOn = computed(
  () => props.modelValue && props.color !== 'glass'
)

const buttonColor = computed(() =>
  isColouredOn.value ? props.color : 'neutral'
)

const buttonVariant = computed(() =>
  isColouredOn.value ? 'solid' : 'glass'
)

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
    <!-- Only override Button's content when custom content is provided -->
    <template v-if="$slots.default" #default>
      <slot :on="modelValue" />
    </template>
  </Button>
</template>

<style scoped>
/* ==========================================
   MizuUI - ToggleButton

   Glass "on" state: brighter, pressed-in glass.
   Coloured "on" states use Button's solid styling.
   ========================================== */

.mizu-toggle-button--on.mizu-button--glass,
.mizu-toggle-button--on.mizu-button--glass:hover:not(:disabled) {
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