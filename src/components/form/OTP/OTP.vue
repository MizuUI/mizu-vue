<script setup>
import { computed, nextTick, ref, useAttrs, watch } from 'vue'

/* ==========================================
   MizuUI - OTP

   One native input holds the value (typing,
   paste, autofill, form submission). The boxes
   are a visual layer that follows the caret.
   ========================================== */

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },

  length: {
    type: Number,
    default: 6,
    validator: (value) =>
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 12,
  },

  // Show • instead of digits. The value is unchanged.
  mask: {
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

  required: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'complete',
])

/* ==========================================
   State
   ========================================== */

const inputRef = ref(null)
const isFocused = ref(false)
const caretIndex = ref(0)

function sanitise(raw) {
  return String(raw ?? '')
    .replace(/\D/g, '')
    .slice(0, props.length)
}

const value = computed(() => sanitise(props.modelValue))

const isComplete = computed(() =>
  value.value.length === props.length
)

const digits = computed(() =>
  Array.from(
    { length: props.length },
    (_, index) => value.value[index] || ''
  )
)

const activeIndex = computed(() =>
  Math.min(caretIndex.value, props.length - 1)
)

// Only supply a default name when the page has not
// labelled the input another way.
const ariaLabel = computed(() =>
  attrs['aria-label'] ||
  (attrs['aria-labelledby'] || attrs.id
    ? undefined
    : 'Verification code')
)

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-otp',
  `mizu-otp--${props.color}`,
  {
    'mizu-otp--focused': isFocused.value,
    'mizu-otp--invalid': props.invalid,
    'mizu-otp--disabled': props.disabled,
    'mizu-otp--complete': isComplete.value,
  },
])

const otpStyle = computed(() => ({
  '--mizu-otp-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
  '--mizu-otp-length': props.length,
}))

function displayDigit(digit) {
  if (!digit) return ''
  return props.mask ? '•' : digit
}

/* ==========================================
   Caret

   On a filled box, select that one digit so
   typing overwrites it. On an empty box, place
   a collapsed caret.
   ========================================== */

function setCaret(index) {
  const input = inputRef.value
  if (!input) return

  const max = Math.min(value.value.length, props.length - 1)
  const target = Math.max(0, Math.min(index, max))

  caretIndex.value = target

  if (value.value[target]) {
    input.setSelectionRange(target, target + 1)
  } else {
    input.setSelectionRange(target, target)
  }
}

function syncCaretFromInput() {
  const input = inputRef.value
  if (!input) return

  setCaret(input.selectionStart ?? value.value.length)
}

/* ==========================================
   Input
   ========================================== */

function handleInput(event) {
  const nextValue = sanitise(event.target.value)
  const wasComplete = isComplete.value

  // Keep the native input in step with the filtered value
  if (event.target.value !== nextValue) {
    event.target.value = nextValue
  }

  if (nextValue !== value.value) {
    emit('update:modelValue', nextValue)

    // Fire once, when the code becomes complete
    if (!wasComplete && nextValue.length === props.length) {
      emit('complete', nextValue)
    }
  }

  nextTick(syncCaretFromInput)
}

function handleKeydown(event) {
  const moves = {
    ArrowLeft: activeIndex.value - 1,
    ArrowRight: activeIndex.value + 1,
    Home: 0,
    End: props.length - 1,
  }

  if (event.key in moves) {
    event.preventDefault()
    setCaret(moves[event.key])
  }
}

function handleFocus() {
  isFocused.value = true

  // Start on the first empty box, or the last box if full
  nextTick(() => setCaret(value.value.length))
}

function handleBlur() {
  isFocused.value = false
}

// Clicking a box focuses the input on that box
function handleBoxPointerDown(event, index) {
  if (props.disabled) return

  event.preventDefault()
  inputRef.value?.focus()

  nextTick(() => setCaret(index))
}

// Keep the caret valid if the value is changed externally
watch(value, () => {
  if (isFocused.value) {
    nextTick(() => setCaret(caretIndex.value))
  }
})

/* ==========================================
   Public API
   ========================================== */

function focus() {
  inputRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <div
    :class="classes"
    :style="otpStyle"
  >
    <!-- Native input: typing, paste, autofill, forms -->
    <input
      v-bind="attrs"
      ref="inputRef"
      type="text"
      class="mizu-otp__input"
      :value="value"
      :maxlength="length"
      inputmode="numeric"
      pattern="[0-9]*"
      autocomplete="one-time-code"
      spellcheck="false"
      :disabled="disabled"
      :required="required"
      :aria-label="ariaLabel"
      :aria-invalid="
        invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
      "
      @input="handleInput"
      @keydown="handleKeydown"
      @focus="handleFocus"
      @blur="handleBlur"
    />

    <!-- Visual boxes -->
    <div
      class="mizu-otp__digits"
      aria-hidden="true"
    >
      <span
        v-for="(digit, index) in digits"
        :key="index"
        class="mizu-component mizu-glass mizu-otp__digit"
        :class="{
          'mizu-otp__digit--filled': Boolean(digit),
          'mizu-otp__digit--active':
            isFocused && index === activeIndex,
        }"
        @pointerdown="handleBoxPointerDown($event, index)"
      >
        {{ displayDigit(digit) }}

        <span
          v-if="isFocused && index === activeIndex && !digit"
          class="mizu-otp__caret"
        />
      </span>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - OTP
   ========================================== */

.mizu-otp {
  position: relative;

  display: inline-flex;
  align-items: center;

  max-width: 100%;

  font-family: var(--mizu-font-family);
}

/* ==========================================
   Native Input

   Invisible and non-interactive to the pointer;
   the boxes handle clicks and focus it.
   ========================================== */

.mizu-otp__input {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  padding: 0;
  border: 0;

  background: transparent;
  color: transparent;
  caret-color: transparent;

  opacity: 0;
  pointer-events: none;
}

/* ==========================================
   Digits
   ========================================== */

.mizu-otp__digits {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  max-width: 100%;
}

.mizu-otp__digit {
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  /* Shrinks to fit narrow containers */
  width: min(
    2.75rem,
    calc(
      (100vw - 2rem - (var(--mizu-otp-length) - 1) * 0.5rem)
      / var(--mizu-otp-length)
    )
  );
  height: 3.25rem;
  min-width: 1.75rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  color: var(--mizu-text);

  font-size: 1.25rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  cursor: text;
  user-select: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Coloured Glass
   ========================================== */

.mizu-otp:not(.mizu-otp--glass) {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-otp-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-otp-color) 45%,
    transparent
  );
}

/* Mizu brand gradient */
.mizu-otp--mizu {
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
.mizu-otp:not(.mizu-otp--glass) .mizu-otp__digit {
  background: var(--mizu-glass-bg);
}

/* ==========================================
   Filled
   ========================================== */

.mizu-otp__digit--filled {
  font-weight: 700;
}

/* ==========================================
   Active Box
   ========================================== */

.mizu-otp__digit--active {
  border-color: var(--mizu-focus);

  box-shadow:
    0 0 0 2px color-mix(
      in srgb,
      var(--mizu-focus) 25%,
      transparent
    );
}

.mizu-otp:not(.mizu-otp--glass) .mizu-otp__digit--active {
  background: var(--mizu-glass-bg-hover);
}

/* Blinking caret in an empty active box */
.mizu-otp__caret {
  width: 2px;
  height: 1.25rem;

  border-radius: 1px;

  background: var(--mizu-focus);

  animation: mizu-otp-blink 1s step-end infinite;
}

@keyframes mizu-otp-blink {
  50% {
    opacity: 0;
  }
}

/* ==========================================
   Invalid
   ========================================== */

.mizu-otp--invalid .mizu-otp__digit {
  border-color: var(--mizu-red) !important;

  box-shadow:
    0 0 0 1px color-mix(
      in srgb,
      var(--mizu-red) 35%,
      transparent
    ) !important;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-otp--disabled {
  opacity: 0.5;
}

.mizu-otp--disabled .mizu-otp__digit {
  cursor: not-allowed;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-otp__digit {
    transition: none;
  }

  .mizu-otp__caret {
    animation: none;
  }
}
</style>