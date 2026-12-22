<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useAttrs,
  useId,
  watch,
} from 'vue'

import { useOptionFilter } from '../composables/useOptionFilter.js'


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
  optionDisabled: {
    type: String,
    default: 'disabled',
  },

  // Compares object values by this key
  // instead of by structure.
  dataKey: {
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

  /* ----------------------------------------
     Filtering
     ---------------------------------------- */

  filter: {
    type: Boolean,
    default: false,
  },
  filterPlaceholder: {
    type: String,
    default: 'Search...',
  },

  // Option fields to search. Defaults to
  // the label and description.
  filterFields: {
    type: Array,
    default: undefined,
  },
  filterMatchMode: {
    type: String,
    default: 'contains',
    validator: (value) =>
      ['contains', 'startsWith', 'exact'].includes(value),
  },
  filterMinLength: {
    type: Number,
    default: 1,
  },

  // (option, query) => boolean
  filterFunction: {
    type: Function,
    default: null,
  },

  // {query} is replaced with the search text
  emptyFilterMessage: {
    type: String,
    default: 'No results for "{query}"',
  },
  highlightMatches: {
    type: Boolean,
    default: true,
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


const searchId = computed(() =>
  `${triggerId.value}-search`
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


function getDisabled(option) {
  if (isObject(option) && props.optionDisabled) {
    return Boolean(option[props.optionDisabled])
  }

  return false
}


/*
 * Object values match by dataKey when set,
 * otherwise by structure, so a copy of an
 * object still shows as selected.
 */
function valuesEqual(a, b) {
  if (Object.is(a, b)) return true

  if (!isObject(a) || !isObject(b)) return false

  if (props.dataKey) {
    return Object.is(a[props.dataKey], b[props.dataKey])
  }

  try {
    return JSON.stringify(a) === JSON.stringify(b)
  } catch {
    return false
  }
}


/* ==========================================
   Entries

   Each option keeps its original index, so
   IDs and selection stay stable while the
   visible list is filtered.
   ========================================== */


const entries = computed(() =>
  props.options.map((option, index) => ({
    option,
    index,
    id: optionId(index),
    label: String(getLabel(option) ?? ''),
    description: getDescription(option),
    disabled: getDisabled(option),
  }))
)


const selectedIndex = computed(() =>
  props.options.findIndex((option) =>
    valuesEqual(getValue(option), props.modelValue)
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


function isSelected(entry) {
  return entry.index === selectedIndex.value
}


/* ==========================================
   Filtering
   ========================================== */


function filterTexts(entry) {
  if (
    Array.isArray(props.filterFields) &&
    props.filterFields.length
  ) {
    if (!isObject(entry.option)) return [entry.label]

    return props.filterFields
      .map((field) => entry.option[field])
      .filter((value) => value != null)
      .map(String)
  }

  return [entry.label, entry.description].filter(Boolean)
}


const {
  query,
  isFiltering,
  results: visibleOptions,
  highlight,
  clear: clearQuery,
} = useOptionFilter({
  items: () => entries.value,
  getText: filterTexts,
  mode: () => props.filterMatchMode,
  minLength: () => props.filterMinLength,
  enabled: () => props.filter,
  filterFunction: () =>
    typeof props.filterFunction === 'function'
      ? (entry, text) => props.filterFunction(entry.option, text)
      : null,
})


function labelSegments(entry) {
  if (!props.filter || !props.highlightMatches) {
    return [{ text: entry.label, match: false }]
  }

  return highlight(entry.label)
}


const emptyMessage = computed(() => {
  if (!props.options.length) return 'No options available'

  return props.emptyFilterMessage.replace(
    '{query}',
    query.value.trim()
  )
})


const statusMessage = computed(() => {
  if (!isFiltering.value) return ''

  const count = visibleOptions.value.length

  return count === 1 ? '1 result' : `${count} results`
})


/* ==========================================
   State
   ========================================== */


const root = ref(null)
const trigger = ref(null)
const searchInput = ref(null)
const optionRefs = ref([])


const isOpen = ref(false)

// Position within visibleOptions, not options
const activeIndex = ref(-1)


const activeId = computed(() =>
  activeIndex.value >= 0
    ? visibleOptions.value[activeIndex.value]?.id
    : undefined
)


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
    'mizu-select--filter': props.filter,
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


function firstEnabled() {
  return visibleOptions.value.findIndex(
    (entry) => !entry.disabled
  )
}


function lastEnabled() {
  for (
    let index = visibleOptions.value.length - 1;
    index >= 0;
    index -= 1
  ) {
    if (!visibleOptions.value[index].disabled) return index
  }

  return -1
}


function setActive(position) {
  if (position < 0 || position >= visibleOptions.value.length) {
    activeIndex.value = -1
    return
  }

  activeIndex.value = position

  nextTick(() => {
    optionRefs.value[position]?.scrollIntoView({
      block: 'nearest',
    })
  })
}


// Moves without wrapping, skipping disabled options
function move(direction) {
  const list = visibleOptions.value
  let position = activeIndex.value

  for (let attempts = 0; attempts < list.length; attempts += 1) {
    position += direction

    if (position < 0 || position >= list.length) return

    if (!list[position].disabled) {
      setActive(position)
      return
    }
  }
}


function hover(position) {
  if (!visibleOptions.value[position]?.disabled) {
    activeIndex.value = position
  }
}


// Typing changes the results, so the first
// match becomes active.
watch(visibleOptions, () => {
  if (!isOpen.value) return

  optionRefs.value = []
  setActive(firstEnabled())
})


/* ==========================================
   Open / Close
   ========================================== */


function open(initialQuery = '') {
  if (props.disabled || isOpen.value) return

  isOpen.value = true

  if (props.filter) {
    query.value = initialQuery
  }

  const selectedPosition = visibleOptions.value.findIndex(
    (entry) => isSelected(entry) && !entry.disabled
  )

  setActive(
    selectedPosition >= 0
      ? selectedPosition
      : firstEnabled()
  )

  if (props.filter) {
    nextTick(() => {
      const input = searchInput.value

      if (!input) return

      input.focus()

      const end = input.value.length
      input.setSelectionRange(end, end)
    })
  }
}


function close(returnFocus = false) {
  if (!isOpen.value) return

  isOpen.value = false
  activeIndex.value = -1

  clearQuery()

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


function select(entry) {
  if (!entry || entry.disabled) return

  const value = getValue(entry.option)

  emit('update:modelValue', value)
  emit('change', value)

  close(true)
}


function selectActive() {
  if (activeIndex.value >= 0) {
    select(visibleOptions.value[activeIndex.value])
  }
}


function clearSearch() {
  clearQuery()
  searchInput.value?.focus()
}


/* ==========================================
   Keyboard
   ========================================== */


function isPrintableKey(event) {
  return (
    event.key.length === 1 &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  )
}


/*
 * Shared by the trigger and the search input.
 * In the search input, Home, End and Space
 * keep their normal text-editing behaviour.
 */
function handleListKeydown(event, fromSearch) {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()

      activeIndex.value < 0
        ? setActive(firstEnabled())
        : move(1)

      break

    case 'ArrowUp':
      event.preventDefault()

      activeIndex.value < 0
        ? setActive(lastEnabled())
        : move(-1)

      break

    case 'Home':
      if (fromSearch) return
      event.preventDefault()
      setActive(firstEnabled())
      break

    case 'End':
      if (fromSearch) return
      event.preventDefault()
      setActive(lastEnabled())
      break

    case 'Enter':
      event.preventDefault()
      selectActive()
      break

    case ' ':
      if (fromSearch) return
      event.preventDefault()
      selectActive()
      break

    case 'Escape':
      event.preventDefault()
      close(true)
      break

    case 'Tab':
      if (fromSearch) {
        // The search input is removed on close,
        // so focus returns to the trigger rather
        // than being lost.
        event.preventDefault()
        close(true)
      } else {
        close()
      }
      break
  }
}


function handleTriggerKeydown(event) {
  if (props.disabled) return

  if (isOpen.value) {
    handleListKeydown(event, false)
    return
  }

  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
    case 'Enter':
    case ' ':
      event.preventDefault()
      open()
      return
  }

  // Typing on a closed filterable Select
  // opens it and starts the search.
  if (props.filter && isPrintableKey(event)) {
    event.preventDefault()
    open(event.key)
  }
}


function handleSearchKeydown(event) {
  handleListKeydown(event, true)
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
  open,
  close,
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
        isOpen && !filter ? activeId : undefined
      "
      @click="toggle"
      @keydown="handleTriggerKeydown"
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


    <!-- Panel -->
    <div
      v-if="isOpen"
      class="mizu-select__panel"
    >
      <!-- Search -->
      <div
        v-if="filter"
        class="mizu-select__search"
      >
        <svg
          class="mizu-select__search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>

        <input
          :id="searchId"
          ref="searchInput"
          v-model="query"
          type="text"
          class="mizu-select__search-input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          :aria-controls="listboxId"
          :aria-activedescendant="activeId"
          :aria-label="filterPlaceholder"
          :placeholder="filterPlaceholder"
          autocomplete="off"
          spellcheck="false"
          @keydown="handleSearchKeydown"
        />

        <button
          v-if="query"
          type="button"
          class="mizu-select__search-clear"
          tabindex="-1"
          aria-label="Clear search"
          @mousedown.prevent
          @click="clearSearch"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>


      <!-- Options -->
      <ul
        :id="listboxId"
        role="listbox"
        class="mizu-select__list"
        :aria-labelledby="triggerId"
      >
        <li
          v-for="(entry, position) in visibleOptions"
          :id="entry.id"
          :key="entry.id"
          :ref="(el) => (optionRefs[position] = el)"
          role="option"
          class="mizu-select__option"
          :class="{
            'mizu-select__option--active':
              position === activeIndex,
            'mizu-select__option--selected':
              isSelected(entry),
            'mizu-select__option--disabled':
              entry.disabled,
          }"
          :aria-selected="isSelected(entry)"
          :aria-disabled="entry.disabled || undefined"
          @mousedown.prevent
          @mouseenter="hover(position)"
          @click="select(entry)"
        >
          <span class="mizu-select__option-text">
            <span class="mizu-select__option-label">
              <template
                v-for="(segment, segmentIndex) in labelSegments(entry)"
                :key="segmentIndex"
              >
                <mark
                  v-if="segment.match"
                  class="mizu-select__match"
                >{{ segment.text }}</mark>
                <template v-else>{{ segment.text }}</template>
              </template>
            </span>

            <span
              v-if="entry.description"
              class="mizu-select__option-description"
            >
              {{ entry.description }}
            </span>
          </span>

          <svg
            v-if="isSelected(entry)"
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
          v-if="!visibleOptions.length"
          class="mizu-select__empty"
          role="presentation"
        >
          {{ emptyMessage }}
        </li>
      </ul>


      <!-- Result count for screen readers -->
      <span
        v-if="filter"
        class="mizu-select__status"
        role="status"
        aria-live="polite"
      >
        {{ statusMessage }}
      </span>
    </div>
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

   Holds the optional search field and the
   scrolling option list.
   ========================================== */


.mizu-select__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 1000;

  display: flex;
  flex-direction: column;
  gap: 6px;

  padding: 6px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);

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


.mizu-select__list {
  max-height: 280px;
  overflow-y: auto;

  margin: 0;
  padding: 0;
  list-style: none;
}


/* ==========================================
   Search
   ========================================== */


.mizu-select__search {
  position: relative;
  flex-shrink: 0;
}


.mizu-select__search-icon {
  position: absolute;
  top: 50%;
  left: 0.75rem;

  width: 16px;
  height: 16px;

  color: var(--mizu-text-muted);

  transform: translateY(-50%);
  pointer-events: none;
}


.mizu-select__search-input {
  width: 100%;
  min-height: var(--mizu-control-height-sm);
  box-sizing: border-box;

  padding: 0 2.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 6%,
    transparent
  );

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


.mizu-select__search-input::placeholder {
  color: var(--mizu-text-muted);
  opacity: 1;
}


.mizu-select__search-input:focus {
  border-color: color-mix(
    in srgb,
    var(--mizu-select-color) 55%,
    var(--mizu-glass-border)
  );

  box-shadow: 0 0 0 3px color-mix(
    in srgb,
    var(--mizu-select-color) 15%,
    transparent
  );
}


.mizu-select__search-clear {
  position: absolute;
  top: 50%;
  right: 0.5rem;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 1.5rem;
  height: 1.5rem;
  padding: 0;

  border: 0;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text-muted);

  transform: translateY(-50%);
  cursor: pointer;
}


.mizu-select__search-clear:hover {
  background: color-mix(
    in srgb,
    var(--mizu-text) 10%,
    transparent
  );

  color: var(--mizu-text);
}


.mizu-select__search-clear svg {
  width: 14px;
  height: 14px;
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
   Match Highlight
   ========================================== */


.mizu-select__match {
  background: transparent;
  color: inherit;

  font-weight: 700;

  text-decoration: underline;
  text-decoration-color: var(--mizu-select-color);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}


.mizu-select--mizu .mizu-select__match {
  text-decoration-color: var(--mizu-mizu);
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
   Disabled Option
   ========================================== */


.mizu-select__option--disabled {
  opacity: 0.45;
  cursor: not-allowed;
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
   Screen Reader Status
   ========================================== */


.mizu-select__status {
  position: absolute;

  width: 1px;
  height: 1px;

  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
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
  .mizu-select__chevron,
  .mizu-select__search-input {
    transition: none;
  }
}
</style>