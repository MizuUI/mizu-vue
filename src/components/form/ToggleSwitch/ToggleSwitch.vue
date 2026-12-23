<script setup>
import { computed, ref, useAttrs } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = defineProps({
  modelValue: {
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
  name: {
    type: String,
    default: undefined,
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
  'mizu-switch',
  `mizu-switch--${props.color}`,
  {
    'mizu-switch--invalid': props.invalid,
  },
])

const switchStyle = computed(() => ({
  '--mizu-switch-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Change Handling
   ========================================== */

function handleChange(event) {
  const checked = event.target.checked

  emit('update:modelValue', checked)
  emit('change', checked)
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
    :style="switchStyle"
  >
    <input
      v-bind="attrs"
      ref="inputRef"
      type="checkbox"
      role="switch"
      class="mizu-switch__input"
      :name="name"
      :checked="modelValue"
      :disabled="disabled"
      :required="required"
      :aria-invalid="
        invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
      "
      @change="handleChange"
    />

    <span
      class="mizu-switch__track"
      aria-hidden="true"
    >
      <span class="mizu-switch__thumb" />
    </span>

    <span
      v-if="label"
      class="mizu-switch__label"
    >
      {{ label }}
    </span>
  </label>
</template>

<style scoped>
/* ==========================================
   MizuUI - ToggleSwitch
   ========================================== */

.mizu-switch {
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

.mizu-switch__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

/* ==========================================
   Track - Default Glass
   ========================================== */

.mizu-switch__track {
  position: relative;
  flex-shrink: 0;

  width: 40px;
  height: 22px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 9999px;

  background: var(--mizu-glass-bg);

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 2px color-mix(in srgb, var(--mizu-ink) 12%, transparent),
    0 1px 0 color-mix(in srgb, var(--mizu-white) 25%, transparent);

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Thumb
   ========================================== */

.mizu-switch__thumb {
  position: absolute;
  top: 2px;
  left: 2px;

  width: 16px;
  height: 16px;

  border-radius: 50%;
  background: var(--mizu-white);

  box-shadow:
    0 1px 3px color-mix(in srgb, var(--mizu-ink) 25%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--mizu-ink) 6%, transparent);

  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.mizu-switch__input:checked
+ .mizu-switch__track
.mizu-switch__thumb {
  transform: translateX(18px);
}

/* ==========================================
   Coloured Glass - Off
   ========================================== */

.mizu-switch:not(.mizu-switch--glass)
.mizu-switch__input:not(:checked)
+ .mizu-switch__track {
  background: color-mix(
    in srgb,
    var(--mizu-switch-color) 20%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-switch-color) 35%,
    var(--mizu-glass-border)
  );
}

/* ==========================================
   Mizu Gradient - Off
   ========================================== */

.mizu-switch--mizu
.mizu-switch__input:not(:checked)
+ .mizu-switch__track {
  background: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 20%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 20%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 20%, transparent)
  );

  border-color: color-mix(in srgb, var(--mizu-brand-violet) 35%, transparent);
}

/* ==========================================
   On - Coloured
   ========================================== */

.mizu-switch__input:checked
+ .mizu-switch__track {
  background: var(--mizu-switch-color);
  border-color: transparent;
}

/* ==========================================
   On - Mizu Gradient
   ========================================== */

.mizu-switch--mizu
.mizu-switch__input:checked
+ .mizu-switch__track {
  background: var(--mizu-gradient);
  background-origin: border-box;
}

/* ==========================================
   On - Neutral Glass
   ========================================== */

.mizu-switch--glass
.mizu-switch__input:checked
+ .mizu-switch__track {
  background:
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--mizu-white) 16%, transparent),
      transparent 65%
    ),
    var(--mizu-glass-bg-hover);

  border-color: var(--mizu-glass-border);
}

.mizu-switch--glass
.mizu-switch__input:checked
+ .mizu-switch__track
.mizu-switch__thumb {
  background: var(--mizu-text);
}

/* ==========================================
   White Switch
   ========================================== */

.mizu-switch--white
.mizu-switch__input:checked
+ .mizu-switch__track
.mizu-switch__thumb {
  background: var(--mizu-black);
}

/* ==========================================
   Hover - Coloured Off
   ========================================== */

.mizu-switch:not(.mizu-switch--glass):hover
.mizu-switch__input:not(:disabled):not(:checked)
+ .mizu-switch__track {
  background: color-mix(
    in srgb,
    var(--mizu-switch-color) 30%,
    transparent
  );

  border-color: var(--mizu-switch-color);
}

/* ==========================================
   Hover - Mizu Gradient Off
   ========================================== */

.mizu-switch--mizu:hover
.mizu-switch__input:not(:disabled):not(:checked)
+ .mizu-switch__track {
  background: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 30%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 30%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 30%, transparent)
  );

  border-color: color-mix(in srgb, var(--mizu-brand-violet) 50%, transparent);
}

/* ==========================================
   Hover - Neutral Glass
   ========================================== */

.mizu-switch--glass:hover
.mizu-switch__input:not(:disabled):not(:checked)
+ .mizu-switch__track {
  background: var(--mizu-glass-bg-hover);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-switch--invalid
.mizu-switch__input
+ .mizu-switch__track,
.mizu-switch--invalid:hover
.mizu-switch__input
+ .mizu-switch__track {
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

.mizu-switch__input:focus-visible
+ .mizu-switch__track {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 3px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-switch:has(.mizu-switch__input:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Label
   ========================================== */

.mizu-switch__label {
  line-height: 1.4;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-switch__track,
  .mizu-switch__thumb {
    transition: none;
  }
}
</style>