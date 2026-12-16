<script setup>
import { computed, ref } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'number'].includes(value),
  },
  placeholder: {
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
  disabled: {
    type: Boolean,
    default: false,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  min: {
    type: [Number, String],
    default: undefined,
  },
  max: {
    type: [Number, String],
    default: undefined,
  },
  step: {
    type: [Number, String],
    default: 1,
  },
})

const emit = defineEmits(['update:modelValue'])

const inputRef = ref(null)

const inputValue = computed(() =>
  props.modelValue ?? ''
)

// Accepts "mi mi-search", "mi-search" or "search"
const iconName = computed(() =>
  props.icon.trim().replace(/^(mi\s+)?mi-/, '')
)

const classes = computed(() => [
  'mizu-input-wrapper',
  {
    'mizu-input-wrapper--icon-left':
      props.icon && props.iconPos === 'left',
    'mizu-input-wrapper--icon-right':
      props.icon && props.iconPos === 'right',
  },
])

function handleInput(event) {
  const value = event.target.value

  if (props.type === 'number') {
    emit(
      'update:modelValue',
      value === '' ? '' : Number(value)
    )
  } else {
    emit('update:modelValue', value)
  }
}

function focus() {
  inputRef.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <span :class="classes">
    <input
      ref="inputRef"
      :type="type"
      :value="inputValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :min="type === 'number' ? min : undefined"
      :max="type === 'number' ? max : undefined"
      :step="type === 'number' ? step : undefined"
      class="mizu-component mizu-glass mizu-input"
      @input="handleInput"
    />

    <Icon
      v-if="icon"
      :name="iconName"
      class="mizu-input__icon"
    />
  </span>
</template>

<style scoped>
/* ==========================================
   MizuUI - Input
   ========================================== */

.mizu-input-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;

  width: 100%;
  min-width: 0;
}

.mizu-input {
  display: inline-block;
  width: 100%;
  min-width: 0;

  padding: 0.7rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  font-size: 1rem;
  line-height: 1.4;

  color: var(--mizu-text);

  outline: none;
}

/* ==========================================
   Icons
   ========================================== */

.mizu-input__icon {
  position: absolute;
  left: 1rem;

  font-size: 1rem;
  color: var(--mizu-text-muted);

  pointer-events: none;
}

.mizu-input-wrapper--icon-left .mizu-input {
  padding-left: 2.75rem;
}

.mizu-input-wrapper--icon-right .mizu-input {
  padding-right: 2.75rem;
}

.mizu-input-wrapper--icon-right .mizu-input__icon {
  left: auto;
  right: 1rem;
}

/* Focused icon */
.mizu-input-wrapper:focus-within .mizu-input__icon {
  color: var(--mizu-text);
}

/* Disabled icon */
.mizu-input-wrapper:has(.mizu-input:disabled) .mizu-input__icon {
  opacity: 0.5;
}

/* ==========================================
   Placeholder
   ========================================== */

.mizu-input::placeholder {
  color: var(--mizu-text-muted);
  opacity: 0.75;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-input:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Readonly
   ========================================== */

.mizu-input:read-only {
  cursor: default;
}

/* ==========================================
   Remove Native Number Spinner
   ========================================== */

.mizu-input[type='number'] {
  appearance: textfield;
  -moz-appearance: textfield;
}

.mizu-input[type='number']::-webkit-inner-spin-button,
.mizu-input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>