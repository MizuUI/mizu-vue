<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  rows: {
    type: Number,
    default: 3,
  },
  resizable: {
    type: Boolean,
    default: false,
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
})

const emit = defineEmits(['update:modelValue'])

function handleInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <textarea
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    class="mizu-component mizu-glass mizu-textarea"
    :class="{ 'mizu-textarea--resizable': resizable }"
    @input="handleInput"
  />
</template>

<style scoped>
/* ==========================================
   MizuUI - Textarea
   ========================================== */

.mizu-textarea {
  display: block;
  width: 100%;
  min-width: 0;

  padding: 0.7rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  font-size: 1rem;
  line-height: 1.5;

  color: var(--mizu-text);

  resize: none;
  outline: none;
}

.mizu-textarea--resizable {
  resize: vertical;
}

.mizu-textarea::placeholder {
  color: var(--mizu-text-muted);
  opacity: 0.75;
}

.mizu-textarea:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

.mizu-textarea:read-only {
  cursor: default;
}
</style>