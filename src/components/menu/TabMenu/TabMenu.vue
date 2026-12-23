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
   MizuUI - TabMenu

   Horizontal navigation with an active
   underline indicator.

   Applications control the selected item
   through v-model.

   Navigation is handled externally, keeping
   the component independent of Vue Router.
   ========================================== */

defineOptions({
  name: 'TabMenu',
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

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid'].includes(value),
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
    default: 'Navigation tabs',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'item-select',
])

/* ==========================================
   State
   ========================================== */

const generatedId = useId()

const itemRefs = ref([])

const internalValue = ref(props.modelValue)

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

function isActive(item) {
  return Object.is(
    internalValue.value,
    item.key
  )
}

/* ==========================================
   Default Selection
   ========================================== */

const firstEnabled = computed(() =>
  items.value.find((item) => !isDisabled(item))
)

const activeItem = computed(() =>
  items.value.find((item) =>
    Object.is(item.key, internalValue.value) &&
    !isDisabled(item)
  )
)

const activeKey = computed(() =>
  activeItem.value?.key ??
  firstEnabled.value?.key ??
  null
)

/* ==========================================
   Synchronisation
   ========================================== */

watch(
  () => props.modelValue,
  (value) => {
    internalValue.value = value
  }
)

/* ==========================================
   Selection
   ========================================== */

function selectItem(item, event) {
  if (isDisabled(item)) return

  const changed = !Object.is(
    internalValue.value,
    item.key
  )

  internalValue.value = item.key

  if (changed) {
    emit('update:modelValue', item.key)
  }

  emit('item-select', {
    item,
    key: item.key,
    originalEvent: event,
  })

  if (typeof item.command === 'function') {
    item.command({
      item,
      originalEvent: event,
    })
  }
}

/* ==========================================
   Focus
   ========================================== */

function focusItem(index) {
  nextTick(() => {
    const element = itemRefs.value[index]

    element?.focus()

    element?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: 'smooth',
    })
  })
}

/* ==========================================
   Keyboard Navigation
   ========================================== */

function nextEnabledIndex(start, direction) {
  const count = items.value.length

  if (!count) return -1

  let index = start

  for (let attempt = 0; attempt < count; attempt++) {
    index = (index + direction + count) % count

    if (!isDisabled(items.value[index])) {
      return index
    }
  }

  return -1
}

function handleKeydown(event, item) {
  if (props.disabled) return

  let nextIndex = -1

  switch (event.key) {
    case 'ArrowRight':
      nextIndex = nextEnabledIndex(
        item.index,
        1
      )
      break

    case 'ArrowLeft':
      nextIndex = nextEnabledIndex(
        item.index,
        -1
      )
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

  focusItem(nextIndex)
}

/* ==========================================
   Icons
   ========================================== */

function iconName(icon) {
  if (!icon) return ''

  return String(icon)
    .trim()
    .replace(/^(mi\s+)?mi-/, '')
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-tabmenu',

  `mizu-tabmenu--${props.variant}`,
  `mizu-tabmenu--${props.size}`,

  {
    'mizu-tabmenu--disabled':
      props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-tabmenu-color':
    `var(--mizu-${props.color})`,
}))

/* ==========================================
   Public API
   ========================================== */

function focus() {
  const index = items.value.findIndex(
    (item) => Object.is(item.key, activeKey.value)
  )

  if (index >= 0) {
    focusItem(index)
  }
}

defineExpose({
  focus,
})
</script>

<template>
  <nav
    :class="classes"
    :style="styles"
    :aria-label="ariaLabel"
  >
    <div class="mizu-tabmenu__list">

      <!-- ==================================
           Navigation Items
           ================================== -->

      <button
        v-for="item in items"
        :key="item.key"
        :ref="(element) => {
          itemRefs[item.index] = element
        }"
        type="button"
        class="mizu-tabmenu__item"
        :class="{
          'mizu-tabmenu__item--active':
            isActive(item) ||
            (
              internalValue === null &&
              Object.is(item.key, activeKey)
            ),
        }"
        :disabled="isDisabled(item)"
        :aria-current="
          Object.is(item.key, activeKey)
            ? 'page'
            : undefined
        "
        :tabindex="
          Object.is(item.key, activeKey)
            ? 0
            : -1
        "
        @click="selectItem(item, $event)"
        @keydown="handleKeydown($event, item)"
      >
        <!-- Icon -->
        <Icon
          v-if="item.icon"
          :name="iconName(item.icon)"
          class="mizu-tabmenu__icon"
          aria-hidden="true"
        />

        <!-- Label -->
        <span class="mizu-tabmenu__label">
          {{ item.label }}
        </span>

        <!-- Active Indicator -->
        <span
          class="mizu-tabmenu__indicator"
          aria-hidden="true"
        />
      </button>

    </div>
  </nav>
</template>

<style scoped>
/* ==========================================
   MizuUI - TabMenu
   ========================================== */

.mizu-tabmenu {
  --mizu-tabmenu-color: var(--mizu-mizu);

  --mizu-tabmenu-padding-x: 1.25rem;
  --mizu-tabmenu-padding-y: 0.875rem;

  --mizu-tabmenu-font-size:
    var(--mizu-font-size-md);

  --mizu-tabmenu-icon-size: 1rem;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-tabmenu--sm {
  --mizu-tabmenu-padding-x: 0.875rem;
  --mizu-tabmenu-padding-y: 0.625rem;

  --mizu-tabmenu-font-size:
    var(--mizu-font-size-sm);

  --mizu-tabmenu-icon-size: 0.875rem;
}

.mizu-tabmenu--md {
  --mizu-tabmenu-padding-x: 1.25rem;
  --mizu-tabmenu-padding-y: 0.875rem;

  --mizu-tabmenu-font-size:
    var(--mizu-font-size-md);

  --mizu-tabmenu-icon-size: 1rem;
}

.mizu-tabmenu--lg {
  --mizu-tabmenu-padding-x: 1.5rem;
  --mizu-tabmenu-padding-y: 1rem;

  --mizu-tabmenu-font-size:
    var(--mizu-font-size-lg);

  --mizu-tabmenu-icon-size: 1.125rem;
}

/* ==========================================
   Navigation List
   ========================================== */

.mizu-tabmenu__list {
  display: flex;
  align-items: stretch;

  width: 100%;
  min-width: 0;

  overflow-x: auto;
  overflow-y: hidden;

  border-bottom: 1px solid var(--mizu-border);

  scrollbar-width: thin;
  overscroll-behavior-x: contain;
}

/* ==========================================
   Navigation Item
   ========================================== */

.mizu-tabmenu__item {
  position: relative;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  gap: 0.625rem;

  flex: 0 0 auto;

  min-width: 0;

  padding:
    var(--mizu-tabmenu-padding-y)
    var(--mizu-tabmenu-padding-x);

  border: none;
  border-radius: 0;

  background: transparent;
  color: var(--mizu-text-muted);

  font-family: inherit;
  font-size: var(--mizu-tabmenu-font-size);
  font-weight: 500;
  line-height: 1.4;

  white-space: nowrap;

  cursor: pointer;

  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

/* ==========================================
   Label
   ========================================== */

.mizu-tabmenu__label {
  display: inline-block;
  white-space: nowrap;
}

/* ==========================================
   Icon
   ========================================== */

.mizu-tabmenu__icon {
  flex-shrink: 0;

  font-size: var(--mizu-tabmenu-icon-size);
  line-height: 1;
}

/* ==========================================
   Hover
   ========================================== */

@media (hover: hover) {
  .mizu-tabmenu__item:hover:not(:disabled) {
    color: var(--mizu-text);

    background: color-mix(
      in srgb,
      var(--mizu-tabmenu-color) 6%,
      transparent
    );
  }
}

/* ==========================================
   Active Item
   ========================================== */

.mizu-tabmenu__item--active {
  color: var(--mizu-tabmenu-color);
  font-weight: 600;
}

/* ==========================================
   Active Indicator
   ========================================== */

.mizu-tabmenu__indicator {
  position: absolute;

  bottom: 0;
  left: 0;
  right: 0;

  height: 2px;

  border-radius: 9999px;

  background: var(--mizu-tabmenu-color);

  opacity: 0;

  transform: scaleX(0.65);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.mizu-tabmenu__item--active
.mizu-tabmenu__indicator {
  opacity: 1;
  transform: scaleX(1);
}

/* ==========================================
   Glass Variant
   ========================================== */

.mizu-tabmenu--glass
.mizu-tabmenu__item--active {
  background: color-mix(
    in srgb,
    var(--mizu-tabmenu-color) 8%,
    transparent
  );
}

/* ==========================================
   Solid Variant
   ========================================== */

.mizu-tabmenu--solid
.mizu-tabmenu__item--active {
  background: color-mix(
    in srgb,
    var(--mizu-tabmenu-color) 10%,
    var(--mizu-surface)
  );
}

/* ==========================================
   Focus
   ========================================== */

.mizu-tabmenu__item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -3px;
}

/* ==========================================
   Disabled Items
   ========================================== */

.mizu-tabmenu__item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ==========================================
   Disabled Component
   ========================================== */

.mizu-tabmenu--disabled {
  opacity: 0.6;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-tabmenu__item,
  .mizu-tabmenu__indicator {
    transition: none;
  }
}
</style>