<script setup>
import {
  computed,
  nextTick,
  ref,
  watch,
} from 'vue'

/* ==========================================
   MizuUI - ListBox
   ========================================== */


/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean, Array, Object],
    default: null,
  },

  options: {
    type: Array,
    default: () => [],
  },

  optionLabel: {
    type: String,
    default: 'label',
  },

  optionValue: {
    type: String,
    default: 'value',
  },

  optionDisabled: {
    type: String,
    default: 'disabled',
  },

  multiple: {
    type: Boolean,
    default: false,
  },

  filter: {
    type: Boolean,
    default: false,
  },

  filterPlaceholder: {
    type: String,
    default: 'Search options...',
  },

  placeholder: {
    type: String,
    default: 'No options available',
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  loading: {
    type: Boolean,
    default: false,
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid'].includes(value),
  },

  color: {
    type: String,
    default: 'mizu',
    validator: (value) =>
      [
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

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  maxHeight: {
    type: String,
    default: '16rem',
  },

  ariaLabel: {
    type: String,
    default: 'Select an option',
  },
})


/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'change',
])


/* ==========================================
   State
   ========================================== */

const filterText = ref('')
const focusedIndex = ref(-1)
const anchorIndex = ref(-1)

const listRef = ref(null)
const optionRefs = ref([])

const uid = `mizu-listbox-${Math.random().toString(36).slice(2, 10)}`


/* ==========================================
   Normalise Options
   ========================================== */

const normalizedOptions = computed(() =>
  props.options.map((option, index) => {
    const isObject =
      option !== null &&
      typeof option === 'object'

    return {
      id: `${uid}-option-${index}`,
      index,
      label: isObject
        ? String(option[props.optionLabel] ?? '')
        : String(option),
      value: isObject
        ? option[props.optionValue]
        : option,
      disabled: isObject
        ? Boolean(option[props.optionDisabled])
        : false,
      original: option,
    }
  })
)


/* ==========================================
   Filtering
   ========================================== */

const visibleOptions = computed(() => {
  const query = filterText.value
    .trim()
    .toLocaleLowerCase()

  if (!props.filter || !query) {
    return normalizedOptions.value
  }

  return normalizedOptions.value.filter((option) =>
    option.label.toLocaleLowerCase().includes(query)
  )
})


/* ==========================================
   Selection
   ========================================== */

const selectedValues = computed(() => {
  if (props.multiple) {
    return Array.isArray(props.modelValue)
      ? props.modelValue
      : []
  }

  return props.modelValue == null
    ? []
    : [props.modelValue]
})


function isSelected(option) {
  return selectedValues.value.some(
    (value) => Object.is(value, option.value)
  )
}


function emitSelection(value) {
  emit('update:modelValue', value)
  emit('change', value)
}


function selectOption(option, event = null) {
  if (
    props.disabled ||
    props.loading ||
    option.disabled
  ) {
    return
  }

  if (!props.multiple) {
    if (!Object.is(props.modelValue, option.value)) {
      emitSelection(option.value)
    }

    return
  }

  const current = [...selectedValues.value]

  // Shift-click selects a contiguous range
  // of enabled visible options.
  if (
    event?.shiftKey &&
    anchorIndex.value >= 0
  ) {
    const start = Math.min(
      anchorIndex.value,
      option.index
    )

    const end = Math.max(
      anchorIndex.value,
      option.index
    )

    for (const item of normalizedOptions.value) {
      if (
        item.index >= start &&
        item.index <= end &&
        !item.disabled &&
        !current.some(
          (value) => Object.is(value, item.value)
        )
      ) {
        current.push(item.value)
      }
    }

    emitSelection(current)
    return
  }

  const existingIndex = current.findIndex(
    (value) => Object.is(value, option.value)
  )

  if (existingIndex >= 0) {
    current.splice(existingIndex, 1)
  } else {
    current.push(option.value)
  }

  anchorIndex.value = option.index
  emitSelection(current)
}


/* ==========================================
   Keyboard Navigation
   ========================================== */

function firstEnabledIndex() {
  return visibleOptions.value.findIndex(
    (option) => !option.disabled
  )
}


function lastEnabledIndex() {
  for (
    let index = visibleOptions.value.length - 1;
    index >= 0;
    index--
  ) {
    if (!visibleOptions.value[index].disabled) {
      return index
    }
  }

  return -1
}


function findNextEnabled(start, direction) {
  const options = visibleOptions.value

  if (!options.length) return -1

  let index = start

  for (let attempts = 0; attempts < options.length; attempts++) {
    index =
      (index + direction + options.length) %
      options.length

    if (!options[index].disabled) {
      return index
    }
  }

  return -1
}


function focusOption(index) {
  if (index < 0) return

  focusedIndex.value = index

  nextTick(() => {
    optionRefs.value[index]?.scrollIntoView({
      block: 'nearest',
    })
  })
}


function onKeydown(event) {
  if (props.disabled || props.loading) return

  let nextIndex = focusedIndex.value

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      nextIndex = findNextEnabled(
        focusedIndex.value,
        1
      )
      break

    case 'ArrowUp':
      event.preventDefault()
      nextIndex = findNextEnabled(
        focusedIndex.value < 0
          ? 0
          : focusedIndex.value,
        -1
      )
      break

    case 'Home':
      event.preventDefault()
      nextIndex = firstEnabledIndex()
      break

    case 'End':
      event.preventDefault()
      nextIndex = lastEnabledIndex()
      break

    case 'Enter':
    case ' ':
      event.preventDefault()

      if (focusedIndex.value >= 0) {
        selectOption(
          visibleOptions.value[focusedIndex.value],
          event
        )
      }

      return

    default:
      return
  }

  focusOption(nextIndex)
}


/* ==========================================
   Focus Management
   ========================================== */

function onFocus() {
  if (focusedIndex.value >= 0) return

  const selectedIndex = visibleOptions.value.findIndex(
    (option) =>
      isSelected(option) &&
      !option.disabled
  )

  focusedIndex.value =
    selectedIndex >= 0
      ? selectedIndex
      : firstEnabledIndex()
}


watch(visibleOptions, () => {
  focusedIndex.value = firstEnabledIndex()
  optionRefs.value = []
})


/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-listbox',
  `mizu-listbox--${props.variant}`,
  `mizu-listbox--${props.color}`,
  `mizu-listbox--${props.size}`,
  {
    'mizu-glass': props.variant === 'glass',
    'mizu-listbox--disabled': props.disabled,
    'mizu-listbox--loading': props.loading,
  },
])

const styles = computed(() => ({
  '--mizu-listbox-color':
    `var(--mizu-${props.color})`,
  '--mizu-listbox-max-height':
    props.maxHeight,
}))
</script>


<template>
  <div
    :class="classes"
    :style="styles"
  >
    <!-- ======================================
         Filter
         ====================================== -->

    <div
      v-if="filter"
      class="mizu-listbox__filter"
    >
      <input
        v-model="filterText"
        type="search"
        class="mizu-listbox__filter-input"
        :placeholder="filterPlaceholder"
        :disabled="disabled || loading"
        aria-label="Filter options"
      />
    </div>


    <!-- ======================================
         List
         ====================================== -->

    <div
      ref="listRef"
      class="mizu-listbox__list"
      role="listbox"
      :aria-label="ariaLabel"
      :aria-multiselectable="multiple || undefined"
      :aria-disabled="disabled || undefined"
      :aria-activedescendant="
        focusedIndex >= 0
          ? visibleOptions[focusedIndex]?.id
          : undefined
      "
      :tabindex="disabled || loading ? -1 : 0"
      @focus="onFocus"
      @keydown="onKeydown"
    >
      <div
        v-if="loading"
        class="mizu-listbox__empty"
        role="status"
      >
        Loading options...
      </div>

      <div
        v-else-if="!visibleOptions.length"
        class="mizu-listbox__empty"
      >
        {{ placeholder }}
      </div>

      <template v-else>
        <div
          v-for="(option, index) in visibleOptions"
          :id="option.id"
          :key="option.id"
          :ref="
            (element) => {
              optionRefs[index] = element
            }
          "
          class="mizu-listbox__option"
          :class="{
            'mizu-listbox__option--selected':
              isSelected(option),
            'mizu-listbox__option--focused':
              focusedIndex === index,
            'mizu-listbox__option--disabled':
              option.disabled,
          }"
          role="option"
          :aria-selected="isSelected(option)"
          :aria-disabled="option.disabled || undefined"
          @click="
            focusedIndex = index;
            selectOption(option, $event)
          "
        >
          <span class="mizu-listbox__option-label">
            {{ option.label }}
          </span>

          <span
            v-if="isSelected(option)"
            class="mizu-listbox__check"
            aria-hidden="true"
          >
            ✓
          </span>
        </div>
      </template>
    </div>
  </div>
</template>


<style scoped>
/* ==========================================
   MizuUI - ListBox
   ========================================== */

.mizu-listbox {
  --mizu-listbox-color: var(--mizu-mizu);
  --mizu-listbox-max-height: 16rem;

  display: flex;
  flex-direction: column;

  width: 100%;
  min-width: 0;

  overflow: hidden;

  border: 1px solid var(--mizu-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}


/* ==========================================
   Variants
   ========================================== */

.mizu-listbox--glass {
  border-color: var(--mizu-glass-border);
}


.mizu-listbox--solid {
  background: var(--mizu-surface);
}


/* ==========================================
   Sizes
   ========================================== */

.mizu-listbox--sm {
  --mizu-listbox-padding: 0.5rem 0.75rem;
  --mizu-listbox-font-size: var(--mizu-font-size-sm);
}


.mizu-listbox--md {
  --mizu-listbox-padding: 0.75rem 1rem;
  --mizu-listbox-font-size: var(--mizu-font-size-md);
}


.mizu-listbox--lg {
  --mizu-listbox-padding: 1rem 1.25rem;
  --mizu-listbox-font-size: var(--mizu-font-size-lg);
}


/* ==========================================
   Filter
   ========================================== */

.mizu-listbox__filter {
  padding: 0.75rem;

  border-bottom: 1px solid var(--mizu-border);
}


/* ==========================================
   Filter Input
   ========================================== */

.mizu-listbox__filter-input {
  width: 100%;
  min-width: 0;

  padding: 0.625rem 0.75rem;

  border: 1px solid var(--mizu-border);
  border-radius: 0.625rem;

  background: var(--mizu-glass-bg);

  color: var(--mizu-text);
  caret-color: var(--mizu-text);

  font: inherit;
  font-size: var(--mizu-font-size-md);

  -webkit-appearance: none;
  appearance: none;

  outline: none;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}


/* ==========================================
   Filter Placeholder
   ========================================== */

.mizu-listbox__filter-input::placeholder {
  color: var(--mizu-text-muted);
  opacity: 1;
}



.mizu-listbox__filter-input:focus {
  border-color: var(--mizu-listbox-color);

  box-shadow: 0 0 0 3px color-mix(
    in srgb,
    var(--mizu-listbox-color) 15%,
    transparent
  );
}


/* ==========================================
   List
   ========================================== */

.mizu-listbox__list {
  max-height: var(--mizu-listbox-max-height);
  overflow-y: auto;

  padding: 0.375rem;

  outline: none;
}


/* ==========================================
   Options
   ========================================== */

.mizu-listbox__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  padding: var(--mizu-listbox-padding);

  border-radius: 0.625rem;

  font-size: var(--mizu-listbox-font-size);
  color: var(--mizu-text);

  cursor: pointer;
  user-select: none;

  transition:
    background 0.15s ease,
    color 0.15s ease;
}


.mizu-listbox__option:hover:not(
  .mizu-listbox__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-listbox-color) 10%,
    transparent
  );
}


.mizu-listbox__option--selected {
  background: color-mix(
    in srgb,
    var(--mizu-listbox-color) 18%,
    transparent
  );

  color: var(--mizu-listbox-color);
  font-weight: 600;
}


.mizu-listbox__option--focused {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}


.mizu-listbox__option--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}


/* ==========================================
   Check
   ========================================== */

.mizu-listbox__check {
  flex-shrink: 0;
  font-weight: 700;
  color: var(--mizu-listbox-color);
}


/* ==========================================
   Empty
   ========================================== */

.mizu-listbox__empty {
  padding: 1.5rem;

  text-align: center;

  font-size: var(--mizu-font-size-md);
  color: var(--mizu-text-muted);
}


/* ==========================================
   Disabled
   ========================================== */

.mizu-listbox--disabled {
  opacity: 0.5;
  pointer-events: none;
}


/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-listbox__option,
  .mizu-listbox__filter-input {
    transition: none;
  }
}
</style>