<script setup>
import { computed, ref, useId } from 'vue'
import Label from '../Label/Label.vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  for: {
    type: String,
    default: undefined,
  },
  variant: {
    type: String,
    default: 'standard',
    validator: (value) =>
      ['standard', 'inline', 'floating'].includes(value),
  },
  modelValue: {
    type: [String, Number, Boolean, Object, Array],
    default: null,
  },
  required: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
  help: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

/* ==========================================
   Identifiers
   ========================================== */

const generatedId = useId()

const fieldId = computed(() =>
  props.for || `${generatedId}-field`
)

const errorId = computed(() =>
  `${fieldId.value}-error`
)

const helpId = computed(() =>
  `${fieldId.value}-help`
)

/* ==========================================
   State
   ========================================== */

const isFocused = ref(false)

const isFloating = computed(() =>
  props.variant === 'floating'
)

const hasValue = computed(() => {
  const value = props.modelValue

  if (value === null || value === undefined) {
    return false
  }

  if (typeof value === 'string') {
    return value.length > 0
  }

  if (typeof value === 'number') {
    return true
  }

  if (typeof value === 'boolean') {
    return value
  }

  if (Array.isArray(value)) {
    return value.length > 0
  }

  return true
})

const hasError = computed(() =>
  Boolean(props.error)
)

const floatingActive = computed(() =>
  isFloating.value && (isFocused.value || hasValue.value)
)

/* ==========================================
   Focus Handling
   ========================================== */

function handleFocusIn() {
  isFocused.value = true
}

function handleFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    isFocused.value = false
  }
}

/* ==========================================
   Classes
   ========================================== */

const classes = computed(() => [
  'mizu-form-field',
  `mizu-form-field--${props.variant}`,
  {
    'mizu-form-field--has-value': hasValue.value,
    'mizu-form-field--focused': isFocused.value,
    'mizu-form-field--invalid': hasError.value,
    'mizu-form-field--disabled': props.disabled,
  },
])
</script>

<template>
  <div :class="classes">
    <!-- Standard / Inline Label -->
    <Label
      v-if="!isFloating && label"
      :for="fieldId"
      :label="label"
      :required="required"
      :invalid="hasError"
      :disabled="disabled"
      :variant="variant"
      class="mizu-form-field__label"
    />

    <!-- Control -->
    <div
      class="mizu-form-field__control"
      @focusin="handleFocusIn"
      @focusout="handleFocusOut"
    >
      <slot
        :id="fieldId"
        :invalid="hasError"
        :required="required"
        :describedby="hasError ? errorId : help ? helpId : undefined"
      />

      <!-- Floating Label -->
      <Label
        v-if="isFloating && label"
        :for="fieldId"
        :label="label"
        :required="required"
        :invalid="hasError"
        :disabled="disabled"
        variant="floating"
        :floating="floatingActive"
        class="mizu-form-field__floating-label"
      />
    </div>

    <!-- Validation Message -->
    <p
      v-if="hasError"
      :id="errorId"
      class="mizu-form-field__error"
      role="alert"
    >
      {{ error }}
    </p>

    <!-- Help Text -->
    <p
      v-else-if="help"
      :id="helpId"
      class="mizu-form-field__help"
    >
      {{ help }}
    </p>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - FormField
   ========================================== */

.mizu-form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
}

/* ==========================================
   Standard Label
   ========================================== */

.mizu-form-field--standard
.mizu-form-field__label {
  margin-bottom: 0.1rem;
}

/* ==========================================
   Inline Layout
   ========================================== */

.mizu-form-field--inline {
  display: grid;
  grid-template-columns: minmax(100px, 30%) minmax(0, 1fr);
  align-items: center;
  column-gap: 1rem;
  row-gap: 0.4rem;
}

.mizu-form-field--inline .mizu-form-field__label {
  grid-column: 1;
}

.mizu-form-field--inline .mizu-form-field__control {
  grid-column: 2;
}

.mizu-form-field--inline .mizu-form-field__error,
.mizu-form-field--inline .mizu-form-field__help {
  grid-column: 2;
}

/* ==========================================
   Control
   ========================================== */

.mizu-form-field__control {
  position: relative;

  width: 100%;
  min-width: 0;
}

/* ==========================================
   Floating Layout

   Label.vue handles positioning and animation.
   ========================================== */

.mizu-form-field--floating {
  gap: 0.5rem;
}

/* ==========================================
   Input Floating Label
   ========================================== */

.mizu-form-field--floating
.mizu-form-field__control :deep(.mizu-input::placeholder) {
  color: transparent;
  opacity: 0;
}

/* ==========================================
   Floating Label with Left Icon
   ========================================== */

.mizu-form-field--floating
.mizu-form-field__control:has(.mizu-input-wrapper--icon-left)
:deep(.mizu-label--floating:not(.mizu-label--floating-active)) {
  left: 2.5rem;
}

/* ==========================================
   Select / DatePicker / TimePicker
   Floating Labels
   ========================================== */

/* Hide resting labels for controls with their own placeholders */
.mizu-form-field--floating
.mizu-form-field__control:has(
  .mizu-select,
  .mizu-date-picker,
  .mizu-time-picker
)
:deep(.mizu-label--floating:not(.mizu-label--floating-active)) {
  opacity: 0;
}

/* Show labels when focused or populated */
.mizu-form-field--floating
.mizu-form-field__control:has(
  .mizu-select,
  .mizu-date-picker,
  .mizu-time-picker
)
:deep(.mizu-label--floating-active) {
  opacity: 1;
}

/* ==========================================
   Textarea Floating Label
   ========================================== */

/* Resting label aligns with the first line of text */
.mizu-form-field--floating
.mizu-form-field__control:has(.mizu-textarea)
:deep(.mizu-label--floating:not(.mizu-label--floating-active)) {
  top: 0.65rem;
  transform: none;
}

/* Hide placeholder while the floating label is in use */
.mizu-form-field--floating
.mizu-form-field__control
:deep(.mizu-textarea::placeholder) {
  color: transparent;
}

/* ==========================================
   Invalid Controls

   Uses the shared MizuUI invalid styling.
   ========================================== */

.mizu-form-field--invalid
.mizu-form-field__control :deep(.mizu-input),
.mizu-form-field--invalid
.mizu-form-field__control :deep(.mizu-textarea),
.mizu-form-field--invalid
.mizu-form-field__control :deep(.mizu-select__trigger),
.mizu-form-field--invalid
.mizu-form-field__control :deep(.mizu-date-picker__trigger),
.mizu-form-field--invalid
.mizu-form-field__control :deep(.mizu-time-picker__trigger) {
  border-color: var(--mizu-red) !important;

  box-shadow:
    0 0 0 1px color-mix(
      in srgb,
      var(--mizu-red) 35%,
      transparent
    ) !important;
}

/* ==========================================
   Error Message
   ========================================== */

.mizu-form-field__error {
  margin: 0;

  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.4;

  color: var(--mizu-red);
}

/* ==========================================
   Help Text
   ========================================== */

.mizu-form-field__help {
  margin: 0;

  font-size: 0.75rem;
  line-height: 1.4;

  color: var(--mizu-text-muted);
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-form-field--disabled {
  opacity: 0.6;
}
</style>