<script setup>
import { computed, ref, useAttrs } from 'vue'
import Icon from '../../media/Icon/Icon.vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  type: {
    type: String,
    default: 'text',
    validator: (value) =>
      ['text', 'number', 'password', 'email', 'tel', 'search', 'url'].includes(value),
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

/* ==========================================
   Input State
   ========================================== */

const inputRef = ref(null)

const inputValue = computed(() =>
  props.modelValue ?? ''
)

/* ==========================================
   Icons
   ========================================== */

// Accepts "mi mi-search", "mi-search" or "search"
const iconName = computed(() =>
  props.icon.trim().replace(/^(mi\s+)?mi-/, '')
)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-input-wrapper',
  `mizu-input-wrapper--${props.color}`,
  {
    'mizu-input-wrapper--icon-left':
      props.icon && props.iconPos === 'left',
    'mizu-input-wrapper--icon-right':
      props.icon && props.iconPos === 'right',
    'mizu-input-wrapper--invalid': props.invalid,
  },
])

const inputClasses = computed(() => [
  'mizu-component',
  'mizu-glass',
  'mizu-input',
  {
    'mizu-invalid': props.invalid,
  },
])

const inputStyle = computed(() => ({
  '--mizu-input-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Input Handling
   ========================================== */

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

/* ==========================================
   Public Methods
   ========================================== */

function focus() {
  inputRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <span
    :class="classes"
    :style="inputStyle"
  >
    <input
      v-bind="attrs"
      ref="inputRef"
      :type="type"
      :value="inputValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :aria-invalid="invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)"
      :min="type === 'number' ? min : undefined"
      :max="type === 'number' ? max : undefined"
      :step="type === 'number' ? step : undefined"
      :class="inputClasses"
      @input="handleInput"
    />

    <Icon
      v-if="icon"
      :name="iconName"
      class="mizu-input__icon"
      aria-hidden="true"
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

  min-height: var(--mizu-control-height-md);
  padding: 0 var(--mizu-control-padding-md);

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  font-size: var(--mizu-font-size-md);
  line-height: 1.4;

  color: var(--mizu-text);

  outline: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Coloured Glass
   ========================================== */

.mizu-input-wrapper:not(.mizu-input-wrapper--glass) {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-input-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-input-color) 45%,
    transparent
  );
}

/* ==========================================
   Mizu Brand Gradient
   ========================================== */

.mizu-input-wrapper--mizu {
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
.mizu-input-wrapper:not(.mizu-input-wrapper--glass) .mizu-input {
  background: var(--mizu-glass-bg);
}

/* ==========================================
   Hover / Focus
   ========================================== */

.mizu-input-wrapper:not(.mizu-input-wrapper--glass)
.mizu-input:hover:not(:disabled):not(:read-only),
.mizu-input-wrapper:not(.mizu-input-wrapper--glass)
.mizu-input:focus:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-input-wrapper:not(.mizu-input-wrapper--glass)
.mizu-input:focus {
  border-color: color-mix(
    in srgb,
    var(--mizu-input-color) 55%,
    var(--mizu-glass-border)
  );
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-input.mizu-invalid,
.mizu-input.mizu-invalid:focus,
.mizu-input.mizu-invalid:hover {
  border-color: var(--mizu-red) !important;

  box-shadow:
    0 0 0 1px color-mix(
      in srgb,
      var(--mizu-red) 35%,
      transparent
    ) !important;
}

/* ==========================================
   Icons
   ========================================== */

.mizu-input__icon {
  position: absolute;
  left: 1rem;

  font-size: 0.875rem;
  color: var(--mizu-text-muted);

  pointer-events: none;
}

.mizu-input-wrapper--icon-left .mizu-input {
  padding-left: 2.5rem;
}

.mizu-input-wrapper--icon-right .mizu-input {
  padding-right: 2.5rem;
}

.mizu-input-wrapper--icon-right .mizu-input__icon {
  left: auto;
  right: 1rem;
}

/* Focused icon */
.mizu-input-wrapper:focus-within .mizu-input__icon {
  color: var(--mizu-text);
}

/* Invalid icon */
.mizu-input-wrapper--invalid .mizu-input__icon {
  color: var(--mizu-red);
}

/* Disabled icon */
.mizu-input-wrapper:has(.mizu-input:disabled) .mizu-input__icon {
  opacity: 0.5;
}

/* ==========================================
   Placeholder
   ========================================== */

.mizu-input::placeholder {
  color: var(--mizu-placeholder);
  opacity: 1;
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

@media (prefers-reduced-motion: reduce) {
  .mizu-input {
    transition: none;
  }
}
</style>