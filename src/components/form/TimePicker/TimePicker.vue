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
import Button from '../../button/Button/Button.vue'

/* ==========================================
   MizuUI - TimePicker
   ========================================== */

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
    default: 'Select a time',
  },

  step: {
    type: Number,
    default: 15,
    validator: (value) =>
      Number.isInteger(value) &&
      value >= 1 &&
      value <= 60,
  },

  min: {
    type: String,
    default: undefined,
  },

  max: {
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

const emit = defineEmits([
  'update:modelValue',
  'change',
])

/* ==========================================
   Time Helpers

   HH:mm, 24-hour format.
   No date or timezone conversion.
   ========================================== */

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/

function pad(value) {
  return String(value).padStart(2, '0')
}

function toTime(hour, minute) {
  return `${pad(hour)}:${pad(minute)}`
}

function parseTime(value) {
  if (typeof value !== 'string') return null

  const match = value.match(TIME_PATTERN)
  if (!match) return null

  return {
    hour: Number(match[1]),
    minute: Number(match[2]),
  }
}

function isTimeDisabled(time) {
  if (!parseTime(time)) return true

  const min = parseTime(props.min)
    ? props.min
    : null

  const max = parseTime(props.max)
    ? props.max
    : null

  return Boolean(
    (min && time < min) ||
    (max && time > max)
  )
}

/* ==========================================
   Available Options
   ========================================== */

const hours = Array.from(
  { length: 24 },
  (_, index) => index
)

const minutes = computed(() => {
  const step = Number.isInteger(props.step) &&
    props.step >= 1 &&
    props.step <= 60
      ? props.step
      : 15

  const result = []

  for (let minute = 0; minute < 60; minute += step) {
    result.push(minute)
  }

  return result
})

function firstEnabledMinute(hour) {
  if (hour === null || hour === undefined) {
    return undefined
  }

  return minutes.value.find(
    (minute) =>
      !isTimeDisabled(toTime(hour, minute))
  )
}

function isHourDisabled(hour) {
  return firstEnabledMinute(hour) === undefined
}

const firstEnabledHour = computed(() =>
  hours.find((hour) => !isHourDisabled(hour))
)

const availableTimes = computed(() =>
  hours.flatMap((hour) =>
    minutes.value
      .map((minute) => toTime(hour, minute))
      .filter((time) => !isTimeDisabled(time))
  )
)

/* ==========================================
   Identifiers
   ========================================== */

const generatedId = useId()

const triggerId = computed(() =>
  props.id || `${generatedId}-time`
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

/*
  workingHour tracks the hour currently being
  edited, independently of parent v-model timing.

  Clicking an hour still emits a complete time.
*/
const workingHour = ref(null)

const selected = computed(() =>
  parseTime(props.modelValue)
)

const activeHour = computed(() =>
  selected.value?.hour ?? null
)

const activeMinute = computed(() =>
  selected.value?.minute ?? null
)

const baseHour = computed(() => {
  if (
    workingHour.value !== null &&
    !isHourDisabled(workingHour.value)
  ) {
    return workingHour.value
  }

  if (
    activeHour.value !== null &&
    !isHourDisabled(activeHour.value)
  ) {
    return activeHour.value
  }

  return firstEnabledHour.value
})

const focusHour = computed(() =>
  baseHour.value
)

const focusMinute = computed(() => {
  const hour = baseHour.value

  if (hour === undefined) return undefined

  if (
    activeMinute.value !== null &&
    minutes.value.includes(activeMinute.value) &&
    !isTimeDisabled(toTime(hour, activeMinute.value))
  ) {
    return activeMinute.value
  }

  return firstEnabledMinute(hour)
})

function isMinuteDisabled(minute) {
  if (baseHour.value === undefined) return true

  return isTimeDisabled(
    toTime(baseHour.value, minute)
  )
}

/* ==========================================
   Synchronisation

   Preserve externally supplied values.
   Never silently round or overwrite modelValue.
   ========================================== */

watch(
  () => props.modelValue,
  () => {
    if (!isOpen.value) {
      workingHour.value = null
    }
  }
)

watch(
  () => [props.min, props.max, props.step],
  () => {
    if (
      workingHour.value !== null &&
      isHourDisabled(workingHour.value)
    ) {
      workingHour.value = null
    }

    if (isOpen.value) {
      nextTick(() => {
        scrollColumn('hour')
        scrollColumn('minute')
      })
    }
  }
)

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled && isOpen.value) {
      close()
    }
  }
)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-time-picker',
  `mizu-time-picker--${props.color}`,
  {
    'mizu-time-picker--open': isOpen.value,
    'mizu-time-picker--invalid': props.invalid,
    'mizu-time-picker--disabled': props.disabled,
    'mizu-time-picker--has-value': Boolean(selected.value),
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
   Value
   ========================================== */

function setValue(value) {
  emit('update:modelValue', value)
  emit('change', value)
}

/*
  Selecting an hour immediately updates the
  value, preserving the minute where possible.

  The popup stays open so the minute can be
  adjusted if required.
*/
function pickHour(hour) {
  if (props.disabled || isHourDisabled(hour)) return

  const currentMinute = activeMinute.value

  const minute =
    currentMinute !== null &&
    minutes.value.includes(currentMinute) &&
    !isTimeDisabled(toTime(hour, currentMinute))
      ? currentMinute
      : firstEnabledMinute(hour)

  if (minute === undefined) return

  workingHour.value = hour

  setValue(toTime(hour, minute))

  nextTick(() => {
    scrollColumn('minute')
  })
}

/*
  Selecting a minute commits the complete
  time and closes the popup.
*/
function pickMinute(minute) {
  if (props.disabled || isMinuteDisabled(minute)) return

  const hour = baseHour.value

  if (hour === undefined) return

  setValue(toTime(hour, minute))
  close(true)
}

/* ==========================================
   Now
   ========================================== */

function currentTime() {
  const now = new Date()

  return toTime(
    now.getHours(),
    now.getMinutes()
  )
}

function availableNow() {
  const now = currentTime()

  return availableTimes.value.some(
    (time) => time <= now
  ) && !isTimeDisabled(now)
}

function setNow() {
  if (props.disabled || !availableNow()) return

  const now = currentTime()

  const selectedTime = availableTimes.value
    .filter((time) => time <= now)
    .at(-1)

  if (!selectedTime) return

  setValue(selectedTime)
  close(true)
}

/* ==========================================
   Clear
   ========================================== */

function clear() {
  if (props.disabled || props.required) return

  setValue(null)
  close(true)
}

/* ==========================================
   Scrolling
   ========================================== */

function scrollColumn(column) {
  const item = panel.value?.querySelector(
    `[data-col="${column}"][tabindex="0"]:not(:disabled)`
  )

  const container = item?.parentElement

  if (item && container) {
    container.scrollTop =
      item.offsetTop -
      container.offsetTop -
      container.clientHeight / 2 +
      item.offsetHeight / 2
  }

  return item
}

/* ==========================================
   Open / Close
   ========================================== */

function open() {
  if (props.disabled || isOpen.value) return

  workingHour.value = null
  isOpen.value = true

  nextTick(() => {
    if (!isOpen.value) return

    const hourItem = scrollColumn('hour')
    scrollColumn('minute')

    hourItem?.focus({ preventScroll: true })
  })
}

function close(returnFocus = false) {
  if (!isOpen.value) return

  isOpen.value = false
  workingHour.value = null

  if (returnFocus) {
    nextTick(() => {
      trigger.value?.focus()
    })
  }
}

function toggle() {
  isOpen.value ? close() : open()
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
    return
  }

  const column = event.target?.dataset?.col

  if (!column || !panel.value) return

  const items = [
    ...panel.value.querySelectorAll(
      `[data-col="${column}"]:not(:disabled)`
    ),
  ]

  const index = items.indexOf(event.target)

  if (index === -1) return

  const otherColumn =
    column === 'hour' ? 'minute' : 'hour'

  let target = null

  switch (event.key) {
    case 'ArrowDown':
      target = items[index + 1] || items[0]
      break

    case 'ArrowUp':
      target = items[index - 1] || items.at(-1)
      break

    case 'Home':
      target = items[0]
      break

    case 'End':
      target = items.at(-1)
      break

    case 'ArrowRight':
    case 'ArrowLeft':
      if (
        (event.key === 'ArrowRight' && column === 'hour') ||
        (event.key === 'ArrowLeft' && column === 'minute')
      ) {
        target =
          panel.value.querySelector(
            `[data-col="${otherColumn}"][tabindex="0"]:not(:disabled)`
          ) ||
          panel.value.querySelector(
            `[data-col="${otherColumn}"]:not(:disabled)`
          )
      }
      break
  }

  if (target) {
    event.preventDefault()
    target.focus()
    target.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    })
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
  if (!isOpen.value) return

  const next = event.relatedTarget

  if (next && root.value?.contains(next)) {
    return
  }

  nextTick(() => {
    if (
      isOpen.value &&
      root.value &&
      !root.value.contains(document.activeElement)
    ) {
      close()
    }
  })
}

/* ==========================================
   Public API
   ========================================== */

function focus() {
  trigger.value?.focus()
}

defineExpose({
  focus,
})

/* ==========================================
   Lifecycle
   ========================================== */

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
      class="mizu-component mizu-glass mizu-time-picker__trigger"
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
        class="mizu-time-picker__value"
        :class="{
          'mizu-time-picker__value--placeholder': !selected,
        }"
      >
        {{ selected ? modelValue : placeholder }}
      </span>

      <svg
        class="mizu-time-picker__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    </button>

    <!-- Native Form Participation -->
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="selected ? modelValue : ''"
      :disabled="disabled"
    />

    <!-- Panel -->
    <div
      v-if="isOpen"
      :id="panelId"
      ref="panel"
      role="dialog"
      aria-label="Choose time"
      class="mizu-time-picker__panel"
      @keydown="handlePanelKeydown"
    >
      <!-- Column Labels -->
      <div
        class="mizu-time-picker__labels"
        aria-hidden="true"
      >
        <span>Hour</span>
        <span>Min</span>
      </div>

      <div class="mizu-time-picker__columns">
        <!-- Hours -->
        <div
          class="mizu-time-picker__column"
          role="group"
          aria-label="Hour"
        >
          <button
            v-for="hour in hours"
            :key="`hour-${hour}`"
            type="button"
            class="mizu-time-picker__option"
            :class="{
              'mizu-time-picker__option--selected':
                hour === activeHour,
            }"
            data-col="hour"
            :tabindex="hour === focusHour && !isHourDisabled(hour) ? 0 : -1"
            :disabled="isHourDisabled(hour)"
            :aria-pressed="hour === activeHour"
            :aria-label="`${pad(hour)} hours`"
            @click="pickHour(hour)"
          >
            {{ pad(hour) }}
          </button>
        </div>

        <!-- Minutes -->
        <div
          class="mizu-time-picker__column"
          role="group"
          aria-label="Minute"
        >
          <button
            v-for="minute in minutes"
            :key="`minute-${minute}`"
            type="button"
            class="mizu-time-picker__option"
            :class="{
              'mizu-time-picker__option--selected':
                minute === activeMinute,
            }"
            data-col="minute"
            :tabindex="
              minute === focusMinute && !isMinuteDisabled(minute)
                ? 0
                : -1
            "
            :disabled="isMinuteDisabled(minute)"
            :aria-pressed="minute === activeMinute"
            :aria-label="`${pad(minute)} minutes`"
            @click="pickMinute(minute)"
          >
            {{ pad(minute) }}
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="mizu-time-picker__footer">
        <Button
          label="Now"
          size="sm"
          variant="text"
          :color="buttonColor"
          :disabled="!availableNow()"
          @click="setNow"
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
   MizuUI - TimePicker
   ========================================== */

.mizu-time-picker {
  position: relative;
  display: inline-block;
  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
}

/* ==========================================
   Open Dropdown Stacking
   ========================================== */

.mizu-time-picker--open {
  z-index: 100;
}

/* ==========================================
   Trigger
   ========================================== */

.mizu-time-picker__trigger {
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
  font-variant-numeric: tabular-nums;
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

.mizu-time-picker:not(.mizu-time-picker--glass) {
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
.mizu-time-picker--mizu {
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
.mizu-time-picker:not(.mizu-time-picker--glass)
.mizu-time-picker__trigger {
  background: var(--mizu-glass-bg);
}

/* Hover */
.mizu-time-picker:not(.mizu-time-picker--glass)
.mizu-time-picker__trigger:hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

/* Open */
.mizu-time-picker--open .mizu-time-picker__trigger {
  background: var(--mizu-glass-bg-hover);

  border-color: color-mix(
    in srgb,
    var(--mizu-picker-color) 55%,
    var(--mizu-glass-border)
  );
}

/* Glass retains its glass border */
.mizu-time-picker--glass.mizu-time-picker--open
.mizu-time-picker__trigger {
  border-color: var(--mizu-glass-border);
}

/* ==========================================
   Invalid State
   ========================================== */

.mizu-time-picker--invalid .mizu-time-picker__trigger,
.mizu-time-picker--invalid .mizu-time-picker__trigger:hover,
.mizu-time-picker--invalid .mizu-time-picker__trigger:focus {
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

.mizu-time-picker__value {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.mizu-time-picker__value--placeholder {
  color: var(--mizu-placeholder);
}

/* ==========================================
   Icon
   ========================================== */

.mizu-time-picker__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;

  color: var(--mizu-text-muted);
}

/* ==========================================
   Panel
   ========================================== */

.mizu-time-picker__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 1000;

  width: 200px;
  max-width: calc(100vw - 24px);
  padding: 10px;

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

.mizu-time-picker__labels,
.mizu-time-picker__columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.mizu-time-picker__labels {
  margin-bottom: 6px;
}

.mizu-time-picker__labels span {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-align: center;
  text-transform: uppercase;
  color: var(--mizu-text-muted);
}

.mizu-time-picker__column {
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 2px;

  max-height: 224px;
  overflow-y: auto;
  padding: 2px;

  scrollbar-width: thin;
}

/* ==========================================
   Options
   ========================================== */

.mizu-time-picker__option {
  flex-shrink: 0;

  padding: 0.4rem 0;

  border: 1px solid transparent;
  border-radius: 0.5rem;

  background: transparent;
  color: var(--mizu-text);

  font: inherit;
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
  text-align: center;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.mizu-time-picker__option:not(.mizu-time-picker__option--selected):hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-picker-color) 15%,
    transparent
  );
}

.mizu-time-picker--glass
.mizu-time-picker__option:not(.mizu-time-picker__option--selected):hover:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

/* Selected - coloured */
.mizu-time-picker__option--selected {
  background: var(--mizu-picker-color);
  color: var(--mizu-white);
  font-weight: 600;
}

/* Selected - Mizu gradient */
.mizu-time-picker--mizu .mizu-time-picker__option--selected {
  background: var(--mizu-gradient);
}

/* Selected - glass */
.mizu-time-picker--glass .mizu-time-picker__option--selected {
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
.mizu-time-picker--white .mizu-time-picker__option--selected {
  color: var(--mizu-black);
}

.mizu-time-picker__option:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.mizu-time-picker__option:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}

/* ==========================================
   Footer
   ========================================== */

.mizu-time-picker__footer {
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

.mizu-time-picker__trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   Focus
   ========================================== */

.mizu-time-picker__trigger:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-time-picker__trigger,
  .mizu-time-picker__option {
    transition: none;
  }
}
</style>