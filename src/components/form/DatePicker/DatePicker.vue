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
import Button from '../../button/Button/Button.vue'

defineOptions({
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = defineProps({
  modelValue: {
    type: String,
    default: null,
  },
  placeholder: {
    type: String,
    default: 'Select a date',
  },
  min: {
    type: String,
    default: undefined,
  },
  max: {
    type: String,
    default: undefined,
  },
  // 0 = Sunday, 1 = Monday ... 6 = Saturday
  weekStart: {
    type: Number,
    default: 1,
    validator: (value) =>
      Number.isInteger(value) && value >= 0 && value <= 6,
  },
  locale: {
    type: String,
    default: undefined,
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
   Timezone-safe Date Helpers

   All months below are 1-based (1 = January),
   matching the YYYY-MM-DD value format.
   ========================================== */

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function pad(value) {
  return String(value).padStart(2, '0')
}

function toKey(year, month, day) {
  return `${year}-${pad(month)}-${pad(day)}`
}

function fromDate(date) {
  return toKey(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate()
  )
}

// Local midday avoids DST edge cases.
// Month is 1-based; out-of-range values roll over.
function localDate(year, month, day) {
  const date = new Date(0)
  date.setFullYear(year, month - 1, day)
  date.setHours(12, 0, 0, 0)
  return date
}

function parseKey(key) {
  if (
    typeof key !== 'string' ||
    !DATE_PATTERN.test(key)
  ) {
    return null
  }

  const [year, month, day] = key.split('-').map(Number)
  const date = localDate(year, month, day)

  // Rejects impossible dates such as 2026-02-31
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }

  return { year, month, day }
}

function toLocalDate(key) {
  const parts = parseKey(key)
  if (!parts) return null

  return localDate(parts.year, parts.month, parts.day)
}

function addDays(key, amount) {
  const date = toLocalDate(key)
  if (!date) return todayKey()

  date.setDate(date.getDate() + amount)
  return fromDate(date)
}

function addMonths(key, amount) {
  const parts = parseKey(key)
  if (!parts) return todayKey()

  const target = localDate(parts.year, parts.month + amount, 1)

  // Day 0 of the following month = last day of the target month
  const daysInMonth = localDate(
    target.getFullYear(),
    target.getMonth() + 2,
    0
  ).getDate()

  return toKey(
    target.getFullYear(),
    target.getMonth() + 1,
    Math.min(parts.day, daysInMonth)
  )
}

function todayKey() {
  return fromDate(new Date())
}

function format(key, options) {
  const date = toLocalDate(key)
  if (!date) return ''

  return new Intl.DateTimeFormat(
    props.locale,
    options
  ).format(date)
}

function isOutOfRange(key) {
  return Boolean(
    (props.min && key < props.min) ||
    (props.max && key > props.max)
  )
}

function clampToRange(key) {
  if (props.min && key < props.min) return props.min
  if (props.max && key > props.max) return props.max
  return key
}

/* ==========================================
   Identifiers
   ========================================== */

const generatedId = useId()

const triggerId = computed(() =>
  props.id || `${generatedId}-date`
)

const panelId = computed(() =>
  `${triggerId.value}-panel`
)

/* ==========================================
   State
   ========================================== */

const root = ref(null)
const trigger = ref(null)
const panel = ref(null)

const isOpen = ref(false)
const focusedKey = ref(todayKey())

const selectedKey = computed(() =>
  parseKey(props.modelValue)
    ? props.modelValue
    : null
)

const hasValue = computed(() =>
  Boolean(selectedKey.value)
)

const displayValue = computed(() =>
  selectedKey.value
    ? format(selectedKey.value, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : ''
)

const view = computed(() =>
  parseKey(focusedKey.value)
)

const monthLabel = computed(() =>
  new Intl.DateTimeFormat(props.locale, {
    month: 'long',
    year: 'numeric',
  }).format(
    localDate(view.value.year, view.value.month, 1)
  )
)

// 7 January 2024 was a Sunday (day 0)
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, index) => {
    const dayOfWeek = (props.weekStart + index) % 7
    const date = localDate(2024, 1, 7 + dayOfWeek)

    return new Intl.DateTimeFormat(props.locale, {
      weekday: 'short',
    }).format(date)
  })
)

const cells = computed(() => {
  const { year, month } = view.value

  const firstKey = toKey(year, month, 1)

  const firstDayOfWeek = localDate(year, month, 1).getDay()

  const offset =
    (firstDayOfWeek - props.weekStart + 7) % 7

  const startKey = addDays(firstKey, -offset)
  const today = todayKey()

  return Array.from({ length: 42 }, (_, index) => {
    const key = addDays(startKey, index)
    const parts = parseKey(key)

    return {
      key,
      day: parts.day,
      isOutside: parts.month !== month,
      isToday: key === today,
      isSelected: key === selectedKey.value,
      isDisabled: isOutOfRange(key),
      label: format(key, { dateStyle: 'full' }),
    }
  })
})

/* ==========================================
   Month Navigation Limits
   ========================================== */

const canGoPrevious = computed(() => {
  if (!props.min) return true

  const { year, month } = view.value
  const previousMonthEnd = addDays(toKey(year, month, 1), -1)

  return previousMonthEnd >= props.min
})

const canGoNext = computed(() => {
  if (!props.max) return true

  const { year, month } = view.value
  const nextMonthStart = fromDate(localDate(year, month + 1, 1))

  return nextMonthStart <= props.max
})

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-date-picker',
  `mizu-date-picker--${props.color}`,
  {
    'mizu-date-picker--open': isOpen.value,
    'mizu-date-picker--invalid': props.invalid,
    'mizu-date-picker--disabled': props.disabled,
    'mizu-date-picker--has-value': hasValue.value,
  },
])

const pickerStyle = computed(() => ({
  '--mizu-picker-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

const buttonColor = computed(() =>
  props.color === 'glass' ? 'gray' : props.color
)

/* ==========================================
   Focus
   ========================================== */

function focus() {
  trigger.value?.focus()
}

function focusCell() {
  nextTick(() => {
    panel.value
      ?.querySelector(`[data-key="${focusedKey.value}"]`)
      ?.focus()
  })
}

defineExpose({
  focus,
})

/* ==========================================
   Open / Close / Select
   ========================================== */

function open() {
  if (props.disabled || isOpen.value) return

  focusedKey.value = clampToRange(
    selectedKey.value || todayKey()
  )

  isOpen.value = true
  focusCell()
}

function close(returnFocus = false) {
  if (!isOpen.value) return

  isOpen.value = false

  if (returnFocus) {
    trigger.value?.focus()
  }
}

function toggle() {
  isOpen.value ? close() : open()
}

function setValue(value) {
  emit('update:modelValue', value)
  emit('change', value)
}

function select(key) {
  if (isOutOfRange(key)) return

  setValue(key)
  close(true)
}

function clear() {
  setValue(null)
  close(true)
}

// Mouse navigation: keeps focus on the arrow button,
// but stays within min/max so a selectable day remains
function moveMonth(amount) {
  focusedKey.value = clampToRange(
    addMonths(focusedKey.value, amount)
  )
}

function moveFocus(key) {
  focusedKey.value = clampToRange(key)
  focusCell()
}

/* ==========================================
   Keyboard
   ========================================== */

function handleTriggerKeydown(event) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    open()
  }
}

function handlePanelKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close(true)
  }
}

// Enter and Space are handled by the native
// <button> click, so they are not handled here
function handleGridKeydown(event) {
  const key = focusedKey.value

  const dayOfWeek = toLocalDate(key).getDay()

  const fromWeekStart =
    (dayOfWeek - props.weekStart + 7) % 7

  const moves = {
    ArrowLeft: () => addDays(key, -1),
    ArrowRight: () => addDays(key, 1),
    ArrowUp: () => addDays(key, -7),
    ArrowDown: () => addDays(key, 7),
    Home: () => addDays(key, -fromWeekStart),
    End: () => addDays(key, 6 - fromWeekStart),
    PageUp: () =>
      addMonths(key, event.shiftKey ? -12 : -1),
    PageDown: () =>
      addMonths(key, event.shiftKey ? 12 : 1),
  }

  if (moves[event.key]) {
    event.preventDefault()
    moveFocus(moves[event.key]())
  }
}

/* ==========================================
   Click / Focus Outside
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

function handleFocusOut(event) {
  const next = event.relatedTarget

  if (
    isOpen.value &&
    next &&
    root.value &&
    !root.value.contains(next)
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
</script>

<template>
  <div
    ref="root"
    :class="classes"
    :style="pickerStyle"
    @focusout="handleFocusOut"
  >
    <!-- Trigger -->
    <button
      v-bind="attrs"
      :id="triggerId"
      ref="trigger"
      type="button"
      class="mizu-component mizu-glass mizu-date-picker__trigger"
      :disabled="disabled"
      aria-haspopup="dialog"
      :aria-expanded="isOpen"
      :aria-controls="isOpen ? panelId : undefined"
      :aria-required="required || undefined"
      :aria-invalid="
        invalid ? 'true' : (attrs['aria-invalid'] ?? undefined)
      "
      @click="toggle"
      @keydown="handleTriggerKeydown"
    >
      <span
        class="mizu-date-picker__value"
        :class="{
          'mizu-date-picker__value--placeholder': !selectedKey,
        }"
      >
        {{ selectedKey ? displayValue : placeholder }}
      </span>

      <svg
        class="mizu-date-picker__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    </button>

    <!-- Native Form Participation -->
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="selectedKey || ''"
      :disabled="disabled"
    />

    <!-- Calendar -->
    <div
      v-if="isOpen"
      :id="panelId"
      ref="panel"
      role="dialog"
      :aria-label="`Choose date, ${monthLabel}`"
      class="mizu-date-picker__panel"
      @keydown="handlePanelKeydown"
    >
      <div class="mizu-date-picker__header">
        <button
          type="button"
          class="mizu-date-picker__nav"
          aria-label="Previous month"
          :disabled="!canGoPrevious"
          @click="moveMonth(-1)"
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
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <span
          class="mizu-date-picker__title"
          aria-live="polite"
        >
          {{ monthLabel }}
        </span>

        <button
          type="button"
          class="mizu-date-picker__nav"
          aria-label="Next month"
          :disabled="!canGoNext"
          @click="moveMonth(1)"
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
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div
        class="mizu-date-picker__weekdays"
        aria-hidden="true"
      >
        <span
          v-for="(weekday, index) in weekdays"
          :key="index"
        >
          {{ weekday }}
        </span>
      </div>

      <div
        class="mizu-date-picker__grid"
        @keydown="handleGridKeydown"
      >
        <button
          v-for="cell in cells"
          :key="cell.key"
          type="button"
          class="mizu-date-picker__day"
          :class="{
            'mizu-date-picker__day--outside': cell.isOutside,
            'mizu-date-picker__day--today': cell.isToday,
            'mizu-date-picker__day--selected': cell.isSelected,
          }"
          :data-key="cell.key"
          :tabindex="cell.key === focusedKey ? 0 : -1"
          :disabled="cell.isDisabled"
          :aria-label="cell.label"
          :aria-pressed="cell.isSelected"
          :aria-current="cell.isToday ? 'date' : undefined"
          @click="select(cell.key)"
        >
          {{ cell.day }}
        </button>
      </div>

      <div class="mizu-date-picker__footer">
        <Button
          label="Today"
          size="sm"
          variant="text"
          :color="buttonColor"
          :disabled="isOutOfRange(todayKey())"
          @click="select(todayKey())"
        />

        <Button
          v-if="!required"
          label="Clear"
          size="sm"
          variant="text"
          color="gray"
          @click="clear"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - DatePicker
   ========================================== */

.mizu-date-picker {
  position: relative;
  display: inline-block;
  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
}

/* Raise the entire picker while its calendar is open */
.mizu-date-picker--open {
  z-index: 100;
}

/* ==========================================
   Trigger
   ========================================== */

.mizu-date-picker__trigger {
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

.mizu-date-picker:not(.mizu-date-picker--glass) {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-picker-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-picker-color) 45%,
    transparent
  );
}

/* Mizu brand gradient */
.mizu-date-picker--mizu {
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
.mizu-date-picker:not(.mizu-date-picker--glass)
.mizu-date-picker__trigger {
  background: var(--mizu-glass-bg);
}

/* Hover */
.mizu-date-picker:not(.mizu-date-picker--glass)
.mizu-date-picker__trigger:hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

/* Open */
.mizu-date-picker--open .mizu-date-picker__trigger {
  background: var(--mizu-glass-bg-hover);

  border-color: color-mix(
    in srgb,
    var(--mizu-picker-color) 55%,
    var(--mizu-glass-border)
  );
}

/* Glass retains its neutral border */
.mizu-date-picker--glass.mizu-date-picker--open
.mizu-date-picker__trigger {
  border-color: var(--mizu-glass-border);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-date-picker--invalid .mizu-date-picker__trigger,
.mizu-date-picker--invalid .mizu-date-picker__trigger:hover,
.mizu-date-picker--invalid .mizu-date-picker__trigger:focus {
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

.mizu-date-picker__value {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.mizu-date-picker__value--placeholder {
  color: var(--mizu-placeholder);
}

/* ==========================================
   Icon
   ========================================== */

.mizu-date-picker__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;

  color: var(--mizu-text-muted);
}

/* ==========================================
   Panel
   ========================================== */

.mizu-date-picker__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 1000;

  width: 296px;
  max-width: calc(100vw - 24px);
  padding: 12px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: color-mix(
    in srgb,
    var(--mizu-surface) 95%,
    transparent
  );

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
   Header
   ========================================== */

.mizu-date-picker__header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 8px;
}

.mizu-date-picker__title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--mizu-text);
}

.mizu-date-picker__nav {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 32px;
  height: 32px;
  padding: 0;

  border: 0;
  border-radius: 9999px;

  background: transparent;
  color: var(--mizu-text);

  cursor: pointer;
}

.mizu-date-picker__nav:hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-date-picker__nav:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.mizu-date-picker__nav:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-date-picker__nav svg {
  width: 18px;
  height: 18px;
}

/* ==========================================
   Grid
   ========================================== */

.mizu-date-picker__weekdays,
.mizu-date-picker__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}

.mizu-date-picker__weekdays span {
  padding: 4px 0;

  font-size: 0.75rem;
  font-weight: 600;
  text-align: center;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Days
   ========================================== */

.mizu-date-picker__day {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  aspect-ratio: 1;
  padding: 0;

  border: 1px solid transparent;
  border-radius: 9999px;

  background: transparent;
  color: var(--mizu-text);

  font: inherit;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.mizu-date-picker__day:not(.mizu-date-picker__day--selected):hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-picker-color) 15%,
    transparent
  );
}

.mizu-date-picker--glass
.mizu-date-picker__day:not(.mizu-date-picker__day--selected):hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-date-picker__day--outside {
  color: var(--mizu-text-muted);
  opacity: 0.6;
}

.mizu-date-picker__day--today {
  border-color: color-mix(
    in srgb,
    var(--mizu-picker-color) 60%,
    transparent
  );
  font-weight: 600;
}

.mizu-date-picker--mizu .mizu-date-picker__day--today {
  border-color: var(--mizu-mizu);
}

/* Selected - coloured */
.mizu-date-picker__day--selected {
  background: var(--mizu-picker-color);
  border-color: transparent;
  color: var(--mizu-white);
  font-weight: 600;
  opacity: 1;
}

/* Selected - Mizu gradient */
.mizu-date-picker--mizu .mizu-date-picker__day--selected {
  background: var(--mizu-gradient);
}

/* Selected - glass */
.mizu-date-picker--glass .mizu-date-picker__day--selected {
  background:
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--mizu-white) 16%, transparent),
      transparent 65%
    ),
    var(--mizu-glass-bg-hover);

  border-color: var(--mizu-glass-border);
  color: var(--mizu-text);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 45%, transparent),
    0 2px 6px color-mix(in srgb, var(--mizu-shade) 12%, transparent);
}

/* Selected - white needs dark text */
.mizu-date-picker--white .mizu-date-picker__day--selected {
  color: var(--mizu-black);
}

.mizu-date-picker__day:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.mizu-date-picker__day:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

/* ==========================================
   Footer
   ========================================== */

.mizu-date-picker__footer {
  display: flex;
  justify-content: space-between;
  gap: 8px;

  margin-top: 10px;
  padding-top: 10px;

  border-top: 1px solid var(--mizu-glass-border);
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-date-picker__trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-date-picker__trigger:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-date-picker__trigger,
  .mizu-date-picker__day {
    transition: none;
  }
}
</style>