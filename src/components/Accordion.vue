<script>
/* Module scope: referenced by defineProps() validators */
const COLORS = [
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
]

const VARIANTS = ['glass', 'solid']
</script>

<script setup>
import { computed, provide, ref, toRef } from 'vue'

/* ==========================================
   MizuUI - Accordion (group)

   Coordinates which AccordionPanels are open.
   Works controlled (v-model) or uncontrolled.
   ========================================== */

const props = defineProps({
  /*
    Open panel value(s).
    Single mode: a value or null.
    Multiple mode: an array of values.
    Leave unbound for uncontrolled use.
  */
  modelValue: {
    type: [String, Number, Array],
    default: undefined,
  },

  multiple: {
    type: Boolean,
    default: false,
  },

  color: {
    type: String,
    default: 'glass',
    validator: (value) => COLORS.includes(value),
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) => VARIANTS.includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  headingLevel: {
    type: Number,
    default: 3,
    validator: (value) => value >= 1 && value <= 6,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'open',
  'close',
])

const rootRef = ref(null)

/* ==========================================
   Open State
   ========================================== */

const internalValue = ref(props.multiple ? [] : null)

const isControlled = computed(
  () => props.modelValue !== undefined
)

const activeValue = computed(() =>
  isControlled.value
    ? props.modelValue
    : internalValue.value
)

const openValues = computed(() => {
  const value = activeValue.value

  if (value === null || value === undefined) {
    return []
  }

  return Array.isArray(value) ? value : [value]
})

function isOpen(value) {
  return openValues.value.includes(value)
}

function toggle(value) {
  if (props.disabled) return

  const wasOpen = isOpen(value)
  let next

  if (props.multiple) {
    next = wasOpen
      ? openValues.value.filter((v) => v !== value)
      : [...openValues.value, value]
  } else {
    // Opening one panel closes the previous one
    if (!wasOpen) {
      openValues.value.forEach((previous) =>
        emit('close', { value: previous })
      )
    }

    next = wasOpen ? null : value
  }

  internalValue.value = next
  emit('update:modelValue', next)
  emit(wasOpen ? 'close' : 'open', { value })
}

/* ==========================================
   Keyboard Navigation
   Up / Down / Home / End between headers
   ========================================== */

function handleKeydown(event) {
  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']

  if (!keys.includes(event.key)) return

  // Only this accordion's headers (ignore nested accordions)
  const triggers = [
    ...rootRef.value.querySelectorAll(
      '.mizu-accordion-panel__trigger:not(:disabled)'
    ),
  ].filter(
    (trigger) =>
      trigger.closest('.mizu-accordion') === rootRef.value
  )

  const index = triggers.indexOf(document.activeElement)

  // Focus is in panel content, not on a header
  if (index === -1) return

  event.preventDefault()

  const last = triggers.length - 1
  let target = index

  if (event.key === 'ArrowDown') target = index === last ? 0 : index + 1
  if (event.key === 'ArrowUp') target = index === 0 ? last : index - 1
  if (event.key === 'Home') target = 0
  if (event.key === 'End') target = last

  triggers[target]?.focus()
}

/* ==========================================
   Provide to Panels
   ========================================== */

provide('mizu-accordion', {
  isOpen,
  toggle,
  color: toRef(props, 'color'),
  variant: toRef(props, 'variant'),
  disabled: toRef(props, 'disabled'),
  headingLevel: toRef(props, 'headingLevel'),
})
</script>

<template>
  <div
    ref="rootRef"
    class="mizu-accordion"
    @keydown="handleKeydown"
  >
    <slot />
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Accordion
   ========================================== */

.mizu-accordion {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  width: 100%;
}
</style>