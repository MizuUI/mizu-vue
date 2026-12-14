<script setup>
import { computed } from 'vue'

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

const inputValue = computed(() =>
  props.modelValue ?? ''
)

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
</script>

<template>
  <input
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
</template>

<style scoped>
/* ==========================================
   MizuUI - Input
   ========================================== */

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

/* Placeholder */
.mizu-input::placeholder {
  color: var(--mizu-text-muted);
  opacity: 0.75;
}

/* Focus */
.mizu-input:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* Disabled */
.mizu-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Readonly */
.mizu-input:read-only {
  cursor: default;
}

/* Remove native number spinner */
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