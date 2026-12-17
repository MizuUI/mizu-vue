<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useAttrs,
  useId,
} from 'vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean, Object],
    default: null,
  },
  options: {
    type: Array,
    default: () => [],
  },
  optionLabel: {
    type: String,
    default: undefined,
  },
  optionValue: {
    type: String,
    default: undefined,
  },
  optionDescription: {
    type: String,
    default: undefined,
  },
  placeholder: {
    type: String,
    default: 'Select an option',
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
  id: {
    type: String,
    default: undefined,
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
   Identifiers
   ========================================== */

const generatedId = useId()

const triggerId = computed(() =>
  props.id || `${generatedId}-select`
)

const listboxId = computed(() =>
  `${triggerId.value}-listbox`
)

function optionId(index) {
  return `${triggerId.value}-option-${index}`
}

/* ==========================================
   Option Helpers
   ========================================== */

function isObject(option) {
  return option !== null && typeof option === 'object'
}

function getLabel(option) {
  if (isObject(option) && props.optionLabel) {
    return option[props.optionLabel]
  }

  return String(option)
}

function getValue(option) {
  if (isObject(option) && props.optionValue) {
    return option[props.optionValue]
  }

  return option
}

function getDescription(option) {
  if (isObject(option) && props.optionDescription) {
    return option[props.optionDescription]
  }

  return ''
}

const selectedIndex = computed(() =>
  props.options.findIndex(
    (option) => getValue(option) === props.modelValue
  )
)

const selectedOption = computed(() =>
  selectedIndex.value >= 0
    ? props.options[selectedIndex.value]
    : null
)

const hasValue = computed(() =>
  selectedIndex.value >= 0
)

const nativeValue = computed(() => {
  if (!hasValue.value) return ''

  const value = getValue(selectedOption.value)

  return isObject(value)
    ? JSON.stringify(value)
    : String(value)
})

/* ==========================================
   State
   ========================================== */

const root = ref(null)
const trigger = ref(null)
const optionRefs = ref([])

const isOpen = ref(false)
const activeIndex = ref(-1)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-select',
  `mizu-select--${props.color}`,
  {
    'mizu-select--open': isOpen.value,
    'mizu-select--disabled': props.disabled,
    'mizu-select--invalid': props.invalid,
  },
])

const selectStyle = computed(() => ({
  '--mizu-select-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Active Option
   ========================================== */

function setActive(index) {
  if (!props.options.length) return

  const lastIndex = props.options.length - 1

  activeIndex.value = Math.min(
    Math.max(index, 0),
    lastIndex
  )

  nextTick(() => {
    optionRefs.value[activeIndex.value]?.scrollIntoView({
      block: 'nearest',
    })
  })
}

/* ==========================================
   Open / Close
   ========================================== */

function open() {
  if (props.disabled || isOpen.value) return

  isOpen.value = true

  setActive(
    selectedIndex.value >= 0
      ? selectedIndex.value
      : 0
  )
}

function close(returnFocus = false) {
  if (!isOpen.value) return

  isOpen.value = false
  activeIndex.value = -1

  if (returnFocus) {
    trigger.value?.focus()
  }
}

function toggle() {
  if (isOpen.value) {
    close()
  } else {
    open()
  }
}

/* ==========================================
   Selection
   ========================================== */

function select(index) {
  const option = props.options[index]

  if (option === undefined) return

  const value = getValue(option)

  emit('update:modelValue', value)
  emit('change', value)

  close(true)
}

/* ==========================================
   Keyboard
   ========================================== */

function handleKeydown(event) {
  if (props.disabled) return

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()

      isOpen.value
        ? setActive(activeIndex.value + 1)
        : open()

      break

    case 'ArrowUp':
      event.preventDefault()

      isOpen.value
        ? setActive(activeIndex.value - 1)
        : open()

      break

    case 'Home':
      if (isOpen.value) {
        event.preventDefault()
        setActive(0)
      }
      break

    case 'End':
      if (isOpen.value) {
        event.preventDefault()
        setActive(props.options.length - 1)
      }
      break

    case 'Enter':
    case ' ':
      event.preventDefault()

      if (isOpen.value && activeIndex.value >= 0) {
        select(activeIndex.value)
      } else {
        open()
      }
      break

    case 'Escape':
      if (isOpen.value) {
        event.preventDefault()
        close(true)
      }
      break

    case 'Tab':
      close()
      break
  }
}

/* ==========================================
   Click Outside
   ========================================== */

function handlePointerDown(event) {
  if (
    isOpen.value &&
    root.value &&
    !root.value.contains(event.target)
  ) {
    close()
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handlePointerDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handlePointerDown)
})

/* ==========================================
   Public Methods
   ========================================== */

function focus() {
  trigger.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <div
    ref="root"
    :class="classes"
    :style="selectStyle"
  >
    <!-- Trigger -->
    <button
      v-bind="attrs"
      :id="triggerId"
      ref="trigger"
      type="button"
      role="combobox"
      class="mizu-component mizu-glass mizu-select__trigger"
      :disabled="disabled"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :aria-controls="isOpen ? listboxId : undefined"
      :aria-required="required || undefined"
      :aria-invalid="
        invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
      "
      :aria-activedescendant="
        isOpen && activeIndex >= 0 && options.length
          ? optionId(activeIndex)
          : undefined
      "
      @click="toggle"
      @keydown="handleKeydown"
    >
      <span
        class="mizu-select__value"
        :class="{
          'mizu-select__value--placeholder': !hasValue,
        }"
      >
        {{ hasValue ? getLabel(selectedOption) : placeholder }}
      </span>

      <svg
        class="mizu-select__chevron"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <!-- Native Form Participation -->
    <input
      v-if="name"
      class="mizu-select__native"
      type="hidden"
      :name="name"
      :value="nativeValue"
      :disabled="disabled"
    />

    <!-- Options -->
    <ul
      v-if="isOpen"
      :id="listboxId"
      role="listbox"
      class="mizu-select__panel"
      :aria-labelledby="triggerId"
    >
      <li
        v-for="(option, index) in options"
        :id="optionId(index)"
        :key="optionId(index)"
        :ref="(el) => (optionRefs[index] = el)"
        role="option"
        class="mizu-select__option"
        :class="{
          'mizu-select__option--active':
            index === activeIndex,
          'mizu-select__option--selected':
            index === selectedIndex,
        }"
        :aria-selected="index === selectedIndex"
        @mousedown.prevent
        @mouseenter="activeIndex = index"
        @click="select(index)"
      >
        <span class="mizu-select__option-text">
          <span class="mizu-select__option-label">
            {{ getLabel(option) }}
          </span>

          <span
            v-if="getDescription(option)"
            class="mizu-select__option-description"
          >
            {{ getDescription(option) }}
          </span>
        </span>

        <svg
          v-if="index === selectedIndex"
          class="mizu-select__check"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12l5 5L19 7" />
        </svg>
      </li>

      <li
        v-if="!options.length"
        class="mizu-select__empty"
        role="presentation"
      >
        No options available
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Select
   ========================================== */

.mizu-select {
  position: relative;
  display: inline-block;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
}

/* ==========================================
   Trigger
   ========================================== */

.mizu-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  width: 100%;
  min-height: var(--mizu-control-height-md);
  padding: 0 var(--mizu-control-padding-md);

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  font-size: var(--mizu-font-size-md);
  line-height: 1.4;
  text-align: left;
  color: var(--mizu-text);

  cursor: pointer;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Coloured Glass
   ========================================== */

.mizu-select:not(.mizu-select--glass) {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-select-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-select-color) 45%,
    transparent
  );
}

/* ==========================================
   Mizu Brand Gradient
   ========================================== */

.mizu-select--mizu {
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

/* Coloured appearance at rest */
.mizu-select:not(.mizu-select--glass)
.mizu-select__trigger {
  background: var(--mizu-glass-bg);
}

/* ==========================================
   Hover / Open
   ========================================== */

.mizu-select:not(.mizu-select--glass)
.mizu-select__trigger:hover:not(:disabled),
.mizu-select:not(.mizu-select--glass).mizu-select--open
.mizu-select__trigger {
  background: var(--mizu-glass-bg-hover);
}

.mizu-select--open .mizu-select__trigger {
  border-color: color-mix(
    in srgb,
    var(--mizu-select-color) 55%,
    var(--mizu-glass-border)
  );
}

/* Neutral glass retains a neutral border */
.mizu-select--glass.mizu-select--open
.mizu-select__trigger {
  border-color: var(--mizu-glass-border);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-select--invalid .mizu-select__trigger,
.mizu-select--invalid .mizu-select__trigger:hover,
.mizu-select--invalid .mizu-select__trigger:focus {
  border-color: var(--mizu-red) !important;

  box-shadow:
    0 0 0 1px color-mix(
      in srgb,
      var(--mizu-red) 35%,
      transparent
    ) !important;
}

/* ==========================================
   Value
   ========================================== */

.mizu-select__value {
  min-width: 0;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.mizu-select__value--placeholder {
  color: var(--mizu-text-muted);
}

/* ==========================================
   Floating Label Integration
   ========================================== */

/* Placeholder visibility will be managed by FormField. */

/* ==========================================
   Chevron
   ========================================== */

.mizu-select__chevron {
  width: 16px;
  height: 16px;
  flex-shrink: 0;

  color: var(--mizu-text-muted);

  transition: transform 0.2s ease;
}

.mizu-select--open .mizu-select__chevron {
  transform: rotate(180deg);
}

/* ==========================================
   Native Form Input
   ========================================== */

/*
   The hidden input participates in form
   submission when name is supplied.

   Required validation is handled by the
   application/FormField rather than an
   invisible native input.
*/

/* ==========================================
   Panel
   ========================================== */

.mizu-select__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 1000;

  max-height: 280px;
  overflow-y: auto;

  margin: 0;
  padding: 6px;
  list-style: none;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: color-mix(
    in srgb,
    var(--mizu-surface) 85%,
    transparent
  );

  -webkit-backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 12px 32px rgba(15, 23, 42, 0.18);
}

/* ==========================================
   Options
   ========================================== */

.mizu-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  padding: 0.55rem 0.75rem;
  border-radius: 0.5rem;

  color: var(--mizu-text);
  cursor: pointer;
}

.mizu-select__option-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.mizu-select__option-label {
  font-size: 0.95rem;
  line-height: 1.35;
}

.mizu-select__option-description {
  margin-top: 2px;

  font-size: 0.8rem;
  line-height: 1.35;
  color: var(--mizu-text-muted);
}

.mizu-select__option--selected .mizu-select__option-label {
  font-weight: 600;
}

/* ==========================================
   Active Option
   ========================================== */

.mizu-select__option--active {
  background: color-mix(
    in srgb,
    var(--mizu-select-color) 15%,
    transparent
  );
}

/* Glass uses neutral hover */
.mizu-select--glass .mizu-select__option--active {
  background: var(--mizu-glass-bg-hover);
}

/* Mizu uses the brand gradient tint */
.mizu-select--mizu .mizu-select__option--active {
  background: linear-gradient(
    273deg,
    rgba(32, 200, 255, 0.18),
    rgba(139, 77, 255, 0.18) 62%,
    rgba(237, 56, 255, 0.18)
  );
}

/* ==========================================
   Selected Check
   ========================================== */

.mizu-select__check {
  width: 16px;
  height: 16px;
  flex-shrink: 0;

  color: var(--mizu-select-color);
}

.mizu-select--mizu .mizu-select__check {
  color: var(--mizu-mizu);
}

/* ==========================================
   Empty
   ========================================== */

.mizu-select__empty {
  padding: 0.55rem 0.75rem;

  font-size: 0.9rem;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-select__trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-select__trigger:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-select__trigger,
  .mizu-select__chevron {
    transition: none;
  }
}
</style>