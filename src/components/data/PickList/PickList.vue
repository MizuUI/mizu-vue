<script setup>
import {
  computed,
  nextTick,
  ref,
  watch,
} from 'vue'

import ListBox from '../ListBox/ListBox.vue'
import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - PickList

   Two colour-aware ListBoxes with transfer
   controls and optional reordering.

   Moved items arrive unselected.
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  source: {
    type: Array,
    default: () => [],
  },

  target: {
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

  sourceHeader: {
    type: String,
    default: 'Available',
  },

  targetHeader: {
    type: String,
    default: 'Selected',
  },

  sourcePlaceholder: {
    type: String,
    default: 'No items available',
  },

  targetPlaceholder: {
    type: String,
    default: 'No items selected',
  },

  filter: {
    type: Boolean,
    default: false,
  },

  sourceFilterPlaceholder: {
    type: String,
    default: 'Search available...',
  },

  targetFilterPlaceholder: {
    type: String,
    default: 'Search selected...',
  },

  reorder: {
    type: String,
    default: 'target',
    validator: (value) =>
      ['none', 'target', 'both'].includes(value),
  },

  showCounts: {
    type: Boolean,
    default: true,
  },

  disabled: {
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

  height: {
    type: String,
    default: '18rem',
  },

  ariaLabel: {
    type: String,
    default: 'Pick list',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:source',
  'update:target',
  'move-to-target',
  'move-to-source',
  'reorder',
  'change',
])

/* ==========================================
   State
   ========================================== */

const sourceSelection = ref([])
const targetSelection = ref([])

const sourceFilter = ref('')
const targetFilter = ref('')

const liveMessage = ref('')

/* ==========================================
   Item Helpers
   ========================================== */

function isObject(item) {
  return item !== null && typeof item === 'object'
}

function getValue(item) {
  if (!isObject(item)) {
    return item
  }

  return props.optionValue
    ? item[props.optionValue]
    : item
}

function getLabel(item) {
  if (!isObject(item)) {
    return String(item)
  }

  return String(item[props.optionLabel] ?? '')
}

function isDisabled(item) {
  return isObject(item)
    ? Boolean(item[props.optionDisabled])
    : false
}

function includesValue(values, value) {
  return values.some((entry) =>
    Object.is(entry, value)
  )
}

function isHighlighted(item, selection) {
  return includesValue(
    selection,
    getValue(item)
  )
}

function sameOrder(a, b) {
  return (
    a.length === b.length &&
    a.every((item, index) =>
      Object.is(item, b[index])
    )
  )
}

function sameValues(a, b) {
  return (
    a.length === b.length &&
    a.every((value) => includesValue(b, value))
  )
}

function plural(count, word) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/* ==========================================
   Filtering
   ========================================== */

function normalizeSearch(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim()
}

function filterItems(items, query) {
  if (!props.filter) {
    return items
  }

  const search = normalizeSearch(query)

  if (!search) {
    return items
  }

  return items.filter((item) =>
    normalizeSearch(getLabel(item)).includes(search)
  )
}

const visibleSource = computed(() =>
  filterItems(props.source, sourceFilter.value)
)

const visibleTarget = computed(() =>
  filterItems(props.target, targetFilter.value)
)

/* ==========================================
   Filter State
   ========================================== */

const sourceFiltering = computed(() =>
  props.filter &&
  sourceFilter.value.trim().length > 0
)

const targetFiltering = computed(() =>
  props.filter &&
  targetFilter.value.trim().length > 0
)

function isFiltering(side) {
  return side === 'source'
    ? sourceFiltering.value
    : targetFiltering.value
}

/* ==========================================
   Eligible Items
   ========================================== */

function eligibleItems(items) {
  return items.filter((item) => !isDisabled(item))
}

const eligibleSource = computed(() =>
  eligibleItems(visibleSource.value)
)

const eligibleTarget = computed(() =>
  eligibleItems(visibleTarget.value)
)

/* ==========================================
   Visible Selection
   ========================================== */

function selectedVisibleItems(items, selection) {
  return items.filter((item) =>
    !isDisabled(item) &&
    isHighlighted(item, selection)
  )
}

const selectedVisibleSource = computed(() =>
  selectedVisibleItems(
    visibleSource.value,
    sourceSelection.value
  )
)

const selectedVisibleTarget = computed(() =>
  selectedVisibleItems(
    visibleTarget.value,
    targetSelection.value
  )
)

/* ==========================================
   Announcements
   ========================================== */

async function announce(message) {
  liveMessage.value = ''

  await nextTick()

  liveMessage.value = message
}

/* ==========================================
   Focus Recovery
   ========================================== */

function recoverFocus(event) {
  const button = event?.currentTarget
  const group = button?.parentElement

  if (!button || !group) return

  nextTick(() => {
    if (!button.disabled) return

    group
      .querySelector('button:not(:disabled)')
      ?.focus()
  })
}

/* ==========================================
   Transfer Helpers
   ========================================== */

function splitList(list, movedItems) {
  const movedSet = new Set(movedItems)

  return {
    moved: list.filter((item) =>
      movedSet.has(item)
    ),

    remaining: list.filter((item) =>
      !movedSet.has(item)
    ),
  }
}

/* ==========================================
   Apply Transfer
   ========================================== */

function applyTransfer(direction, movedItems) {
  if (props.disabled || !movedItems.length) {
    return
  }

  const toTarget = direction === 'target'

  const origin = toTarget
    ? props.source
    : props.target

  const destination = toTarget
    ? props.target
    : props.source

  const { moved, remaining } = splitList(
    origin,
    movedItems
  )

  if (!moved.length) {
    return
  }

  const nextDestination = [
    ...destination,
    ...moved,
  ]

  const nextSource = toTarget
    ? remaining
    : nextDestination

  const nextTarget = toTarget
    ? nextDestination
    : remaining

  /* ========================================
     Clear Selection

     Moved items arrive unselected.
     ======================================== */

  sourceSelection.value = []
  targetSelection.value = []

  /* ========================================
     Update Models
     ======================================== */

  emit('update:source', nextSource)
  emit('update:target', nextTarget)

  emit(
    toTarget ? 'move-to-target' : 'move-to-source',
    { items: moved }
  )

  emit('change', {
    source: nextSource,
    target: nextTarget,
  })

  announce(
    `${plural(moved.length, 'item')} moved to ${
      toTarget
        ? props.targetHeader
        : props.sourceHeader
    }`
  )
}

/* ==========================================
   Move Selected
   ========================================== */

function moveToTarget() {
  applyTransfer('target', selectedVisibleSource.value)
}

function moveToSource() {
  applyTransfer('source', selectedVisibleTarget.value)
}

/* ==========================================
   Move All
   ========================================== */

function moveAllToTarget() {
  applyTransfer('target', eligibleSource.value)
}

function moveAllToSource() {
  applyTransfer('source', eligibleTarget.value)
}

/* ==========================================
   Reorder Helpers
   ========================================== */

function listFor(side) {
  return side === 'source'
    ? props.source
    : props.target
}

function selectionFor(side) {
  return side === 'source'
    ? sourceSelection.value
    : targetSelection.value
}

function canReorderSide(side) {
  if (props.disabled) return false
  if (props.reorder === 'none') return false

  if (side === 'source' && props.reorder !== 'both') {
    return false
  }

  return !isFiltering(side)
}

/* ==========================================
   Can Move
   ========================================== */

function canMove(side, direction) {
  if (!canReorderSide(side)) {
    return false
  }

  const list = listFor(side)
  const selection = selectionFor(side)

  if (!selection.length) {
    return false
  }

  const selected = (item) =>
    isHighlighted(item, selection) &&
    !isDisabled(item)

  if (direction === 'up' || direction === 'top') {
    return list.some((item, index) =>
      selected(item) &&
      index > 0 &&
      !selected(list[index - 1])
    )
  }

  return list.some((item, index) =>
    selected(item) &&
    index < list.length - 1 &&
    !selected(list[index + 1])
  )
}

/* ==========================================
   Reorder
   ========================================== */

function reorderList(side, direction) {
  if (!canMove(side, direction)) {
    return
  }

  const list = listFor(side)
  const selection = selectionFor(side)

  const selected = (item) =>
    isHighlighted(item, selection) &&
    !isDisabled(item)

  let next = [...list]

  /* Move Up */

  if (direction === 'up') {
    for (let index = 1; index < next.length; index++) {
      if (
        selected(next[index]) &&
        !selected(next[index - 1])
      ) {
        ;[next[index - 1], next[index]] = [
          next[index],
          next[index - 1],
        ]
      }
    }
  }

  /* Move Down */

  if (direction === 'down') {
    for (let index = next.length - 2; index >= 0; index--) {
      if (
        selected(next[index]) &&
        !selected(next[index + 1])
      ) {
        ;[next[index], next[index + 1]] = [
          next[index + 1],
          next[index],
        ]
      }
    }
  }

  /* Move Top / Bottom */

  if (direction === 'top' || direction === 'bottom') {
    const highlighted = next.filter(selected)
    const others = next.filter((item) => !selected(item))

    next = direction === 'top'
      ? [...highlighted, ...others]
      : [...others, ...highlighted]
  }

  if (sameOrder(list, next)) {
    return
  }

  emit(
    side === 'source' ? 'update:source' : 'update:target',
    next
  )

  emit('reorder', {
    side,
    direction,
    items: next,
  })

  emit('change', {
    source: side === 'source' ? next : props.source,
    target: side === 'target' ? next : props.target,
  })

  announce(
    `${
      side === 'source'
        ? props.sourceHeader
        : props.targetHeader
    } items reordered`
  )
}

/* ==========================================
   Button Handlers
   ========================================== */

function handleTransfer(button, event) {
  button.action()
  recoverFocus(event)
}

function handleReorder(side, direction, event) {
  reorderList(side, direction)
  recoverFocus(event)
}

/* ==========================================
   Transfer Buttons
   ========================================== */

const transferButtons = computed(() => [
  {
    key: 'to-target',
    icon: 'angle-right',
    label: `Move selected to ${props.targetHeader}`,
    action: moveToTarget,
    disabled:
      props.disabled ||
      selectedVisibleSource.value.length === 0,
  },

  {
    key: 'all-to-target',
    icon: 'angle-double-right',
    label: sourceFiltering.value
      ? `Move all filtered items to ${props.targetHeader}`
      : `Move all to ${props.targetHeader}`,
    action: moveAllToTarget,
    disabled:
      props.disabled ||
      eligibleSource.value.length === 0,
  },

  {
    key: 'to-source',
    icon: 'angle-left',
    label: `Move selected to ${props.sourceHeader}`,
    action: moveToSource,
    disabled:
      props.disabled ||
      selectedVisibleTarget.value.length === 0,
  },

  {
    key: 'all-to-source',
    icon: 'angle-double-left',
    label: targetFiltering.value
      ? `Move all filtered items to ${props.sourceHeader}`
      : `Move all to ${props.sourceHeader}`,
    action: moveAllToSource,
    disabled:
      props.disabled ||
      eligibleTarget.value.length === 0,
  },
])

/* ==========================================
   Reorder Buttons
   ========================================== */

function reorderButtons(side) {
  const header = side === 'source'
    ? props.sourceHeader
    : props.targetHeader

  const paused = isFiltering(side)
    ? ' (clear the filter to reorder)'
    : ''

  return [
    {
      key: 'top',
      icon: 'angle-double-up',
      label: `Move selected to top of ${header}${paused}`,
      disabled: !canMove(side, 'top'),
    },

    {
      key: 'up',
      icon: 'angle-up',
      label: `Move selected up in ${header}${paused}`,
      disabled: !canMove(side, 'up'),
    },

    {
      key: 'down',
      icon: 'angle-down',
      label: `Move selected down in ${header}${paused}`,
      disabled: !canMove(side, 'down'),
    },

    {
      key: 'bottom',
      icon: 'angle-double-down',
      label: `Move selected to bottom of ${header}${paused}`,
      disabled: !canMove(side, 'bottom'),
    },
  ]
}

const showSourceReorder = computed(() =>
  props.reorder === 'both'
)

const showTargetReorder = computed(() =>
  props.reorder === 'target' ||
  props.reorder === 'both'
)

/* ==========================================
   Counts
   ========================================== */

function countText(list, selection) {
  return selection.length
    ? `${selection.length} of ${list.length} selected`
    : plural(list.length, 'item')
}

/* ==========================================
   Keep Selection Valid
   ========================================== */

function prune(selection, items) {
  const values = items.map(getValue)

  return selection.filter((value) =>
    includesValue(values, value)
  )
}

watch(visibleSource, (items) => {
  const next = prune(sourceSelection.value, items)

  if (!sameValues(next, sourceSelection.value)) {
    sourceSelection.value = next
  }
})

watch(visibleTarget, (items) => {
  const next = prune(targetSelection.value, items)

  if (!sameValues(next, targetSelection.value)) {
    targetSelection.value = next
  }
})

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-picklist',

  `mizu-picklist--${props.variant}`,
  `mizu-picklist--${props.color}`,
  `mizu-picklist--${props.size}`,

  {
    'mizu-picklist--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-picklist-color':
    `var(--mizu-${props.color})`,

  '--mizu-picklist-height':
    props.height,
}))
</script>

<template>
  <div
    :class="classes"
    :style="styles"
    role="group"
    :aria-label="ariaLabel"
  >
    <div class="mizu-picklist__layout">

      <!-- ======================================
           Source Reorder
           ====================================== -->

      <div
        v-if="showSourceReorder"
        class="mizu-picklist__controls mizu-picklist__controls--reorder"
        role="group"
        :aria-label="`Reorder ${sourceHeader}`"
      >
        <button
          v-for="button in reorderButtons('source')"
          :key="button.key"
          type="button"
          class="mizu-picklist__button"
          :disabled="button.disabled"
          :aria-label="button.label"
          :title="button.label"
          @click="handleReorder('source', button.key, $event)"
        >
          <Icon
            :name="button.icon"
            class="mizu-picklist__icon"
            aria-hidden="true"
          />
        </button>
      </div>

      <!-- ======================================
           Source
           ====================================== -->

      <div class="mizu-picklist__panel">
        <div class="mizu-picklist__header">
          <span class="mizu-picklist__title">
            {{ sourceHeader }}
          </span>

          <span
            v-if="showCounts"
            class="mizu-picklist__count"
          >
            {{ countText(source, sourceSelection) }}
          </span>
        </div>

        <div
          v-if="filter"
          class="mizu-picklist__filter"
        >
          <input
            v-model="sourceFilter"
            type="search"
            class="mizu-picklist__filter-input"
            :placeholder="sourceFilterPlaceholder"
            :disabled="disabled"
            :aria-label="`Filter ${sourceHeader}`"
            autocomplete="off"
          />
        </div>

        <ListBox
          v-model="sourceSelection"
          class="mizu-picklist__listbox"
          :options="visibleSource"
          :option-label="optionLabel"
          :option-value="optionValue"
          :option-disabled="optionDisabled"
          :placeholder="sourcePlaceholder"
          :disabled="disabled"
          :variant="variant"
          :color="color"
          :size="size"
          :max-height="height"
          :aria-label="sourceHeader"
          multiple
        />
      </div>

      <!-- ======================================
           Transfer
           ====================================== -->

      <div
        class="mizu-picklist__controls mizu-picklist__controls--transfer"
        role="group"
        aria-label="Move items"
      >
        <button
          v-for="button in transferButtons"
          :key="button.key"
          type="button"
          class="mizu-picklist__button"
          :disabled="button.disabled"
          :aria-label="button.label"
          :title="button.label"
          @click="handleTransfer(button, $event)"
        >
          <Icon
            :name="button.icon"
            class="mizu-picklist__icon"
            aria-hidden="true"
          />
        </button>
      </div>

      <!-- ======================================
           Target
           ====================================== -->

      <div class="mizu-picklist__panel">
        <div class="mizu-picklist__header">
          <span class="mizu-picklist__title">
            {{ targetHeader }}
          </span>

          <span
            v-if="showCounts"
            class="mizu-picklist__count"
          >
            {{ countText(target, targetSelection) }}
          </span>
        </div>

        <div
          v-if="filter"
          class="mizu-picklist__filter"
        >
          <input
            v-model="targetFilter"
            type="search"
            class="mizu-picklist__filter-input"
            :placeholder="targetFilterPlaceholder"
            :disabled="disabled"
            :aria-label="`Filter ${targetHeader}`"
            autocomplete="off"
          />
        </div>

        <ListBox
          v-model="targetSelection"
          class="mizu-picklist__listbox"
          :options="visibleTarget"
          :option-label="optionLabel"
          :option-value="optionValue"
          :option-disabled="optionDisabled"
          :placeholder="targetPlaceholder"
          :disabled="disabled"
          :variant="variant"
          :color="color"
          :size="size"
          :max-height="height"
          :aria-label="targetHeader"
          multiple
        />
      </div>

      <!-- ======================================
           Target Reorder
           ====================================== -->

      <div
        v-if="showTargetReorder"
        class="mizu-picklist__controls mizu-picklist__controls--reorder"
        role="group"
        :aria-label="`Reorder ${targetHeader}`"
      >
        <button
          v-for="button in reorderButtons('target')"
          :key="button.key"
          type="button"
          class="mizu-picklist__button"
          :disabled="button.disabled"
          :aria-label="button.label"
          :title="button.label"
          @click="handleReorder('target', button.key, $event)"
        >
          <Icon
            :name="button.icon"
            class="mizu-picklist__icon"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <!-- ======================================
         Screen Reader Announcements
         ====================================== -->

    <span
      class="mizu-picklist__sr-only"
      role="status"
      aria-live="polite"
    >
      {{ liveMessage }}
    </span>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - PickList
   ========================================== */

.mizu-picklist {
  --mizu-picklist-color: var(--mizu-mizu);
  --mizu-picklist-height: 18rem;

  --mizu-picklist-button-size: 2.5rem;
  --mizu-picklist-icon-size: 1.25rem;

  /* ========================================
     Colour-Aware Controls
     ======================================== */

  --mizu-picklist-button-bg: color-mix(
    in srgb,
    var(--mizu-picklist-color) 16%,
    var(--mizu-glass-bg)
  );

  --mizu-picklist-button-border: color-mix(
    in srgb,
    var(--mizu-picklist-color) 35%,
    var(--mizu-glass-border)
  );

  --mizu-picklist-button-hover: color-mix(
    in srgb,
    var(--mizu-picklist-color) 28%,
    var(--mizu-glass-bg-hover)
  );

  container-type: inline-size;

  position: relative;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-picklist--sm {
  --mizu-picklist-button-size: 2rem;
  --mizu-picklist-icon-size: 1.125rem;
}

.mizu-picklist--md {
  --mizu-picklist-button-size: 2.5rem;
  --mizu-picklist-icon-size: 1.25rem;
}

.mizu-picklist--lg {
  --mizu-picklist-button-size: 2.875rem;
  --mizu-picklist-icon-size: 1.5rem;
}

/* ==========================================
   Layout
   ========================================== */

.mizu-picklist__layout {
  display: flex;
  align-items: center;
  gap: 1rem;

  width: 100%;
  min-width: 0;
}

/* ==========================================
   Panels
   ========================================== */

.mizu-picklist__panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  flex: 1 1 0;
  min-width: 0;
}

.mizu-picklist__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;

  padding: 0 0.25rem;
}

.mizu-picklist__title {
  font-size: var(--mizu-font-size-sm);
  font-weight: 600;
  color: var(--mizu-text);
}

.mizu-picklist__count {
  font-size: var(--mizu-font-size-sm);
  color: var(--mizu-text-muted);

  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* ==========================================
   Filters
   ========================================== */

.mizu-picklist__filter {
  width: 100%;
  min-width: 0;
}

.mizu-picklist__filter-input {
  display: block;

  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  padding: 0.625rem 0.75rem;

  border: 1px solid color-mix(
    in srgb,
    var(--mizu-picklist-color) 65%,
    transparent
  );

  border-radius: 0.625rem;

  background: color-mix(
    in srgb,
    var(--mizu-picklist-color) 6%,
    transparent
  );

  color: var(--mizu-text);
  caret-color: var(--mizu-picklist-color);

  font-family: inherit;
  font-size: var(--mizu-font-size-md);
  line-height: 1.5;

  appearance: none;
  outline: none;

  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.mizu-picklist__filter-input::placeholder {
  color: var(--mizu-placeholder);
  opacity: 1;
}

.mizu-picklist__filter-input:hover:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-picklist-color) 10%,
    transparent
  );

  border-color: var(--mizu-picklist-color);
}

.mizu-picklist__filter-input:focus {
  border-color: var(--mizu-picklist-color);

  box-shadow: 0 0 0 2px color-mix(
    in srgb,
    var(--mizu-picklist-color) 20%,
    transparent
  );
}

.mizu-picklist__filter-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==========================================
   ListBox

   Fixed height keeps both lists aligned.
   ========================================== */

.mizu-picklist__listbox {
  min-width: 0;
}

.mizu-picklist__listbox :deep(.mizu-listbox__list) {
  height: var(--mizu-picklist-height);
  max-height: none;
  box-sizing: border-box;
}

/* ==========================================
   Controls
   ========================================== */

.mizu-picklist__controls {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  flex-shrink: 0;

  margin-top: 1.75rem;
}

/* ==========================================
   Buttons
   ========================================== */

.mizu-picklist__button {
  display: grid;
  place-items: center;

  width: var(--mizu-picklist-button-size);
  height: var(--mizu-picklist-button-size);

  padding: 0;

  border: 1px solid var(--mizu-picklist-button-border);
  border-radius: 0.625rem;

  background: var(--mizu-picklist-button-bg);
  color: var(--mizu-text);

  font-size: var(--mizu-picklist-icon-size);
  line-height: 1;

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

/* ==========================================
   Icons
   ========================================== */

.mizu-picklist__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  font-size: var(--mizu-picklist-icon-size);
  line-height: 1;
}

.mizu-picklist__button :deep(.mizu-icon) {
  font-size: var(--mizu-picklist-icon-size);
  line-height: 1;
}

.mizu-picklist__button :deep(svg) {
  width: 1em;
  height: 1em;
}

/* ==========================================
   Glass Buttons
   ========================================== */

.mizu-picklist--glass .mizu-picklist__button {
  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));
}

/* ==========================================
   Solid Buttons
   ========================================== */

.mizu-picklist--solid .mizu-picklist__button {
  border-color: color-mix(
    in srgb,
    var(--mizu-picklist-color) 40%,
    var(--mizu-border)
  );

  background: var(--mizu-surface);
}

/* ==========================================
   Button Hover
   ========================================== */

@media (hover: hover) {
  .mizu-picklist__button:hover:not(:disabled) {
    background: var(--mizu-picklist-button-hover);

    border-color: color-mix(
      in srgb,
      var(--mizu-picklist-color) 65%,
      transparent
    );

    color: var(--mizu-picklist-color);
  }
}

/* ==========================================
   Mizu Brand Button Accent
   ========================================== */

.mizu-picklist--mizu
.mizu-picklist__button:hover:not(:disabled) {
  border-color: var(--mizu-mizu);
  color: var(--mizu-mizu);
}

/* ==========================================
   Button Focus
   ========================================== */

.mizu-picklist__button:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Button Disabled
   ========================================== */

.mizu-picklist__button:disabled {
  opacity: 0.35;
  color: var(--mizu-text-muted);
  cursor: not-allowed;
}

/* ==========================================
   Screen Reader Only
   ========================================== */

.mizu-picklist__sr-only {
  position: absolute;

  width: 1px;
  height: 1px;

  margin: -1px;
  padding: 0;

  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;

  border: 0;
}

/* ==========================================
   Narrow Containers
   ========================================== */

@container (max-width: 40rem) {
  .mizu-picklist__layout {
    flex-direction: column;
    align-items: stretch;
  }

  .mizu-picklist__panel {
    flex: none;
  }

  .mizu-picklist__controls {
    flex-direction: row;
    justify-content: center;
    margin-top: 0;
  }

  /* Rotate transfer icons only */
  .mizu-picklist__controls--transfer
  .mizu-picklist__icon {
    transform: rotate(90deg);
  }

  .mizu-picklist__listbox :deep(.mizu-listbox__list) {
    height: min(
      var(--mizu-picklist-height),
      12rem
    );
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-picklist__button,
  .mizu-picklist__filter-input {
    transition: none;
  }
}
</style>