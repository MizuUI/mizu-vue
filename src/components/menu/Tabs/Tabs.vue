<script setup>
import {
  computed,
  nextTick,
  ref,
  useId,
  watch,
} from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Tabs

   Tabs that switch between content panels.

   Panel content is supplied through
   `tab-{key}` slots. Visited panels stay
   mounted and are hidden with v-show, so
   their state is preserved. Set `lazy` to
   mount a panel only on its first visit.

   Use TabMenu for navigation-only tabs.
   ========================================== */

defineOptions({
  name: 'Tabs',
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

  lazy: {
    type: Boolean,
    default: false,
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  ariaLabel: {
    type: String,
    default: 'Tabs',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'tab-change',
])

/* ==========================================
   State
   ========================================== */

const generatedId = useId()

const tabRefs = ref([])

const internalValue = ref(props.modelValue)

watch(
  () => props.modelValue,
  (value) => {
    internalValue.value = value
  }
)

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

function isDisabled(item) {
  return props.disabled || Boolean(item.disabled)
}

// Falls back to the first enabled tab when no value matches
const activeKey = computed(() => {
  const match = items.value.find(
    (item) =>
      Object.is(item.key, internalValue.value) &&
      !isDisabled(item)
  )

  return (
    match ??
    items.value.find((item) => !isDisabled(item))
  )?.key ?? null
})

function isActive(item) {
  return Object.is(item.key, activeKey.value)
}

function tabId(item) {
  return `${generatedId}-tab-${item.index}`
}

function panelId(item) {
  return `${generatedId}-panel-${item.index}`
}

/* ==========================================
   Visited Panels
   ========================================== */

const visited = ref(new Set())

watch(
  activeKey,
  (key) => {
    if (key !== null) visited.value.add(key)
  },
  { immediate: true }
)

function isMounted(item) {
  return (
    !props.lazy ||
    isActive(item) ||
    visited.value.has(item.key)
  )
}

/* ==========================================
   Selection
   ========================================== */

function selectItem(item, event) {
  if (isDisabled(item)) return

  const previous = activeKey.value

  internalValue.value = item.key

  if (!Object.is(previous, item.key)) {
    emit('update:modelValue', item.key)

    emit('tab-change', {
      item,
      key: item.key,
      previousKey: previous,
      originalEvent: event,
    })
  }

  if (typeof item.command === 'function') {
    item.command({
      item,
      originalEvent: event,
    })
  }
}

/* ==========================================
   Keyboard Navigation
   ========================================== */

function focusItem(index) {
  nextTick(() => {
    tabRefs.value[index]?.focus()
  })
}

function nextEnabledIndex(start, direction) {
  const count = items.value.length

  let index = start

  for (let attempt = 0; attempt < count; attempt++) {
    index = (index + direction + count) % count

    if (!isDisabled(items.value[index])) return index
  }

  return -1
}

function handleKeydown(event, item) {
  const vertical = props.orientation === 'vertical'

  let nextIndex = -1

  switch (event.key) {
    case vertical ? 'ArrowDown' : 'ArrowRight':
      nextIndex = nextEnabledIndex(item.index, 1)
      break

    case vertical ? 'ArrowUp' : 'ArrowLeft':
      nextIndex = nextEnabledIndex(item.index, -1)
      break

    case 'Home':
      nextIndex = items.value.findIndex(
        (entry) => !isDisabled(entry)
      )
      break

    case 'End':
      nextIndex = items.value.findLastIndex(
        (entry) => !isDisabled(entry)
      )
      break

    default:
      return
  }

  event.preventDefault()

  if (nextIndex < 0) return

  selectItem(items.value[nextIndex], event)
  focusItem(nextIndex)
}

/* ==========================================
   Icons
   ========================================== */

function iconName(icon) {
  return String(icon).trim().replace(/^(mi\s+)?mi-/, '')
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-tabs',
  `mizu-tabs--${props.orientation}`,
  `mizu-tabs--${props.size}`,
  {
    'mizu-tabs--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-tabs-color': `var(--mizu-${props.color})`,
}))

/* ==========================================
   Public API
   ========================================== */

function focus() {
  const active = items.value.find(isActive)

  if (active) focusItem(active.index)
}

defineExpose({
  focus,
})
</script>

<template>
  <div
    :class="classes"
    :style="styles"
  >
    <div
      class="mizu-tabs__list"
      role="tablist"
      :aria-label="ariaLabel"
      :aria-orientation="orientation"
    >
      <button
        v-for="item in items"
        :id="tabId(item)"
        :key="item.key"
        :ref="(element) => {
          tabRefs[item.index] = element
        }"
        type="button"
        role="tab"
        class="mizu-tabs__tab"
        :class="{
          'mizu-tabs__tab--active': isActive(item),
        }"
        :disabled="isDisabled(item)"
        :aria-selected="isActive(item) ? 'true' : 'false'"
        :aria-controls="isMounted(item) ? panelId(item) : undefined"
        :tabindex="isActive(item) ? 0 : -1"
        @click="selectItem(item, $event)"
        @keydown="handleKeydown($event, item)"
      >
        <Icon
          v-if="item.icon"
          :name="iconName(item.icon)"
          class="mizu-tabs__icon"
          aria-hidden="true"
        />

        <span class="mizu-tabs__label">
          {{ item.label }}
        </span>

        <span
          v-if="item.badge !== undefined && item.badge !== null"
          class="mizu-tabs__badge"
        >
          {{ item.badge }}
        </span>

        <span
          class="mizu-tabs__indicator"
          aria-hidden="true"
        />
      </button>
    </div>

    <div class="mizu-tabs__panels">
      <template
        v-for="item in items"
        :key="item.key"
      >
        <div
          v-if="isMounted(item)"
          v-show="isActive(item)"
          :id="panelId(item)"
          class="mizu-tabs__panel"
          role="tabpanel"
          tabindex="0"
          :aria-labelledby="tabId(item)"
        >
          <slot
            :name="`tab-${item.key}`"
            :item="item"
            :index="item.index"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Tabs
   ========================================== */

.mizu-tabs {
  --mizu-tabs-color: var(--mizu-mizu);

  --mizu-tabs-padding-x: 1.25rem;
  --mizu-tabs-padding-y: 0.75rem;
  --mizu-tabs-font-size: var(--mizu-font-size-md);

  display: flex;
  flex-direction: column;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-tabs-font-size);
  color: var(--mizu-text);
}

.mizu-tabs--sm {
  --mizu-tabs-padding-x: 0.875rem;
  --mizu-tabs-padding-y: 0.5rem;
  --mizu-tabs-font-size: var(--mizu-font-size-sm);
}

.mizu-tabs--lg {
  --mizu-tabs-padding-x: 1.5rem;
  --mizu-tabs-padding-y: 1rem;
  --mizu-tabs-font-size: var(--mizu-font-size-lg);
}

.mizu-tabs--vertical {
  flex-direction: row;
  align-items: flex-start;
}

/* ==========================================
   Tab List
   ========================================== */

.mizu-tabs__list {
  display: flex;
  flex: 0 0 auto;

  min-width: 0;

  overflow-x: auto;

  border-bottom: 1px solid var(--mizu-border);

  scrollbar-width: thin;
}

.mizu-tabs--vertical .mizu-tabs__list {
  flex-direction: column;

  overflow-x: visible;

  border-right: 1px solid var(--mizu-border);
  border-bottom: none;
}

/* ==========================================
   Tab
   ========================================== */

.mizu-tabs__tab {
  position: relative;

  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  flex: 0 0 auto;

  padding:
    var(--mizu-tabs-padding-y)
    var(--mizu-tabs-padding-x);

  border: none;
  border-radius: 0;

  background: transparent;
  color: var(--mizu-text-muted);

  font: inherit;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;

  cursor: pointer;

  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.mizu-tabs--vertical .mizu-tabs__tab {
  justify-content: flex-start;
}

.mizu-tabs__icon {
  flex-shrink: 0;
}

.mizu-tabs__tab--active {
  color: var(--mizu-tabs-color);
  font-weight: 600;

  background: color-mix(
    in srgb,
    var(--mizu-tabs-color) 8%,
    transparent
  );
}

@media (hover: hover) {
  .mizu-tabs__tab:hover:not(:disabled) {
    color: var(--mizu-text);

    background: color-mix(
      in srgb,
      var(--mizu-tabs-color) 6%,
      transparent
    );
  }

  .mizu-tabs__tab--active:hover:not(:disabled) {
    color: var(--mizu-tabs-color);
  }
}

.mizu-tabs__tab:focus-visible,
.mizu-tabs__panel:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -3px;
}

.mizu-tabs__tab:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ==========================================
   Badge
   ========================================== */

.mizu-tabs__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 1.25rem;
  padding: 0 0.375rem;

  border-radius: 9999px;

  background: color-mix(
    in srgb,
    var(--mizu-tabs-color) 18%,
    transparent
  );
  color: inherit;

  font-size: 0.75em;
  font-weight: 600;
  line-height: 1.5;
}

/* ==========================================
   Active Indicator
   ========================================== */

.mizu-tabs__indicator {
  position: absolute;

  right: 0;
  bottom: 0;
  left: 0;

  height: 2px;

  border-radius: 9999px;

  background: var(--mizu-tabs-color);

  opacity: 0;
  transform: scaleX(0.65);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.mizu-tabs--vertical .mizu-tabs__indicator {
  top: 0;
  right: 0;
  left: auto;

  width: 2px;
  height: auto;

  transform: scaleY(0.65);
}

.mizu-tabs__tab--active .mizu-tabs__indicator {
  opacity: 1;
  transform: none;
}

/* ==========================================
   Panels
   ========================================== */

.mizu-tabs__panels {
  flex: 1 1 auto;
  min-width: 0;
}

.mizu-tabs__panel {
  padding: 1rem;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-tabs--disabled {
  opacity: 0.6;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-tabs__tab,
  .mizu-tabs__indicator {
    transition: none;
  }
}
</style>
