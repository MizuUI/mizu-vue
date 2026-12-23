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
   MizuUI - AutoComplete
   ========================================== */

defineOptions({
  name: 'AutoComplete',
  inheritAttrs: false,
})

const attrs = useAttrs()

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  modelValue: {
    type: [String, Number, Object],
    default: null,
  },

  suggestions: {
    type: Array,
    default: () => [],
  },

  optionLabel: {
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

  minLength: {
    type: Number,
    default: 1,
  },

  delay: {
    type: Number,
    default: 300,
  },

  forceSelection: {
    type: Boolean,
    default: false,
  },

  loading: {
    type: Boolean,
    default: false,
  },

  placeholder: {
    type: String,
    default: undefined,
  },

  emptyMessage: {
    type: String,
    default: 'No results found',
  },

  loadingMessage: {
    type: String,
    default: 'Loading...',
  },

  highlightMatches: {
    type: Boolean,
    default: true,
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

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'complete',
  'select',
  'clear',
])

/* ==========================================
   Identifiers
   ========================================== */

const generatedId = useId()

const inputId = computed(() =>
  props.id || `${generatedId}-auto-complete`
)

const listboxId = computed(() =>
  `${inputId.value}-listbox`
)

function optionId(index) {
  return `${inputId.value}-option-${index}`
}

/* ==========================================
   Option Helpers
   ========================================== */

function isObject(option) {
  return option !== null && typeof option === 'object'
}

function getLabel(option) {
  if (option === null || option === undefined) {
    return ''
  }

  if (isObject(option) && props.optionLabel) {
    return String(option[props.optionLabel] ?? '')
  }

  return String(option)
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

const entries = computed(() =>
  props.suggestions.map((option, index) => ({
    option,
    index,
    id: optionId(index),
    label: getLabel(option),
    description: getDescription(option),
    disabled: getDisabled(option),
  }))
)

/* ==========================================
   Text and Highlighting

   The app supplies the suggestions, so the
   filter is only used to highlight matches.
   ========================================== */

const inputText = ref(getLabel(props.modelValue))

const {
  query,
  highlight,
} = useOptionFilter({
  items: () => [],
  getText: () => [],
  minLength: () => props.minLength,
})

function labelSegments(entry) {
  if (!props.highlightMatches) {
    return [
      {
        text: entry.label,
        match: false,
      },
    ]
  }

  return highlight(entry.label)
}

// Keep the text in step with the bound value
watch(
  () => props.modelValue,
  (value) => {
    const text = getLabel(value)

    if (text !== inputText.value) {
      inputText.value = text
    }
  }
)

/* ==========================================
   State
   ========================================== */

const root = ref(null)
const inputRef = ref(null)
const optionRefs = ref([])

const isOpen = ref(false)
const activeIndex = ref(-1)
const searched = ref(false)

let timer = null

const activeId = computed(() =>
  isOpen.value && activeIndex.value >= 0
    ? entries.value[activeIndex.value]?.id
    : undefined
)

const showPanel = computed(() =>
  isOpen.value &&
  (
    props.loading ||
    entries.value.length > 0 ||
    searched.value
  )
)

const statusMessage = computed(() => {
  if (!showPanel.value || props.loading) {
    return ''
  }

  const count = entries.value.length

  if (!count) {
    return props.emptyMessage
  }

  return count === 1
    ? '1 suggestion available'
    : `${count} suggestions available`
})

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-auto-complete',

  `mizu-auto-complete--${props.color}`,

  {
    'mizu-auto-complete--open': showPanel.value,
    'mizu-auto-complete--disabled': props.disabled,
    'mizu-auto-complete--invalid': props.invalid,
    'mizu-auto-complete--loading': props.loading,
  },
])

const rootStyle = computed(() => ({
  '--mizu-auto-complete-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

/* ==========================================
   Open / Close
   ========================================== */

function open() {
  if (props.disabled) {
    return
  }

  isOpen.value = true
}

function close() {
  isOpen.value = false
  activeIndex.value = -1
}

// New suggestions arrive asynchronously, so reset the highlight
watch(entries, () => {
  optionRefs.value = []
  activeIndex.value = -1
})

/* ==========================================
   Searching
   ========================================== */

function search(text) {
  if (text.trim().length < Math.max(0, props.minLength)) {
    searched.value = false
    close()
    return
  }

  searched.value = true
  query.value = text
  open()

  emit('complete', { query: text })
}

function scheduleSearch(text) {
  clearTimeout(timer)

  if (props.delay > 0) {
    timer = setTimeout(() => search(text), props.delay)
  } else {
    search(text)
  }
}

onBeforeUnmount(() => {
  clearTimeout(timer)
})

/* ==========================================
   Input
   ========================================== */

function handleInput(event) {
  const text = event.target.value

  inputText.value = text

  if (text === '') {
    clearTimeout(timer)
    searched.value = false
    close()

    emit(
      'update:modelValue',
      props.forceSelection ? null : ''
    )

    emit('clear')

    return
  }

  // With forceSelection only a chosen suggestion updates the value
  if (!props.forceSelection) {
    emit('update:modelValue', text)
  }

  scheduleSearch(text)
}

/* ==========================================
   Selection
   ========================================== */

function select(entry) {
  if (
    !entry ||
    entry.disabled ||
    props.disabled
  ) {
    return
  }

  clearTimeout(timer)

  inputText.value = entry.label

  emit('update:modelValue', entry.option)
  emit('select', entry.option)

  searched.value = false
  close()
}

function setActive(position) {
  activeIndex.value = position

  nextTick(() => {
    optionRefs.value[position]?.scrollIntoView({
      block: 'nearest',
    })
  })
}

function move(direction) {
  const list = entries.value
  let position = activeIndex.value

  for (
    let attempts = 0;
    attempts < list.length;
    attempts++
  ) {
    position += direction

    if (position < 0) {
      activeIndex.value = -1
      return
    }

    if (position >= list.length) {
      return
    }

    if (!list[position].disabled) {
      setActive(position)
      return
    }
  }
}

function hover(position) {
  if (!entries.value[position]?.disabled) {
    activeIndex.value = position
  }
}

/* ==========================================
   Force Selection
   ========================================== */

function resolveForcedValue() {
  if (!props.forceSelection) {
    return
  }

  const text = inputText.value

  if (text === getLabel(props.modelValue)) {
    return
  }

  const match = entries.value.find(
    (entry) =>
      !entry.disabled &&
      entry.label.toLocaleLowerCase() ===
        text.trim().toLocaleLowerCase()
  )

  if (match) {
    select(match)
    return
  }

  inputText.value = ''

  emit('update:modelValue', null)
  emit('clear')
}

/* ==========================================
   Keyboard
   ========================================== */

function handleKeydown(event) {
  if (props.disabled) {
    return
  }

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()

      if (!showPanel.value) {
        if (entries.value.length) {
          open()
        }

        return
      }

      move(1)
      break

    case 'ArrowUp':
      event.preventDefault()

      if (showPanel.value) {
        move(-1)
      }

      break

    case 'Enter':
      if (!showPanel.value) {
        return
      }

      // Keep the surrounding form from submitting
      event.preventDefault()

      if (activeIndex.value >= 0) {
        select(entries.value[activeIndex.value])
      } else {
        close()
      }

      break

    case 'Escape':
      if (showPanel.value) {
        event.preventDefault()
        close()
      }

      break

    case 'Tab':
      if (
        showPanel.value &&
        activeIndex.value >= 0
      ) {
        select(entries.value[activeIndex.value])
      } else {
        close()
      }

      break
  }
}

/* ==========================================
   Focus
   ========================================== */

function handleFocusOut(event) {
  if (root.value?.contains(event.relatedTarget)) {
    return
  }

  clearTimeout(timer)
  resolveForcedValue()
  close()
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
  inputRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <div
    ref="root"
    :class="classes"
    :style="rootStyle"
    @focusout="handleFocusOut"
  >
    <!-- ======================================
         Input
         ====================================== -->

    <input
      v-bind="attrs"
      :id="inputId"
      ref="inputRef"
      type="text"
      role="combobox"
      class="mizu-component mizu-glass mizu-input mizu-auto-complete__input"
      :class="{ 'mizu-invalid': invalid }"
      :name="name"
      :value="inputText"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      autocomplete="off"
      aria-autocomplete="list"
      aria-haspopup="listbox"
      :aria-expanded="showPanel"
      :aria-controls="showPanel ? listboxId : undefined"
      :aria-activedescendant="activeId"
      :aria-busy="loading || undefined"
      :aria-invalid="
        invalid
          ? 'true'
          : (attrs['aria-invalid'] ?? undefined)
      "
      @input="handleInput"
      @keydown="handleKeydown"
    />

    <Icon
      v-if="loading"
      name="spinner"
      :size="16"
      class="mizu-auto-complete__spinner"
    />

    <!-- ======================================
         Suggestions
         ====================================== -->

    <div
      v-if="showPanel"
      class="mizu-auto-complete__panel"
    >
      <ul
        :id="listboxId"
        role="listbox"
        class="mizu-auto-complete__list"
        :aria-label="placeholder || 'Suggestions'"
        :aria-busy="loading || undefined"
      >
        <li
          v-for="(entry, position) in entries"
          :id="entry.id"
          :key="entry.id"
          :ref="(element) => {
            optionRefs[position] = element
          }"
          role="option"
          class="mizu-auto-complete__option"
          :class="{
            'mizu-auto-complete__option--active':
              position === activeIndex,

            'mizu-auto-complete__option--disabled':
              entry.disabled,
          }"
          :aria-selected="position === activeIndex"
          :aria-disabled="entry.disabled || undefined"
          @mousedown.prevent
          @mouseenter="hover(position)"
          @click="select(entry)"
        >
          <span class="mizu-auto-complete__option-label">
            <template
              v-for="(segment, segmentIndex) in labelSegments(entry)"
              :key="segmentIndex"
            >
              <mark
                v-if="segment.match"
                class="mizu-auto-complete__match"
              >{{ segment.text }}</mark>

              <template v-else>
                {{ segment.text }}
              </template>
            </template>
          </span>

          <span
            v-if="entry.description"
            class="mizu-auto-complete__option-description"
          >
            {{ entry.description }}
          </span>
        </li>

        <li
          v-if="loading && !entries.length"
          class="mizu-auto-complete__message"
          role="presentation"
        >
          {{ loadingMessage }}
        </li>

        <li
          v-else-if="!entries.length"
          class="mizu-auto-complete__message"
          role="presentation"
        >
          {{ emptyMessage }}
        </li>
      </ul>
    </div>

    <span
      class="mizu-auto-complete__sr-only"
      role="status"
      aria-live="polite"
    >
      {{ statusMessage }}
    </span>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - AutoComplete
   ========================================== */

.mizu-auto-complete {
  position: relative;
  display: inline-block;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
}

/* ==========================================
   Input
   ========================================== */

.mizu-auto-complete__input {
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  min-height: var(--mizu-control-height-md);
  padding: 0 var(--mizu-control-padding-md);

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  font-family: inherit;
  font-size: var(--mizu-font-size-md);
  line-height: 1.4;

  color: var(--mizu-text);

  outline: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.mizu-auto-complete--loading .mizu-auto-complete__input {
  padding-right: 2.5rem;
}

.mizu-auto-complete__input::placeholder {
  color: var(--mizu-placeholder);
  opacity: 1;
}

/* ==========================================
   Coloured Glass
   ========================================== */

.mizu-auto-complete:not(.mizu-auto-complete--glass) {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-auto-complete-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-auto-complete-color) 45%,
    transparent
  );
}

/* ==========================================
   Mizu Brand Gradient
   ========================================== */

.mizu-auto-complete--mizu {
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

.mizu-auto-complete:not(.mizu-auto-complete--glass)
.mizu-auto-complete__input {
  background: var(--mizu-glass-bg);
}

.mizu-auto-complete:not(.mizu-auto-complete--glass)
.mizu-auto-complete__input:hover:not(:disabled),
.mizu-auto-complete:not(.mizu-auto-complete--glass)
.mizu-auto-complete__input:focus:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-auto-complete:not(.mizu-auto-complete--glass)
.mizu-auto-complete__input:focus {
  border-color: color-mix(
    in srgb,
    var(--mizu-auto-complete-color) 55%,
    var(--mizu-glass-border)
  );
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-auto-complete--invalid .mizu-auto-complete__input,
.mizu-auto-complete--invalid .mizu-auto-complete__input:hover,
.mizu-auto-complete--invalid .mizu-auto-complete__input:focus {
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

.mizu-auto-complete__input:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-auto-complete__input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Loading Spinner
   ========================================== */

.mizu-auto-complete__spinner {
  position: absolute;

  top: calc(var(--mizu-control-height-md) / 2);
  right: 1rem;

  color: var(--mizu-text-muted);

  transform: translateY(-50%);
  pointer-events: none;

  animation: mizu-auto-complete-spin 0.8s linear infinite;
}

@keyframes mizu-auto-complete-spin {
  to {
    transform: translateY(-50%) rotate(360deg);
  }
}

/* ==========================================
   Suggestions Panel
   ========================================== */

.mizu-auto-complete__panel {
  position: absolute;

  top: calc(100% + 6px);
  left: 0;
  right: 0;

  z-index: 1000;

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

.mizu-auto-complete__list {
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
   Options
   ========================================== */

.mizu-auto-complete__option {
  display: flex;
  flex-direction: column;

  padding: 0.625rem 0.75rem;

  border-radius: 0.5rem;

  background: transparent;
  color: var(--mizu-text);

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.mizu-auto-complete__option-label {
  font-size: 0.95rem;
  line-height: 1.35;
}

.mizu-auto-complete__option-description {
  margin-top: 2px;

  font-size: 0.8rem;
  line-height: 1.35;

  color: var(--mizu-text-muted);
}

.mizu-auto-complete__option--active:not(
  .mizu-auto-complete__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-auto-complete-color) 12%,
    transparent
  );
}

.mizu-auto-complete--glass
.mizu-auto-complete__option--active:not(
  .mizu-auto-complete__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-text) 7%,
    transparent
  );
}

.mizu-auto-complete--mizu
.mizu-auto-complete__option--active:not(
  .mizu-auto-complete__option--disabled
) {
  background: color-mix(
    in srgb,
    var(--mizu-mizu) 12%,
    transparent
  );
}

.mizu-auto-complete__option--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ==========================================
   Match Highlight
   ========================================== */

.mizu-auto-complete__match {
  background: transparent;
  color: inherit;

  font-weight: 700;

  text-decoration: underline;
  text-decoration-color: var(--mizu-auto-complete-color);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

/* ==========================================
   Messages
   ========================================== */

.mizu-auto-complete__message {
  padding: 0.625rem 0.75rem;

  font-size: 0.9rem;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Screen Reader Only
   ========================================== */

.mizu-auto-complete__sr-only {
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
  .mizu-auto-complete__input,
  .mizu-auto-complete__option {
    transition: none;
  }

  .mizu-auto-complete__spinner {
    animation: none;
  }
}
</style>
