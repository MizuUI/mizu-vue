<script setup>
import { computed, ref, useAttrs } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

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
  invalid: {
    type: Boolean,
    default: false,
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

/* ==========================================
   State
   ========================================== */

const inputRef = ref(null)

const isChecked = computed(() =>
  props.modelValue === props.value
)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-radio',
  `mizu-radio--${props.color}`,
  {
    'mizu-radio--invalid': props.invalid,
  },
])

const radioStyle = computed(() => ({
  '--mizu-radio-color':
    props.color === 'glass'
      ? 'var(--mizu-focus)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Change Handling
   ========================================== */

function handleChange() {
  emit('update:modelValue', props.value)
  emit('change', props.value)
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
  <label
    :class="classes"
    :style="radioStyle"
  >
    <input
      v-bind="attrs"
      ref="inputRef"
      type="radio"
      class="mizu-radio__input"
      :name="name"
      :value="value"
      :checked="isChecked"
      :disabled="disabled"
      :required="required"
      :aria-invalid="
        invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
      "
      @change="handleChange"
    />

    <span
      class="mizu-radio__circle"
      aria-hidden="true"
    >
      <span class="mizu-radio__dot" />
    </span>

    <span
      v-if="label"
      class="mizu-radio__label"
    >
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
   Glass Circle - Default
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
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    0 2px 5px color-mix(in srgb, var(--mizu-shade) 8%, transparent);

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Coloured Glass - Unselected
   ========================================== */

.mizu-radio:not(.mizu-radio--glass)
.mizu-radio__input:not(:checked)
+ .mizu-radio__circle {
  background: color-mix(
    in srgb,
    var(--mizu-radio-color) 35%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-radio-color) 45%,
    var(--mizu-glass-border)
  );
}

/* ==========================================
   Mizu Gradient - Unselected
   ========================================== */

.mizu-radio--mizu
.mizu-radio__input:not(:checked)
+ .mizu-radio__circle {
  background: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 35%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 35%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 35%, transparent)
  );

  border-color: color-mix(in srgb, var(--mizu-brand-violet) 40%, transparent);
}

/* ==========================================
   Checked - Coloured
   ========================================== */

.mizu-radio__input:checked
+ .mizu-radio__circle {
  background: var(--mizu-radio-color);
  border-color: transparent;

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 25%, transparent),
    0 2px 6px color-mix(in srgb, var(--mizu-shade) 12%, transparent);
}

/* ==========================================
   Checked - Mizu Gradient
   ========================================== */

.mizu-radio--mizu
.mizu-radio__input:checked
+ .mizu-radio__circle {
  background: var(--mizu-gradient);
  background-origin: border-box;
}

/* ==========================================
   Checked - Neutral Glass
   ========================================== */

.mizu-radio--glass
.mizu-radio__input:checked
+ .mizu-radio__circle {
  background:
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--mizu-white) 16%, transparent),
      transparent 65%
    ),
    var(--mizu-glass-bg-hover);

  border-color: var(--mizu-glass-border);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 45%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--mizu-white) 8%, transparent),
    0 2px 6px color-mix(in srgb, var(--mizu-shade) 12%, transparent);
}

/* ==========================================
   Dot
   ========================================== */

.mizu-radio__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;

  background: var(--mizu-white);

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
  background: var(--mizu-black);
}

/* ==========================================
   Hover - Coloured
   ========================================== */

.mizu-radio:not(.mizu-radio--glass):hover
.mizu-radio__input:not(:disabled):not(:checked)
+ .mizu-radio__circle {
  background: color-mix(
    in srgb,
    var(--mizu-radio-color) 45%,
    transparent
  );

  border-color: var(--mizu-radio-color);
}

/* ==========================================
   Hover - Mizu Gradient
   ========================================== */

.mizu-radio--mizu:hover
.mizu-radio__input:not(:disabled):not(:checked)
+ .mizu-radio__circle {
  background: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 45%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 45%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 45%, transparent)
  );

  border-color: color-mix(in srgb, var(--mizu-brand-violet) 60%, transparent);
}

/* ==========================================
   Hover - Neutral Glass
   ========================================== */

.mizu-radio--glass:hover
.mizu-radio__input:not(:disabled):not(:checked)
+ .mizu-radio__circle {
  border-color: var(--mizu-glass-border);
  background: var(--mizu-glass-bg-hover);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-radio--invalid
.mizu-radio__input
+ .mizu-radio__circle,
.mizu-radio--invalid:hover
.mizu-radio__input
+ .mizu-radio__circle {
  border-color: var(--mizu-red) !important;

  box-shadow:
    0 0 0 1px color-mix(
      in srgb,
      var(--mizu-red) 35%,
      transparent
    ) !important;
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