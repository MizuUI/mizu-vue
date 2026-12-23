<script setup>
import { computed, ref, useAttrs } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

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
  invalid: {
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

/* ==========================================
   State
   ========================================== */

const textareaRef = ref(null)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-textarea',
  `mizu-textarea--${props.color}`,
  {
    'mizu-textarea--resizable': props.resizable,
    'mizu-invalid': props.invalid,
  },
])

const textareaStyle = computed(() => ({
  '--mizu-textarea-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Input Handling
   ========================================== */

function handleInput(event) {
  emit('update:modelValue', event.target.value)
}

/* ==========================================
   Public Methods
   ========================================== */

function focus() {
  textareaRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <textarea
    v-bind="attrs"
    ref="textareaRef"
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :aria-invalid="
      invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
    "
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
    color-mix(in srgb, var(--mizu-brand-cyan) 35%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 35%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 35%, transparent)
  );

  --mizu-glass-bg-hover: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 45%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 45%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 45%, transparent)
  );
}

/* Coloured appearance at rest */
.mizu-textarea:not(.mizu-textarea--glass) {
  background: var(--mizu-glass-bg);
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
   Invalid State
   ========================================== */

.mizu-textarea.mizu-invalid,
.mizu-textarea.mizu-invalid:hover,
.mizu-textarea.mizu-invalid:focus {
  border-color: var(--mizu-red) !important;

  box-shadow:
    0 0 0 1px color-mix(
      in srgb,
      var(--mizu-red) 35%,
      transparent
    ) !important;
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
  color: var(--mizu-placeholder);
  opacity: 1;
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