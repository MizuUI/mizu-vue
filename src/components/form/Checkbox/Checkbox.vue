<script setup>
import { computed, ref, useAttrs } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = defineProps({
  // Boolean, or an array when several checkboxes share one v-model
  modelValue: {
    type: [Boolean, Array],
    default: false,
  },
  value: {
    type: [String, Number, Boolean, Object],
    default: undefined,
  },
  // Partial "select all" state; the next click selects everything
  indeterminate: {
    type: Boolean,
    default: false,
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

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-checkbox',
  `mizu-checkbox--${props.color}`,
  {
    'mizu-checkbox--invalid': props.invalid,
  },
])

const checkboxStyle = computed(() => ({
  '--mizu-checkbox-color':
    props.color === 'glass'
      ? 'var(--mizu-focus)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Change Handling
   ========================================== */

const isArrayModel = computed(() => Array.isArray(props.modelValue))

const isChecked = computed(() =>
  isArrayModel.value
    ? props.modelValue.includes(props.value)
    : props.modelValue
)

function handleChange(event) {
  const checked = props.indeterminate ? true : event.target.checked

  // Keep the native state in step when the bound state does not change
  event.target.checked = checked || props.indeterminate

  const next = isArrayModel.value
    ? checked
      ? [...props.modelValue, props.value]
      : props.modelValue.filter((entry) => entry !== props.value)
    : checked

  emit('update:modelValue', next)
  emit('change', next)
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
    :style="checkboxStyle"
  >
    <input
      v-bind="attrs"
      ref="inputRef"
      type="checkbox"
      class="mizu-checkbox__input"
      :checked="isChecked || indeterminate"
      :disabled="disabled"
      :required="required"
      :aria-checked="indeterminate ? 'mixed' : undefined"
      :aria-invalid="
        invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
      "
      @change="handleChange"
    />

    <span
      class="mizu-checkbox__box"
      aria-hidden="true"
    >
      <svg
        class="mizu-checkbox__check"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path :d="indeterminate ? 'M6 12h12' : 'M5 12l5 5L19 7'" />
      </svg>
    </span>

    <span
      v-if="label"
      class="mizu-checkbox__label"
    >
      {{ label }}
    </span>
  </label>
</template>

<style scoped>
/* ==========================================
   MizuUI - Checkbox
   ========================================== */

.mizu-checkbox {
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

.mizu-checkbox__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

/* ==========================================
   Glass Box - Default
   ========================================== */

.mizu-checkbox__box {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 20px;
  height: 20px;
  flex-shrink: 0;

  position: relative;
  overflow: hidden;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 6px;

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
   Coloured Glass - Unchecked
   ========================================== */

.mizu-checkbox:not(.mizu-checkbox--glass)
.mizu-checkbox__input:not(:checked)
+ .mizu-checkbox__box {
  background: color-mix(
    in srgb,
    var(--mizu-checkbox-color) 35%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-checkbox-color) 45%,
    var(--mizu-glass-border)
  );
}

/* ==========================================
   Mizu Gradient - Unchecked
   ========================================== */

.mizu-checkbox--mizu
.mizu-checkbox__input:not(:checked)
+ .mizu-checkbox__box {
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

.mizu-checkbox__input:checked
+ .mizu-checkbox__box {
  background: var(--mizu-checkbox-color);
  border-color: transparent;

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 25%, transparent),
    0 2px 6px color-mix(in srgb, var(--mizu-shade) 12%, transparent);
}

/* ==========================================
   Checked - Mizu Gradient
   ========================================== */

.mizu-checkbox--mizu
.mizu-checkbox__input:checked
+ .mizu-checkbox__box {
  background: var(--mizu-gradient);
  background-origin: border-box;
}

/* ==========================================
   Checked - Neutral Glass
   ========================================== */

.mizu-checkbox--glass
.mizu-checkbox__input:checked
+ .mizu-checkbox__box {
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
   Checkmark
   ========================================== */

.mizu-checkbox__check {
  width: 14px;
  height: 14px;

  color: var(--mizu-white);

  opacity: 0;
  transform: scale(0.6);

  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.mizu-checkbox__input:checked
+ .mizu-checkbox__box
.mizu-checkbox__check {
  opacity: 1;
  transform: scale(1);
}

/* Neutral glass uses theme-aware checkmark */
.mizu-checkbox--glass .mizu-checkbox__check {
  color: var(--mizu-text);
}

/* White checkbox needs dark checkmark */
.mizu-checkbox--white .mizu-checkbox__check {
  color: var(--mizu-black);
}

/* ==========================================
   Hover - Coloured
   ========================================== */

.mizu-checkbox:not(.mizu-checkbox--glass):hover
.mizu-checkbox__input:not(:disabled):not(:checked)
+ .mizu-checkbox__box {
  background: color-mix(
    in srgb,
    var(--mizu-checkbox-color) 45%,
    transparent
  );

  border-color: var(--mizu-checkbox-color);
}

/* ==========================================
   Hover - Mizu Gradient
   ========================================== */

.mizu-checkbox--mizu:hover
.mizu-checkbox__input:not(:disabled):not(:checked)
+ .mizu-checkbox__box {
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

.mizu-checkbox--glass:hover
.mizu-checkbox__input:not(:disabled)
+ .mizu-checkbox__box {
  border-color: var(--mizu-glass-border);
  background: var(--mizu-glass-bg-hover);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-checkbox--invalid
.mizu-checkbox__input
+ .mizu-checkbox__box,
.mizu-checkbox--invalid:hover
.mizu-checkbox__input
+ .mizu-checkbox__box {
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

.mizu-checkbox__input:focus-visible
+ .mizu-checkbox__box {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-checkbox:has(.mizu-checkbox__input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Label
   ========================================== */

.mizu-checkbox__label {
  line-height: 1.4;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-checkbox__box,
  .mizu-checkbox__check {
    transition: none;
  }
}
</style>