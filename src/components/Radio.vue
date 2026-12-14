<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean],
    default: null,
  },
  value: {
    type: [String, Number, Boolean],
    required: true,
  },
  name: {
    type: String,
    default: undefined,
  },
  label: {
    type: String,
    default: '',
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
  required: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'change'])

const isChecked = computed(() => props.modelValue === props.value)

const classes = computed(() => [
  'mizu-radio',
  `mizu-radio--${props.color}`,
])

const radioStyle = computed(() => ({
  '--mizu-radio-color':
    props.color === 'glass'
      ? 'var(--mizu-focus)'
      : `var(--mizu-${props.color})`,
}))

function handleChange() {
  emit('update:modelValue', props.value)
  emit('change', props.value)
}
</script>

<template>
  <label
    :class="classes"
    :style="radioStyle"
  >
    <input
      type="radio"
      class="mizu-radio__input"
      :name="name"
      :value="value"
      :checked="isChecked"
      :disabled="disabled"
      :required="required"
      @change="handleChange"
    />

    <span class="mizu-radio__circle" aria-hidden="true">
      <span class="mizu-radio__dot" />
    </span>

    <span v-if="label" class="mizu-radio__label">
      {{ label }}
    </span>
  </label>
</template>

<style scoped>
/* ==========================================
   MizuUI - Radio
   ========================================== */

.mizu-radio {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;

  position: relative;

  font-family: var(--mizu-font-family);
  font-size: 0.95rem;
  color: var(--mizu-text);

  cursor: pointer;
  user-select: none;
}

/* ==========================================
   Native Input
   ========================================== */

.mizu-radio__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

/* ==========================================
   Glass Circle - Default / Unchecked
   ========================================== */

.mizu-radio__circle {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 20px;
  height: 20px;
  flex-shrink: 0;

  position: relative;
  overflow: hidden;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 50%;

  background: var(--mizu-glass-bg);

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 2px 5px rgba(0, 0, 0, 0.08);

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Checked - Coloured
   ========================================== */

.mizu-radio__input:checked + .mizu-radio__circle {
  background: var(--mizu-radio-color);
  border-color: transparent;

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 2px 6px rgba(0, 0, 0, 0.12);
}

/* ==========================================
   Checked - Mizu Gradient
   ========================================== */

.mizu-radio--mizu
.mizu-radio__input:checked + .mizu-radio__circle {
  background: var(--mizu-gradient);
}

/* ==========================================
   Checked - Neutral Glass
   ========================================== */

.mizu-radio--glass
.mizu-radio__input:checked + .mizu-radio__circle {
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.16),
      transparent 65%
    ),
    var(--mizu-glass-bg-hover);

  border-color: var(--mizu-glass-border);

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    inset 0 -1px 0 rgba(255, 255, 255, 0.08),
    0 2px 6px rgba(0, 0, 0, 0.12);
}

/* ==========================================
   Dot
   ========================================== */

.mizu-radio__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;

  background: #ffffff;

  opacity: 0;
  transform: scale(0.4);

  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.mizu-radio__input:checked
+ .mizu-radio__circle
.mizu-radio__dot {
  opacity: 1;
  transform: scale(1);
}

/* Neutral glass uses a theme-aware dot */
.mizu-radio--glass .mizu-radio__dot {
  background: var(--mizu-text);
}

/* White radio needs a dark dot */
.mizu-radio--white .mizu-radio__dot {
  background: #171717;
}

/* ==========================================
   Hover
   ========================================== */

.mizu-radio:hover
.mizu-radio__input:not(:disabled)
+ .mizu-radio__circle {
  border-color: var(--mizu-radio-color);
}

/* Neutral glass retains a neutral border on hover */
.mizu-radio--glass:hover
.mizu-radio__input:not(:disabled)
+ .mizu-radio__circle {
  border-color: var(--mizu-glass-border);
  background: var(--mizu-glass-bg-hover);
}

/* ==========================================
   Focus
   ========================================== */

.mizu-radio__input:focus-visible
+ .mizu-radio__circle {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-radio:has(.mizu-radio__input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Label
   ========================================== */

.mizu-radio__label {
  line-height: 1.4;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-radio__circle,
  .mizu-radio__dot {
    transition: none;
  }
}
</style>