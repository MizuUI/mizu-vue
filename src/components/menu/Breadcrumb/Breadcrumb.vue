<script setup>
import { computed, ref, watch } from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Breadcrumb

   Shows the location of the current page in
   a hierarchy.

   Items with a `url` or `to` string render as
   links; the rest render as buttons (when they
   have a command) or plain text. The last item
   is the current page.

   Navigation stays with the application,
   keeping the component independent of
   Vue Router.
   ========================================== */

defineOptions({
  name: 'Breadcrumb',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  model: {
    type: Array,
    default: () => [],
  },

  home: {
    type: Object,
    default: null,
  },

  separator: {
    type: String,
    default: '',
  },

  max: {
    type: Number,
    default: 0,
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

  ariaLabel: {
    type: String,
    default: 'Breadcrumb',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits(['item-select'])

/* ==========================================
   Model Helpers
   ========================================== */

const items = computed(() => {
  const all = props.home
    ? [props.home, ...props.model]
    : props.model

  return all.map((item, index) => ({
    ...item,
    key: item.key ?? index,
    index,
    last: index === all.length - 1,
  }))
})

function hrefOf(item) {
  if (item.disabled || item.last) return undefined

  if (typeof item.url === 'string') return item.url
  if (typeof item.to === 'string') return item.to

  return undefined
}

function tagOf(item) {
  if (item.disabled || item.last) return 'span'
  if (hrefOf(item)) return 'a'
  if (typeof item.command === 'function') return 'button'

  return 'span'
}

/* ==========================================
   Overflow
   ========================================== */

const expanded = ref(false)

watch(
  () => [props.max, props.model, props.home],
  () => {
    expanded.value = false
  }
)

// Keeps the first item and the last (max - 1) items
const collapsed = computed(
  () =>
    !expanded.value &&
    props.max > 1 &&
    items.value.length > props.max
)

const visible = computed(() => {
  if (!collapsed.value) {
    return items.value.map((item) => ({ item }))
  }

  const tail = items.value.slice(
    items.value.length - (props.max - 1)
  )

  return [
    { item: items.value[0] },
    { ellipsis: true, key: 'ellipsis' },
    ...tail.map((item) => ({ item })),
  ]
})

/* ==========================================
   Selection
   ========================================== */

function selectItem(item, event) {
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
  'mizu-breadcrumb',
  `mizu-breadcrumb--${props.size}`,
])

const styles = computed(() => ({
  '--mizu-breadcrumb-color': `var(--mizu-${props.color})`,
}))
</script>

<template>
  <nav
    :class="classes"
    :style="styles"
    :aria-label="ariaLabel"
  >
    <ol class="mizu-breadcrumb__list">
      <li
        v-for="(entry, position) in visible"
        :key="entry.ellipsis ? entry.key : entry.item.key"
        class="mizu-breadcrumb__entry"
      >
        <span
          v-if="position > 0"
          class="mizu-breadcrumb__separator"
          aria-hidden="true"
        >
          <slot name="separator">
            <template v-if="separator">
              {{ separator }}
            </template>

            <Icon v-else name="chevron-right" />
          </slot>
        </span>

        <button
          v-if="entry.ellipsis"
          type="button"
          class="mizu-breadcrumb__item mizu-breadcrumb__item--interactive"
          aria-label="Show hidden items"
          @click="expanded = true"
        >
          …
        </button>

        <component
          :is="tagOf(entry.item)"
          v-else
          class="mizu-breadcrumb__item"
          :class="{
            'mizu-breadcrumb__item--interactive':
              tagOf(entry.item) !== 'span',
            'mizu-breadcrumb__item--current':
              entry.item.last,
            'mizu-breadcrumb__item--disabled':
              entry.item.disabled,
          }"
          :href="hrefOf(entry.item)"
          :type="
            tagOf(entry.item) === 'button'
              ? 'button'
              : undefined
          "
          :aria-current="
            entry.item.last ? 'page' : undefined
          "
          :aria-disabled="
            entry.item.disabled ? 'true' : undefined
          "
          @click="
            !entry.item.disabled &&
              selectItem(entry.item, $event)
          "
        >
          <Icon
            v-if="entry.item.icon"
            :name="iconName(entry.item.icon)"
            class="mizu-breadcrumb__icon"
            aria-hidden="true"
          />

          <span
            v-if="entry.item.label"
            class="mizu-breadcrumb__label"
          >
            {{ entry.item.label }}
          </span>
        </component>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
/* ==========================================
   MizuUI - Breadcrumb
   ========================================== */

.mizu-breadcrumb {
  --mizu-breadcrumb-color: var(--mizu-mizu);
  --mizu-breadcrumb-font-size: var(--mizu-font-size-md);

  min-width: 0;

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-breadcrumb-font-size);
  color: var(--mizu-text);
}

.mizu-breadcrumb--sm {
  --mizu-breadcrumb-font-size: var(--mizu-font-size-sm);
}

.mizu-breadcrumb--lg {
  --mizu-breadcrumb-font-size: var(--mizu-font-size-lg);
}

/* ==========================================
   List
   ========================================== */

.mizu-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;

  margin: 0;
  padding: 0;

  list-style: none;
}

.mizu-breadcrumb__entry {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;

  min-width: 0;
}

/* ==========================================
   Separator
   ========================================== */

.mizu-breadcrumb__separator {
  display: inline-flex;
  align-items: center;

  color: var(--mizu-text-muted);
  opacity: 0.7;

  font-size: 0.85em;
}

/* ==========================================
   Item
   ========================================== */

.mizu-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;

  padding: 0.25rem 0.5rem;

  border: none;
  border-radius: 0.5rem;

  background: transparent;
  color: var(--mizu-text-muted);

  font: inherit;
  line-height: 1.3;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.mizu-breadcrumb__item--interactive {
  cursor: pointer;
}

.mizu-breadcrumb__item--current {
  color: var(--mizu-text);
  font-weight: 600;
}

.mizu-breadcrumb__icon {
  flex-shrink: 0;
}

.mizu-breadcrumb__item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

@media (hover: hover) {
  .mizu-breadcrumb__item--interactive:hover {
    color: var(--mizu-text);

    background: color-mix(
      in srgb,
      var(--mizu-breadcrumb-color) 10%,
      transparent
    );
  }
}

.mizu-breadcrumb__item--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-breadcrumb__item {
    transition: none;
  }
}
</style>
