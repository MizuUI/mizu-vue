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

import Icon from '../../media/Icon/Icon.vue'
import { useOptionFilter } from '../../../composables/useOptionFilter.js'

/* ==========================================
   MizuUI - MultiSelect
   ========================================== */

defineOptions({
  name: 'MultiSelect',
  inheritAttrs: false,
})

const attrs = useAttrs()

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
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

  dataKey: {
    type: String,
    default: undefined,
  },

  placeholder: {
    type: String,
    default: 'Select options',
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

  /* ========================================
     Selection Display
     ======================================== */

  maxChips: {
    type: Number,
    default: 3,
  },

  selectedMessage: {
    type: String,
    default: '{count} selected',
  },

  selectAll: {
    type: Boolean,
    default: false,
  },

  selectAllLabel: {
    type: String,
    default: 'Select all',
  },

  clearable: {
    type: Boolean,
    default: false,
  },

  showClear: {
    type: Boolean,
    default: false,
  },

  /* ========================================
     Filtering
     ======================================== */

  filter: {
    type: Boolean,
    default: false,
  },

  filterPlaceholder: {
    type: String,
    default: 'Search...',
  },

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

  filterFunction: {
    type: Function,
    default: null,
  },

  emptyFilterMessage: {
    type: String,
    default: 'No results for "{query}"',
  },

  highlightMatches: {
    type: Boolean,
    default: true,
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
   Identifiers
   ========================================== */

const generatedId = useId()

const triggerId = computed(() =>
  props.id || `${generatedId}-multi-select`
)

const listboxId = computed(() =>
  `${triggerId.value}-listbox`
)

const searchId = computed(() =>
  `${triggerId.value}-search`
)

const selectAllId = computed(() =>
  `${triggerId.value}-option-all`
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

/* ==========================================
   Value Comparison
   ========================================== */

function valuesEqual(a, b) {
  if (Object.is(a, b)) {
    return true
  }

  if (!isObject(a) || !isObject(b)) {
    return false
  }

  if (props.dataKey) {
    const aKey = a[props.dataKey]
    const bKey = b[props.dataKey]

    return (
      aKey !== undefined &&
      bKey !== undefined &&
      Object.is(aKey, bKey)
    )
  }

  try {
    return JSON.stringify(a) === JSON.stringify(b)
  } catch {
    return false
  }
}

/* ==========================================
   Entries
   ========================================== */

const values = computed(() =>
  Array.isArray(props.modelValue)
    ? props.modelValue
    : []
)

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

function isSelected(entry) {
  const value = getValue(entry.option)

  return values.value.some((item) =>
    valuesEqual(item, value)
  )
}

// Chips follow the order in which values were chosen
const selectedEntries = computed(() =>
  values.value
    .map((value) =>
      entries.value.find((entry) =>
        valuesEqual(getValue(entry.option), value)
      )
    )
    .filter(Boolean)
)

const selectedCount = computed(() =>
  selectedEntries.value.length
)

const hasValue = computed(() =>
  selectedCount.value > 0
)

const showChips = computed(() =>
  hasValue.value &&
  selectedCount.value <= props.maxChips
)

const showSummary = computed(() =>
  hasValue.value && !showChips.value
)

const summaryText = computed(() =>
  props.selectedMessage.replace(
    '{count}',
    String(selectedCount.value)
  )
)

const canClear = computed(() =>
  (props.clearable || props.showClear) &&
  hasValue.value &&
  !props.disabled
)

const nativeValues = computed(() =>
  values.value.map((value) =>
    isObject(value)
      ? JSON.stringify(value)
      : String(value)
  )
)

/* ==========================================
   Filtering
   ========================================== */

function filterTexts(entry) {
  if (
    Array.isArray(props.filterFields) &&
    props.filterFields.length
  ) {
    if (!isObject(entry.option)) {
      return [entry.label]
    }

    return props.filterFields
      .map((field) => entry.option[field])
      .filter((value) => value != null)
      .map(String)
  }

  return [
    entry.label,
    entry.description,
  ].filter(Boolean)
}

const {
  query,
  isFiltering,
  results: filteredOptions,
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
      ? (entry, text) =>
          props.filterFunction(entry.option, text)
      : null,
})

function labelSegments(row) {
  if (
    !props.filter ||
    !props.highlightMatches ||
    row.isAll
  ) {
    return [
      {
        text: row.label,
        match: false,
      },
    ]
  }

  return highlight(row.label)
}

const emptyMessage = computed(() => {
  if (!props.options.length || !isFiltering.value) {
    return 'No options available'
  }

  return props.emptyFilterMessage.replace(
    '{query}',
    query.value.trim()
  )
})

const statusMessage = computed(() => {
  if (!isFiltering.value) {
    return ''
  }

  const count = filteredOptions.value.length

  return count === 1
    ? '1 result'
    : `${count} results`
})

/* ==========================================
   Rows

   Select all is the first navigable row, so
   it shares the same keyboard model.
   ========================================== */

const selectableEntries = computed(() =>
  filteredOptions.value.filter((entry) => !entry.disabled)
)

const allSelected = computed(() =>
  selectableEntries.value.length > 0 &&
  selectableEntries.value.every(isSelected)
)

const someSelected = computed(() =>
  !allSelected.value &&
  selectableEntries.value.some(isSelected)
)

const rows = computed(() => {
  if (
    !props.selectAll ||
    !selectableEntries.value.length
  ) {
    return filteredOptions.value
  }

  return [
    {
      isAll: true,
      id: selectAllId.value,
      label: props.selectAllLabel,
      description: '',
      disabled: false,
    },
    ...filteredOptions.value,
  ]
})

function isRowChecked(row) {
  return row.isAll
    ? allSelected.value
    : isSelected(row)
}

/* ==========================================
   State
   ========================================== */

const root = ref(null)
const trigger = ref(null)
const searchInput = ref(null)
const optionRefs = ref([])

const isOpen = ref(false)
const activeIndex = ref(-1)

const activeId = computed(() =>
  activeIndex.value >= 0
    ? rows.value[activeIndex.value]?.id
    : undefined
)

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-multi-select',

  `mizu-multi-select--${props.color}`,

  {
    'mizu-multi-select--open': isOpen.value,
    'mizu-multi-select--disabled': props.disabled,
    'mizu-multi-select--invalid': props.invalid,
  },
])

const selectStyle = computed(() => ({
  '--mizu-multi-select-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Active Row
   ========================================== */

function firstEnabled() {
  return rows.value.findIndex(
    (row) => !row.disabled
  )
}

function lastEnabled() {
  for (
    let index = rows.value.length - 1;
    index >= 0;
    index--
  ) {
    if (!rows.value[index].disabled) {
      return index
    }
  }

  return -1
}

function setActive(position) {
  if (
    position < 0 ||
    position >= rows.value.length ||
    rows.value[position].disabled
  ) {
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

function move(direction) {
  const list = rows.value
  let position = activeIndex.value

  for (
    let attempts = 0;
    attempts < list.length;
    attempts++
  ) {
    position += direction

    if (
      position < 0 ||
      position >= list.length
    ) {
      return
    }

    if (!list[position].disabled) {
      setActive(position)
      return
    }
  }
}

function hover(position) {
  if (!rows.value[position]?.disabled) {
    activeIndex.value = position
  }
}

// Reset the active row when filtering changes the list
watch(filteredOptions, () => {
  if (!isOpen.value) {
    return
  }

  optionRefs.value = []
  setActive(firstEnabled())
})

/* ==========================================
   Open / Close
   ========================================== */

function open(initialQuery = '') {
  if (
    props.disabled ||
    isOpen.value
  ) {
    return
  }

  isOpen.value = true

  if (props.filter) {
    query.value = initialQuery
  }

  const selectedPosition = rows.value.findIndex(
    (row) =>
      !row.isAll &&
      isSelected(row) &&
      !row.disabled
  )

  setActive(
    selectedPosition >= 0
      ? selectedPosition
      : firstEnabled()
  )

  if (props.filter) {
    nextTick(() => {
      const input = searchInput.value

      if (!input) {
        return
      }

      input.focus()

      const end = input.value.length
      input.setSelectionRange(end, end)
    })
  }
}

function close(returnFocus = false) {
  if (!isOpen.value) {
    return
  }

  isOpen.value = false
  activeIndex.value = -1

  clearQuery()

  if (returnFocus) {
    nextTick(() => {
      trigger.value?.focus()
    })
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

function commit(next) {
  emit('update:modelValue', next)
  emit('change', next)
}

function toggleAll() {
  const targets = selectableEntries.value.map((entry) =>
    getValue(entry.option)
  )

  if (allSelected.value) {
    commit(
      values.value.filter(
        (item) =>
          !targets.some((target) =>
            valuesEqual(item, target)
          )
      )
    )

    return
  }

  const additions = targets.filter(
    (target) =>
      !values.value.some((item) =>
        valuesEqual(item, target)
      )
  )

  commit([...values.value, ...additions])
}

function toggleEntry(row) {
  if (
    !row ||
    row.disabled ||
    props.disabled
  ) {
    return
  }

  if (row.isAll) {
    toggleAll()
    return
  }

  const value = getValue(row.option)

  commit(
    isSelected(row)
      ? values.value.filter(
          (item) => !valuesEqual(item, value)
        )
      : [...values.value, value]
  )
}

function toggleActive() {
  if (activeIndex.value >= 0) {
    toggleEntry(rows.value[activeIndex.value])
  }
}

function removeEntry(entry) {
  if (props.disabled) {
    return
  }

  const value = getValue(entry.option)

  commit(
    values.value.filter(
      (item) => !valuesEqual(item, value)
    )
  )
}

function clearAll() {
  if (props.disabled || !hasValue.value) {
    return
  }

  commit([])
  trigger.value?.focus()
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
      toggleActive()
      break

    case ' ':
      if (fromSearch) return

      event.preventDefault()
      toggleActive()
      break

    case 'Escape':
      event.preventDefault()
      close(true)
      break

    case 'Tab':
      if (fromSearch) {
        event.preventDefault()
        close(true)
      } else {
        close()
      }

      break
  }
}

function handleTriggerKeydown(event) {
  if (props.disabled) {
    return
  }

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

    case 'Backspace':
      if (hasValue.value) {
        event.preventDefault()

        removeEntry(
          selectedEntries.value[selectedCount.value - 1]
        )
      }

      return
  }

  if (
    props.filter &&
    isPrintableKey(event)
  ) {
    event.preventDefault()
    open(event.key)
  }
}

function handleSearchKeydown(event) {
  handleListKeydown(event, true)
}

/* ==========================================
   Pointer
   ========================================== */

function handleControlClick(event) {
  if (
    props.disabled ||
    event.target.closest('button')
  ) {
    return
  }

  trigger.value?.focus()
  toggle()
}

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
  document.addEventListener(
    'pointerdown',
    handlePointerDown
  )
})

onBeforeUnmount(() => {
  document.removeEventListener(
    'pointerdown',
    handlePointerDown
  )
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
    <!-- ======================================
         Control
         ====================================== -->

    <div
      class="mizu-component mizu-glass mizu-multi-select__control"
      @click="handleControlClick"
    >
      <span
        v-for="entry in showChips ? selectedEntries : []"
        :key="entry.id"
        class="mizu-multi-select__chip"
      >
        <span class="mizu-multi-select__chip-label">
          {{ entry.label }}
        </span>

        <button
          type="button"
          class="mizu-multi-select__chip-remove"
          tabindex="-1"
          :disabled="disabled"
          :aria-label="`Remove ${entry.label}`"
          @mousedown.prevent
          @click="removeEntry(entry)"
        >
          <Icon name="times" :size="10" />
        </button>
      </span>

      <button
        v-bind="attrs"
        :id="triggerId"
        ref="trigger"
        type="button"
        role="combobox"
        class="mizu-multi-select__trigger"
        :disabled="disabled"
        aria-haspopup="listbox"
        :aria-expanded="isOpen"
        :aria-controls="isOpen ? listboxId : undefined"
        :aria-required="required || undefined"
        :aria-invalid="
          invalid
            ? 'true'
            : (attrs['aria-invalid'] ?? undefined)
        "
        :aria-activedescendant="
          isOpen && !filter
            ? activeId
            : undefined
        "
        @click="toggle"
        @keydown="handleTriggerKeydown"
      >
        <span
          v-if="!hasValue"
          class="mizu-multi-select__placeholder"
        >
          {{ placeholder }}
        </span>

        <span
          v-else-if="showSummary"
          class="mizu-multi-select__summary"
        >
          {{ summaryText }}
        </span>

        <span
          v-else
          class="mizu-multi-select__sr-only"
        >
          {{ summaryText }}
        </span>
      </button>

      <button
        v-if="canClear"
        type="button"
        class="mizu-multi-select__clear"
        tabindex="-1"
        aria-label="Clear selection"
        @mousedown.prevent
        @click="clearAll"
      >
        <Icon name="times" :size="12" />
      </button>

      <Icon
        name="chevron-down"
        :size="16"
        class="mizu-multi-select__chevron"
      />
    </div>

    <!-- ======================================
         Native Form Participation
         ====================================== -->

    <template v-if="name">
      <input
        v-for="(value, index) in nativeValues"
        :key="index"
        type="hidden"
        :name="name"
        :value="value"
        :disabled="disabled"
      />
    </template>

    <!-- ======================================
         Dropdown Panel
         ====================================== -->

    <div
      v-if="isOpen"
      class="mizu-multi-select__panel"
    >
      <div
        v-if="filter"
        class="mizu-multi-select__search"
      >
        <Icon
          name="search"
          :size="16"
          class="mizu-multi-select__search-icon"
        />

        <input
          :id="searchId"
          ref="searchInput"
          v-model="query"
          type="text"
          class="mizu-multi-select__search-input"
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
          class="mizu-multi-select__search-clear"
          tabindex="-1"
          aria-label="Clear search"
          @mousedown.prevent
          @click="clearSearch"
        >
          <Icon name="times" :size="12" />
        </button>
      </div>

      <ul
        :id="listboxId"
        role="listbox"
        aria-multiselectable="true"
        class="mizu-multi-select__list"
        :aria-labelledby="triggerId"
      >
        <li
          v-for="(row, position) in rows"
          :id="row.id"
          :key="row.id"
          :ref="(element) => {
            optionRefs[position] = element
          }"
          role="option"
          class="mizu-multi-select__option"
          :class="{
            'mizu-multi-select__option--active':
              position === activeIndex,

            'mizu-multi-select__option--disabled':
              row.disabled,

            'mizu-multi-select__option--all':
              row.isAll,
          }"
          :aria-selected="isRowChecked(row)"
          :aria-disabled="row.disabled || undefined"
          @mousedown.prevent
          @mouseenter="hover(position)"
          @click="toggleEntry(row)"
        >
          <span
            class="mizu-multi-select__box"
            :class="{
              'mizu-multi-select__box--checked':
                isRowChecked(row),

              'mizu-multi-select__box--partial':
                row.isAll && someSelected,
            }"
            aria-hidden="true"
          >
            <Icon
              v-if="isRowChecked(row)"
              name="check"
              :size="12"
            />

            <span
              v-else-if="row.isAll && someSelected"
              class="mizu-multi-select__dash"
            />
          </span>

          <span class="mizu-multi-select__option-text">
            <span class="mizu-multi-select__option-label">
              <template
                v-for="(segment, segmentIndex) in labelSegments(row)"
                :key="segmentIndex"
              >
                <mark
                  v-if="segment.match"
                  class="mizu-multi-select__match"
                >{{ segment.text }}</mark>

                <template v-else>
                  {{ segment.text }}
                </template>
              </template>
            </span>

            <span
              v-if="row.description"
              class="mizu-multi-select__option-description"
            >
              {{ row.description }}
            </span>
          </span>
        </li>

        <li
          v-if="!filteredOptions.length"
          class="mizu-multi-select__empty"
          role="presentation"
        >
          {{ emptyMessage }}
        </li>
      </ul>

      <span
        v-if="filter"
        class="mizu-multi-select__sr-only"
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
   MizuUI - MultiSelect
   ========================================== */

.mizu-multi-select {
  position: relative;
  display: inline-block;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);

  --mizu-multi-select-bg: var(--mizu-glass-bg);
  --mizu-multi-select-hover: var(--mizu-glass-bg-hover);
}

/* ==========================================
   Control
   ========================================== */

.mizu-multi-select__control {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;

  width: 100%;
  min-height: var(--mizu-control-height-md);
  box-sizing: border-box;

  padding: 0.1875rem var(--mizu-control-padding-md);

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: var(--mizu-multi-select-bg);

  font-size: var(--mizu-font-size-md);
  line-height: 1.4;
  color: var(--mizu-text);

  cursor: pointer;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* ==========================================
   Coloured Control
   ========================================== */

.mizu-multi-select:not(.mizu-multi-select--glass) {
  --mizu-multi-select-bg: color-mix(
    in srgb,
    var(--mizu-multi-select-color) 35%,
    transparent
  );

  --mizu-multi-select-hover: color-mix(
    in srgb,
    var(--mizu-multi-select-color) 45%,
    transparent
  );
}

/* ==========================================
   Mizu Brand Gradient
   ========================================== */

.mizu-multi-select--mizu {
  --mizu-multi-select-bg: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 35%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 35%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 35%, transparent)
  );

  --mizu-multi-select-hover: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 45%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 45%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 45%, transparent)
  );
}

.mizu-multi-select:not(.mizu-multi-select--disabled)
.mizu-multi-select__control:hover {
  background: var(--mizu-multi-select-hover);
}

.mizu-multi-select--open .mizu-multi-select__control {
  background: var(--mizu-multi-select-hover);

  border-color: color-mix(
    in srgb,
    var(--mizu-multi-select-color) 55%,
    var(--mizu-glass-border)
  );
}

.mizu-multi-select--glass.mizu-multi-select--open
.mizu-multi-select__control {
  border-color: var(--mizu-glass-border);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-multi-select--invalid .mizu-multi-select__control,
.mizu-multi-select--invalid .mizu-multi-select__control:hover {
  border-color: var(--mizu-red) !important;

  box-shadow: 0 0 0 1px color-mix(
    in srgb,
    var(--mizu-red) 35%,
    transparent
  ) !important;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-multi-select__control:has(
  .mizu-multi-select__trigger:focus-visible
) {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-multi-select--disabled .mizu-multi-select__control {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Trigger
   ========================================== */

.mizu-multi-select__trigger {
  flex: 1 1 3rem;
  align-self: stretch;

  display: flex;
  align-items: center;

  min-width: 3rem;
  min-height: 1.75rem;

  padding: 0;

  border: none;
  background: transparent;

  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  text-align: left;
  color: inherit;

  cursor: inherit;
  outline: none;
}

.mizu-multi-select__summary,
.mizu-multi-select__placeholder {
  min-width: 0;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.mizu-multi-select__placeholder {
  color: var(--mizu-placeholder);
}

/* ==========================================
   Chips
   ========================================== */

.mizu-multi-select__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;

  max-width: 100%;
  padding: 0.125rem 0.25rem 0.125rem 0.5rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 999px;

  background: color-mix(
    in srgb,
    var(--mizu-text) 8%,
    transparent
  );

  font-size: var(--mizu-font-size-sm);
  line-height: 1.3;
  color: var(--mizu-text);
}

.mizu-multi-select__chip-label {
  min-width: 0;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.mizu-multi-select__chip-remove,
.mizu-multi-select__clear,
.mizu-multi-select__search-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  padding: 0;

  border: none;
  border-radius: 50%;

  background: transparent;
  color: var(--mizu-text-muted);

  cursor: pointer;
}

.mizu-multi-select__chip-remove {
  width: 1.125rem;
  height: 1.125rem;
}

.mizu-multi-select__clear {
  width: 1.5rem;
  height: 1.5rem;
}

.mizu-multi-select__chip-remove:hover:not(:disabled),
.mizu-multi-select__clear:hover,
.mizu-multi-select__search-clear:hover {
  background: color-mix(
    in srgb,
    var(--mizu-text) 12%,
    transparent
  );

  color: var(--mizu-text);
}

/* ==========================================
   Chevron
   ========================================== */

.mizu-multi-select__chevron {
  flex-shrink: 0;

  margin-left: 0.25rem;

  color: var(--mizu-text-muted);

  transition: transform 0.2s ease;
}

.mizu-multi-select--open .mizu-multi-select__chevron {
  transform: rotate(180deg);
}

/* ==========================================
   Dropdown Panel
   ========================================== */

.mizu-multi-select__panel {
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

  background: color-mix(
    in srgb,
    var(--mizu-surface) 95%,
    transparent
  );

  color: var(--mizu-text);

  -webkit-backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    0 12px 32px color-mix(in srgb, var(--mizu-ink) 18%, transparent);
}

/* ==========================================
   Options List
   ========================================== */

.mizu-multi-select__list {
  max-height: 280px;

  overflow-y: auto;
  overscroll-behavior: contain;

  margin: 0;
  padding: 0;

  list-style: none;

  scrollbar-width: thin;
  scrollbar-color:
    var(--mizu-glass-border)
    transparent;
}

/* ==========================================
   Search
   ========================================== */

.mizu-multi-select__search {
  position: relative;
  flex-shrink: 0;
}

.mizu-multi-select__search-icon {
  position: absolute;

  top: 50%;
  left: 0.75rem;

  color: var(--mizu-text-muted);

  transform: translateY(-50%);
  pointer-events: none;
}

.mizu-multi-select__search-input {
  display: block;

  width: 100%;
  min-height: var(--mizu-control-height-sm);
  box-sizing: border-box;

  padding: 0 2.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 5%,
    transparent
  );

  color: var(--mizu-text);
  caret-color: var(--mizu-text);

  font-family: inherit;
  font-size: var(--mizu-font-size-md);

  -webkit-appearance: none;
  appearance: none;

  outline: none;

  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.mizu-multi-select__search-input::placeholder {
  color: var(--mizu-placeholder);
  opacity: 1;
}

.mizu-multi-select__search-input:hover {
  background: color-mix(
    in srgb,
    var(--mizu-text) 7%,
    transparent
  );
}

.mizu-multi-select__search-input:focus {
  border-color: color-mix(
    in srgb,
    var(--mizu-multi-select-color) 55%,
    var(--mizu-glass-border)
  );

  box-shadow: 0 0 0 2px color-mix(
    in srgb,
    var(--mizu-multi-select-color) 12%,
    transparent
  );
}

.mizu-multi-select__search-clear {
  position: absolute;

  top: 50%;
  right: 0.5rem;

  width: 1.5rem;
  height: 1.5rem;

  transform: translateY(-50%);
}

/* ==========================================
   Options
   ========================================== */

.mizu-multi-select__option {
  display: flex;
  align-items: center;

  gap: 0.75rem;

  padding: 0.625rem 0.75rem;

  border-radius: 0.5rem;

  background: transparent;
  color: var(--mizu-text);

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.mizu-multi-select__option--all {
  font-weight: 600;
}

.mizu-multi-select__option-text {
  display: flex;
  flex-direction: column;

  min-width: 0;
}

.mizu-multi-select__option-label {
  font-size: 0.95rem;
  line-height: 1.35;
}

.mizu-multi-select__option-description {
  margin-top: 2px;

  font-size: 0.8rem;
  line-height: 1.35;

  color: var(--mizu-text-muted);
}

.mizu-multi-select__option--active:not(
  .mizu-multi-select__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-multi-select-color) 12%,
    transparent
  );
}

.mizu-multi-select--glass
.mizu-multi-select__option--active:not(
  .mizu-multi-select__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-text) 7%,
    transparent
  );
}

.mizu-multi-select--mizu
.mizu-multi-select__option--active:not(
  .mizu-multi-select__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-mizu) 12%,
    transparent
  );
}

.mizu-multi-select__option--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ==========================================
   Checkbox Box
   ========================================== */

.mizu-multi-select__box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 1.125rem;
  height: 1.125rem;

  border: 1px solid var(--mizu-text-muted);
  border-radius: 0.3rem;

  background: color-mix(
    in srgb,
    var(--mizu-text) 4%,
    transparent
  );

  color: var(--mizu-surface);

  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.mizu-multi-select__box--checked,
.mizu-multi-select__box--partial {
  border-color: var(--mizu-multi-select-color);
  background: var(--mizu-multi-select-color);
}

.mizu-multi-select__dash {
  width: 0.5rem;
  height: 2px;

  border-radius: 1px;

  background: var(--mizu-surface);
}

/* ==========================================
   Match Highlight
   ========================================== */

.mizu-multi-select__match {
  background: transparent;
  color: inherit;

  font-weight: 700;

  text-decoration: underline;
  text-decoration-color: var(--mizu-multi-select-color);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

/* ==========================================
   Empty
   ========================================== */

.mizu-multi-select__empty {
  padding: 0.625rem 0.75rem;

  font-size: 0.9rem;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Screen Reader Only
   ========================================== */

.mizu-multi-select__sr-only {
  position: absolute;

  width: 1px;
  height: 1px;

  overflow: hidden;

  clip: rect(0 0 0 0);
  clip-path: inset(50%);

  white-space: nowrap;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-multi-select__control,
  .mizu-multi-select__chevron,
  .mizu-multi-select__search-input,
  .mizu-multi-select__box,
  .mizu-multi-select__option {
    transition: none;
  }
}
</style>
