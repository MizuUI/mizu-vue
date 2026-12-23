<script setup>
import {
  computed,
  nextTick,
  reactive,
  ref,
  useId,
  watch,
} from 'vue'

import Button from '../../button/Button/Button.vue'
import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Stepper

   A multi-step workflow with a step header,
   one content panel per step and Back / Next
   controls.

   Applications supply the content through
   `step-{key}` slots and decide what counts
   as valid through `beforeChange`. Stepper
   never validates business rules itself.
   ========================================== */

defineOptions({
  name: 'Stepper',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  model: {
    type: Array,
    default: () => [],
  },

  modelValue: {
    type: [String, Number],
    default: null,
  },

  orientation: {
    type: String,
    default: 'horizontal',
    validator: (value) =>
      ['horizontal', 'vertical'].includes(value),
  },

  // Users must complete steps in order
  linear: {
    type: Boolean,
    default: false,
  },

  // May return false (or a promise of false) to block a change
  beforeChange: {
    type: Function,
    default: null,
  },

  controls: {
    type: Boolean,
    default: true,
  },

  backLabel: {
    type: String,
    default: 'Back',
  },

  nextLabel: {
    type: String,
    default: 'Next',
  },

  finishLabel: {
    type: String,
    default: 'Finish',
  },

  optionalLabel: {
    type: String,
    default: 'Optional',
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

  disabled: {
    type: Boolean,
    default: false,
  },

  ariaLabel: {
    type: String,
    default: 'Steps',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'step-change',
  'finish',
])

/* ==========================================
   State
   ========================================== */

const generatedId = useId()

const stepRefs = ref([])

const internalValue = ref(props.modelValue)

// Keys of steps the user has moved past
const completed = reactive(new Set())

// Keys of steps that have been shown, so their content keeps its state
const visited = reactive(new Set())

const pending = ref(false)

/* ==========================================
   Model Helpers
   ========================================== */

const items = computed(() =>
  props.model.map((item, index) => ({
    ...item,
    key: item.key ?? index,
    index,
  }))
)

const activeIndex = computed(() => {
  const found = items.value.findIndex((item) =>
    Object.is(item.key, internalValue.value)
  )

  return found < 0 ? 0 : found
})

const activeItem = computed(
  () => items.value[activeIndex.value]
)

const isFirst = computed(() => activeIndex.value === 0)

const isLast = computed(
  () => activeIndex.value === items.value.length - 1
)

function isDisabled(item) {
  return props.disabled || Boolean(item.disabled)
}

function isComplete(item) {
  return Boolean(item.completed) || completed.has(item.key)
}

function stateOf(item) {
  if (item.error) return 'error'
  if (item.index === activeIndex.value) return 'active'
  if (isComplete(item)) return 'complete'
  return 'upcoming'
}

const firstIncomplete = computed(() => {
  const found = items.value.findIndex(
    (item) => !isComplete(item)
  )

  return found < 0 ? items.value.length : found
})

function canReach(item) {
  if (isDisabled(item) || pending.value) return false

  if (!props.linear) return true

  return (
    item.index <= activeIndex.value ||
    item.index <= firstIncomplete.value ||
    item.index === activeIndex.value + 1
  )
}

/* ==========================================
   Synchronisation
   ========================================== */

watch(
  () => props.modelValue,
  (value) => {
    if (Object.is(value, internalValue.value)) return

    const from = activeIndex.value

    internalValue.value = value

    markPassed(from, activeIndex.value)
  }
)

watch(
  activeItem,
  (item) => {
    if (item) visited.add(item.key)
  },
  { immediate: true }
)

/* ==========================================
   Navigation
   ========================================== */

function markPassed(from, to) {
  for (let index = from; index < to; index++) {
    const item = items.value[index]

    if (item) completed.add(item.key)
  }
}

async function allowed(from, to) {
  if (!props.beforeChange) return true

  pending.value = true

  try {
    const result = await props.beforeChange({
      from: items.value[from]?.key ?? null,
      to: items.value[to]?.key ?? null,
      direction: to > from ? 'forward' : 'back',
    })

    return result !== false
  } finally {
    pending.value = false
  }
}

async function goToIndex(to) {
  const target = items.value[to]
  const from = activeIndex.value

  if (!target || to === from || !canReach(target)) {
    return false
  }

  if (!(await allowed(from, to))) return false

  markPassed(from, to)

  internalValue.value = target.key

  emit('update:modelValue', target.key)

  emit('step-change', {
    from: items.value[from].key,
    to: target.key,
  })

  return true
}

function goTo(key) {
  const target = items.value.find((item) =>
    Object.is(item.key, key)
  )

  return target ? goToIndex(target.index) : false
}

function nextEnabledIndex(start, direction) {
  let index = start + direction

  while (index >= 0 && index < items.value.length) {
    if (!isDisabled(items.value[index])) return index

    index += direction
  }

  return -1
}

async function back() {
  const index = nextEnabledIndex(activeIndex.value, -1)

  return index < 0 ? false : goToIndex(index)
}

async function next() {
  if (pending.value || props.disabled) return false

  const from = activeIndex.value
  const index = nextEnabledIndex(from, 1)

  if (index >= 0) return goToIndex(index)

  // Last step: finish the workflow
  if (!(await allowed(from, -1))) return false

  completed.add(activeItem.value.key)

  emit('finish')

  return true
}

function reset() {
  completed.clear()
  visited.clear()

  const first = items.value[0]

  if (!first) return

  visited.add(first.key)

  if (!Object.is(internalValue.value, first.key)) {
    internalValue.value = first.key
    emit('update:modelValue', first.key)
  }
}

/* ==========================================
   Keyboard Navigation
   ========================================== */

function focusStep(index) {
  nextTick(() => stepRefs.value[index]?.focus())
}

function handleKeydown(event, item) {
  const vertical = props.orientation === 'vertical'

  let target = -1

  switch (event.key) {
    case vertical ? 'ArrowDown' : 'ArrowRight':
      target = nextEnabledIndex(item.index, 1)
      break

    case vertical ? 'ArrowUp' : 'ArrowLeft':
      target = nextEnabledIndex(item.index, -1)
      break

    case 'Home':
      target = items.value.findIndex(
        (entry) => !isDisabled(entry)
      )
      break

    case 'End':
      target = items.value.findLastIndex(
        (entry) => !isDisabled(entry)
      )
      break

    default:
      return
  }

  event.preventDefault()

  if (target >= 0) focusStep(target)
}

/* ==========================================
   Icons
   ========================================== */

function iconName(icon) {
  return String(icon).trim().replace(/^(mi\s+)?mi-/, '')
}

/* ==========================================
   Ids
   ========================================== */

function tabId(item) {
  return `${generatedId}-tab-${item.index}`
}

function panelId(item) {
  return `${generatedId}-panel-${item.index}`
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-stepper',
  `mizu-stepper--${props.orientation}`,
  `mizu-stepper--${props.size}`,
  `mizu-stepper--${props.color}`,
  {
    'mizu-stepper--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-stepper-color': `var(--mizu-${props.color})`,
}))

const buttonColor = computed(() =>
  props.color === 'white' ? 'glass' : props.color
)

const slotContext = computed(() => ({
  item: activeItem.value,
  index: activeIndex.value,
  isFirst: isFirst.value,
  isLast: isLast.value,
  pending: pending.value,
  back,
  next,
  goTo,
}))

/* ==========================================
   Public API
   ========================================== */

defineExpose({
  next,
  back,
  goTo,
  reset,
})
</script>

<template>
  <div
    :class="classes"
    :style="styles"
  >
    <div
      class="mizu-stepper__list"
      role="tablist"
      :aria-label="ariaLabel"
      :aria-orientation="orientation"
    >
      <template
        v-for="item in items"
        :key="item.key"
      >
        <div
          class="mizu-stepper__step"
          :class="[
            `mizu-stepper__step--${stateOf(item)}`,
            {
              'mizu-stepper__step--disabled':
                isDisabled(item),
              'mizu-stepper__step--locked':
                !canReach(item) &&
                !isDisabled(item) &&
                item.index !== activeIndex,
            },
          ]"
        >
          <button
            :id="tabId(item)"
            :ref="(element) => {
              stepRefs[item.index] = element
            }"
            type="button"
            role="tab"
            class="mizu-stepper__link"
            :aria-selected="item.index === activeIndex"
            :aria-controls="panelId(item)"
            :aria-disabled="
              !canReach(item) &&
              item.index !== activeIndex
                ? 'true'
                : undefined
            "
            :tabindex="
              item.index === activeIndex ? 0 : -1
            "
            @click="goToIndex(item.index)"
            @keydown="handleKeydown($event, item)"
          >
            <span
              class="mizu-stepper__marker"
              aria-hidden="true"
            >
              <template v-if="stateOf(item) === 'error'">
                !
              </template>

              <Icon
                v-else-if="stateOf(item) === 'complete'"
                name="check"
              />

              <Icon
                v-else-if="item.icon"
                :name="iconName(item.icon)"
              />

              <template v-else>
                {{ item.index + 1 }}
              </template>
            </span>

            <span class="mizu-stepper__text">
              <span class="mizu-stepper__label">
                {{ item.label }}
              </span>

              <span
                v-if="item.description || item.optional"
                class="mizu-stepper__description"
              >
                {{
                  item.description ||
                  optionalLabel
                }}
              </span>
            </span>
          </button>

          <!-- Vertical layout keeps content under its step -->
          <div
            v-if="orientation === 'vertical'"
            class="mizu-stepper__rail"
          >
            <div
              v-if="visited.has(item.key)"
              v-show="item.index === activeIndex"
              :id="panelId(item)"
              role="tabpanel"
              class="mizu-stepper__panel"
              :aria-labelledby="tabId(item)"
            >
              <slot
                :name="`step-${item.key}`"
                v-bind="slotContext"
              />

              <div
                v-if="controls && item.index === activeIndex"
                class="mizu-stepper__controls"
              >
                <slot
                  name="controls"
                  v-bind="slotContext"
                >
                  <Button
                    v-if="!isFirst"
                    :label="backLabel"
                    :color="buttonColor"
                    :disabled="pending || disabled"
                    @click="back"
                  />

                  <Button
                    :label="isLast ? finishLabel : nextLabel"
                    :color="buttonColor"
                    variant="solid"
                    :loading="pending"
                    :disabled="disabled"
                    @click="next"
                  />
                </slot>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <template v-if="orientation === 'horizontal'">
      <div
        v-for="item in items"
        v-show="item.index === activeIndex"
        :id="panelId(item)"
        :key="item.key"
        role="tabpanel"
        class="mizu-stepper__panel"
        :aria-labelledby="tabId(item)"
      >
        <template v-if="visited.has(item.key)">
          <slot
            :name="`step-${item.key}`"
            v-bind="slotContext"
          />
        </template>
      </div>

      <div
        v-if="controls"
        class="mizu-stepper__controls"
      >
        <slot
          name="controls"
          v-bind="slotContext"
        >
          <Button
            v-if="!isFirst"
            :label="backLabel"
            :color="buttonColor"
            :disabled="pending || disabled"
            @click="back"
          />

          <Button
            :label="isLast ? finishLabel : nextLabel"
            :color="buttonColor"
            variant="solid"
            :loading="pending"
            :disabled="disabled"
            @click="next"
          />
        </slot>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Stepper
   ========================================== */

.mizu-stepper {
  --mizu-stepper-color: var(--mizu-mizu);
  --mizu-stepper-fill: var(--mizu-stepper-color);
  --mizu-stepper-line: var(--mizu-stepper-color);

  --mizu-stepper-marker: 2rem;
  --mizu-stepper-font-size: var(--mizu-font-size-md);

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

.mizu-stepper--mizu {
  --mizu-stepper-fill: var(--mizu-gradient);

  /* Reverse of the marker gradient, so each marker edge meets the same colour on the line */
  --mizu-stepper-line: linear-gradient(
    to right,
    var(--mizu-brand-cyan),
    var(--mizu-brand-blue) 32%,
    var(--mizu-brand-violet) 62%,
    var(--mizu-brand-magenta)
  );
}

.mizu-stepper--mizu.mizu-stepper--vertical {
  --mizu-stepper-line: linear-gradient(
    to bottom,
    var(--mizu-brand-cyan),
    var(--mizu-brand-blue) 32%,
    var(--mizu-brand-violet) 62%,
    var(--mizu-brand-magenta)
  );
}

.mizu-stepper--sm {
  --mizu-stepper-marker: 1.5rem;
  --mizu-stepper-font-size: var(--mizu-font-size-sm);
}

.mizu-stepper--lg {
  --mizu-stepper-marker: 2.5rem;
  --mizu-stepper-font-size: var(--mizu-font-size-lg);
}

.mizu-stepper--disabled {
  opacity: 0.6;
}

/* ==========================================
   Step List
   ========================================== */

.mizu-stepper__list {
  display: flex;
}

.mizu-stepper--vertical .mizu-stepper__list {
  flex-direction: column;
}

.mizu-stepper__step {
  position: relative;

  display: flex;
  flex: 1 1 0;
  justify-content: center;

  min-width: 0;
}

/* Horizontal connector to the previous step */
.mizu-stepper--horizontal
.mizu-stepper__step + .mizu-stepper__step::before {
  content: '';

  position: absolute;
  top: calc(var(--mizu-stepper-marker) / 2 - 1px);
  left: -50%;

  width: 100%;
  height: 2px;

  border-radius: 9999px;

  background: var(--mizu-border);

  transition: background 0.3s ease;
}

.mizu-stepper--horizontal
.mizu-stepper__step--complete + .mizu-stepper__step::before {
  background: var(--mizu-stepper-line);
}

/* ==========================================
   Step Link
   ========================================== */

.mizu-stepper__link {
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  max-width: 100%;
  padding: 0 0.5rem;

  border: none;
  border-radius: 0.5rem;

  background: transparent;
  color: inherit;

  font: inherit;
  font-size: var(--mizu-stepper-font-size);
  text-align: center;

  cursor: pointer;
}

.mizu-stepper__link:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

.mizu-stepper__step--locked .mizu-stepper__link,
.mizu-stepper__step--disabled .mizu-stepper__link {
  cursor: not-allowed;
}

.mizu-stepper__step--disabled {
  opacity: 0.45;
}

/* ==========================================
   Marker
   ========================================== */

.mizu-stepper__marker {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;

  width: var(--mizu-stepper-marker);
  height: var(--mizu-stepper-marker);

  border: 2px solid var(--mizu-border);
  border-radius: 50%;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text-muted);

  -webkit-backdrop-filter: blur(var(--mizu-glass-blur));
  backdrop-filter: blur(var(--mizu-glass-blur));

  font-size: 0.875em;
  font-weight: 600;
  line-height: 1;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.mizu-stepper__step--active .mizu-stepper__marker {
  border-color: var(--mizu-stepper-color);
  color: var(--mizu-stepper-color);

  box-shadow: 0 0 0 3px color-mix(
    in srgb,
    var(--mizu-stepper-color) 18%,
    transparent
  );
}

.mizu-stepper__step--complete .mizu-stepper__marker {
  border-color: transparent;
  background: var(--mizu-stepper-fill);
  background-origin: border-box;
  color: var(--mizu-white);
}

.mizu-stepper--white .mizu-stepper__step--complete .mizu-stepper__marker {
  color: var(--mizu-black);
}

.mizu-stepper__step--error .mizu-stepper__marker {
  border-color: var(--mizu-red);
  background: color-mix(
    in srgb,
    var(--mizu-red) 14%,
    var(--mizu-glass-bg)
  );
  color: var(--mizu-red);
}

@media (hover: hover) {
  .mizu-stepper__step:not(.mizu-stepper__step--locked):not(.mizu-stepper__step--disabled)
  .mizu-stepper__link:hover .mizu-stepper__marker {
    border-color: var(--mizu-stepper-color);
  }
}

/* ==========================================
   Text
   ========================================== */

.mizu-stepper__text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.125rem;

  min-width: 0;
}

.mizu-stepper__label {
  color: var(--mizu-text-muted);
  font-weight: 500;
  line-height: 1.3;

  overflow-wrap: anywhere;
}

.mizu-stepper__step--active .mizu-stepper__label {
  color: var(--mizu-stepper-color);
  font-weight: 600;
}

.mizu-stepper__step--complete .mizu-stepper__label {
  color: var(--mizu-text);
}

.mizu-stepper__step--error .mizu-stepper__label {
  color: var(--mizu-red);
}

.mizu-stepper__description {
  color: var(--mizu-text-muted);
  font-size: 0.8125em;
  line-height: 1.3;
}

/* ==========================================
   Panel and Controls
   ========================================== */

.mizu-stepper__panel {
  min-width: 0;
}

.mizu-stepper--horizontal .mizu-stepper__panel {
  padding: 1.5rem 0.25rem 0;
}

.mizu-stepper__controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.75rem;

  padding-top: 1.5rem;
}

/* ==========================================
   Vertical
   ========================================== */

.mizu-stepper--vertical .mizu-stepper__step {
  flex: 0 0 auto;
  flex-direction: column;
  justify-content: flex-start;
}

.mizu-stepper--vertical .mizu-stepper__link {
  flex-direction: row;
  gap: 0.875rem;

  padding: 0.25rem 0.5rem 0.25rem 0;

  text-align: left;
}

.mizu-stepper--vertical .mizu-stepper__text {
  align-items: flex-start;
}

/* The rail draws the connecting line beside the content */
.mizu-stepper--vertical .mizu-stepper__rail {
  position: relative;

  min-height: 1.25rem;
  margin-left: calc(var(--mizu-stepper-marker) / 2 - 1px);
  padding-left: calc(var(--mizu-stepper-marker) / 2 + 0.875rem);
}

.mizu-stepper--vertical .mizu-stepper__rail::before {
  content: '';

  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;

  width: 2px;

  border-radius: 9999px;

  background: var(--mizu-border);

  transition: background 0.3s ease;
}

.mizu-stepper--vertical
.mizu-stepper__step--complete .mizu-stepper__rail::before {
  background: var(--mizu-stepper-line);
}

.mizu-stepper--vertical
.mizu-stepper__step:last-child .mizu-stepper__rail::before {
  display: none;
}

.mizu-stepper--vertical .mizu-stepper__panel {
  padding: 0.5rem 0 1rem;
}

.mizu-stepper--vertical .mizu-stepper__controls {
  justify-content: flex-start;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-stepper__marker,
  .mizu-stepper__step::before,
  .mizu-stepper__rail::before {
    transition: none;
  }
}
</style>
