<script setup>
import { computed } from 'vue'

const props = defineProps({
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

const classes = computed(() => [
  'mizu-textarea',
  `mizu-textarea--${props.color}`,
  {
    'mizu-textarea--resizable': props.resizable,
  },
])

const textareaStyle = computed(() => ({
  '--mizu-textarea-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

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
    class="mizu-component mizu-glass"
    :class="classes"
    :style="textareaStyle"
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

  padding: 0.55rem var(--mizu-control-padding-md);

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  font-size: var(--mizu-font-size-md);
  line-height: 1.5;

  color: var(--mizu-text);

  resize: none;
  outline: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Coloured Glass

   Matches Input, Select and DatePicker.
   ========================================== */

.mizu-textarea:not(.mizu-textarea--glass) {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-textarea-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-textarea-color) 45%,
    transparent
  );
}

/* Mizu brand gradient */
.mizu-textarea--mizu {
  --mizu-glass-bg: linear-gradient(
    273deg,
    rgba(32, 200, 255, 0.35),
    rgba(139, 77, 255, 0.35) 62%,
    rgba(237, 56, 255, 0.35)
  );

  --mizu-glass-bg-hover: linear-gradient(
    273deg,
    rgba(32, 200, 255, 0.45),
    rgba(139, 77, 255, 0.45) 62%,
    rgba(237, 56, 255, 0.45)
  );
}

/* ==========================================
   Hover / Focus
   ========================================== */

.mizu-textarea:not(.mizu-textarea--glass):hover:not(:disabled):not(:read-only),
.mizu-textarea:not(.mizu-textarea--glass):focus:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-textarea:not(.mizu-textarea--glass):focus {
  border-color: color-mix(
    in srgb,
    var(--mizu-textarea-color) 55%,
    var(--mizu-glass-border)
  );
}

/* ==========================================
   Resizable
   ========================================== */

.mizu-textarea--resizable {
  resize: vertical;
}

/* ==========================================
   Placeholder
   ========================================== */

.mizu-textarea::placeholder {
  color: var(--mizu-text-muted);
  opacity: 0.75;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-textarea:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Readonly
   ========================================== */

.mizu-textarea:read-only {
  cursor: default;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-textarea {
    transition: none;
  }
}
</style>