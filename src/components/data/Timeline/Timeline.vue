<script setup>
import { computed, useSlots } from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Timeline

   Chronological list of events.

   Each event has a marker (a dot or icon)
   joined to the next by a connector line.
   Markers, content and the opposite side
   can be customised with slots.
   ========================================== */

defineOptions({
  name: 'Timeline',
})

/* ==========================================
   Properties
   ========================================== */

const COLORS = [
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
]

const props = defineProps({
  model: {
    type: Array,
    default: () => [],
  },

  align: {
    type: String,
    default: 'left',
    validator: (value) =>
      ['left', 'right', 'alternate'].includes(value),
  },

  orientation: {
    type: String,
    default: 'vertical',
    validator: (value) =>
      ['vertical', 'horizontal'].includes(value),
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

  ariaLabel: {
    type: String,
    default: '',
  },
})

const slots = useSlots()

/* ==========================================
   Model Helpers
   ========================================== */

const items = computed(() =>
  props.model.map((item, index) => ({
    ...item,
    key: item.key ?? index,
    index,
    last: index === props.model.length - 1,
  }))
)

// The opposite side is rendered only when something uses it
const hasOpposite = computed(
  () =>
    props.align === 'alternate' ||
    Boolean(slots.opposite) ||
    props.model.some((item) => item.date)
)

// Content sits after the marker, or before it when right-aligned
function contentFirst(item) {
  if (props.align === 'right') return true
  if (props.align === 'alternate') return item.index % 2 === 1

  return false
}

/* ==========================================
   Icons
   ========================================== */

function iconName(icon) {
  return String(icon).trim().replace(/^(mi\s+)?mi-/, '')
}

function markerIcon(item) {
  if (item.icon) return iconName(item.icon)
  if (item.status === 'complete') return 'check'

  return ''
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-timeline',
  `mizu-timeline--${props.orientation}`,
  `mizu-timeline--${props.align}`,
])

function itemColor(item) {
  return COLORS.includes(item.color)
    ? item.color
    : props.color
}

function itemClasses(item) {
  return [
    contentFirst(item)
      ? 'mizu-timeline__item--start'
      : 'mizu-timeline__item--end',
    {
      'mizu-timeline__item--no-opposite':
        !hasOpposite.value,
      [`mizu-timeline__item--${item.status}`]:
        Boolean(item.status),
    },
  ]
}

function itemStyles(item) {
  const color = itemColor(item)

  return {
    '--mizu-timeline-color': `var(--mizu-${color})`,
    '--mizu-timeline-fill':
      color === 'mizu'
        ? 'var(--mizu-gradient)'
        : `var(--mizu-${color})`,
    '--mizu-timeline-on-fill':
      color === 'white'
        ? 'var(--mizu-text)'
        : 'var(--mizu-white)',
  }
}
</script>

<template>
  <ol
    :class="classes"
    :aria-label="ariaLabel || undefined"
  >
    <li
      v-for="item in items"
      :key="item.key"
      class="mizu-timeline__item"
      :class="itemClasses(item)"
      :style="itemStyles(item)"
      :aria-current="
        item.status === 'active' ? 'step' : undefined
      "
    >
      <div
        v-if="hasOpposite"
        class="mizu-timeline__opposite"
      >
        <slot
          name="opposite"
          :item="item"
          :index="item.index"
        >
          <span
            v-if="item.date"
            class="mizu-timeline__date"
          >
            {{ item.date }}
          </span>
        </slot>
      </div>

      <div class="mizu-timeline__separator">
        <span
          class="mizu-timeline__marker"
          :class="{
            'mizu-timeline__marker--icon':
              markerIcon(item) || $slots.marker,
          }"
          aria-hidden="true"
        >
          <slot
            name="marker"
            :item="item"
            :index="item.index"
          >
            <Icon
              v-if="markerIcon(item)"
              :name="markerIcon(item)"
            />
          </slot>
        </span>

        <span
          v-if="!item.last"
          class="mizu-timeline__connector"
          aria-hidden="true"
        />
      </div>

      <div class="mizu-timeline__content">
        <slot
          name="content"
          :item="item"
          :index="item.index"
        >
          <p
            v-if="item.title"
            class="mizu-timeline__title"
          >
            {{ item.title }}
          </p>

          <p
            v-if="item.description"
            class="mizu-timeline__description"
          >
            {{ item.description }}
          </p>
        </slot>
      </div>
    </li>
  </ol>
</template>

<style scoped>
/* ==========================================
   MizuUI - Timeline
   ========================================== */

.mizu-timeline {
  --mizu-timeline-marker: 0.875rem;
  --mizu-timeline-marker-icon: 1.75rem;
  --mizu-timeline-gap: 1rem;

  display: flex;

  margin: 0;
  padding: 0;

  list-style: none;

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-font-size-md);
  color: var(--mizu-text);
}

.mizu-timeline--vertical {
  flex-direction: column;
}

.mizu-timeline--horizontal {
  flex-direction: row;
  align-items: stretch;
}

/* ==========================================
   Item
   ========================================== */

.mizu-timeline__item {
  --mizu-timeline-color: var(--mizu-mizu);
  --mizu-timeline-fill: var(--mizu-gradient);
  --mizu-timeline-on-fill: var(--mizu-white);

  display: grid;
  gap: var(--mizu-timeline-gap);

  min-width: 0;
}

.mizu-timeline--vertical .mizu-timeline__item {
  grid-template-columns: 1fr auto 1fr;
}

.mizu-timeline--vertical .mizu-timeline__item--end {
  grid-template-areas: 'opposite separator content';
}

.mizu-timeline--vertical .mizu-timeline__item--start {
  grid-template-areas: 'content separator opposite';
}

.mizu-timeline--vertical
.mizu-timeline__item--no-opposite.mizu-timeline__item--end {
  grid-template-columns: auto 1fr;
  grid-template-areas: 'separator content';
}

.mizu-timeline--vertical
.mizu-timeline__item--no-opposite.mizu-timeline__item--start {
  grid-template-columns: 1fr auto;
  grid-template-areas: 'content separator';
}

.mizu-timeline--horizontal .mizu-timeline__item {
  flex: 1 1 0;

  grid-template-rows: auto auto auto;
}

.mizu-timeline--horizontal .mizu-timeline__item--end {
  grid-template-areas:
    'opposite'
    'separator'
    'content';
}

.mizu-timeline--horizontal .mizu-timeline__item--start {
  grid-template-areas:
    'content'
    'separator'
    'opposite';
}

.mizu-timeline--horizontal
.mizu-timeline__item--no-opposite.mizu-timeline__item--end {
  grid-template-areas:
    'separator'
    'content';
}

.mizu-timeline--horizontal
.mizu-timeline__item--no-opposite.mizu-timeline__item--start {
  grid-template-areas:
    'content'
    'separator';
}

/* ==========================================
   Separator
   ========================================== */

.mizu-timeline__separator {
  grid-area: separator;

  display: flex;
  align-items: center;
}

.mizu-timeline--vertical .mizu-timeline__separator {
  flex-direction: column;
}

.mizu-timeline--horizontal .mizu-timeline__separator {
  flex-direction: row;
}

/* ==========================================
   Marker
   ========================================== */

.mizu-timeline__marker {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  width: var(--mizu-timeline-marker);
  height: var(--mizu-timeline-marker);

  border: 2px solid transparent;
  border-radius: 50%;

  /* origin keeps the gradient seam-free under the transparent border */
  background: var(--mizu-timeline-fill);
  background-origin: border-box;
  color: var(--mizu-timeline-on-fill);

  box-shadow: 0 0 0 3px color-mix(
    in srgb,
    var(--mizu-timeline-color) 18%,
    transparent
  );

  font-size: 0.875rem;
  line-height: 1;
}

.mizu-timeline__marker--icon {
  width: var(--mizu-timeline-marker-icon);
  height: var(--mizu-timeline-marker-icon);
}

/* Upcoming events stay neutral until they are reached */
.mizu-timeline__item--pending .mizu-timeline__marker {
  border-color: var(--mizu-border);

  background: var(--mizu-glass-bg);
  color: var(--mizu-text-muted);

  box-shadow: none;
}

/* ==========================================
   Connector
   ========================================== */

.mizu-timeline__connector {
  flex: 1 1 auto;

  border-radius: 9999px;

  background: var(--mizu-border);
}

.mizu-timeline--vertical .mizu-timeline__connector {
  width: 2px;
  min-height: 1.5rem;
}

.mizu-timeline--horizontal .mizu-timeline__connector {
  height: 2px;
  min-width: 1.5rem;
}

.mizu-timeline__item--complete .mizu-timeline__connector {
  background: var(--mizu-timeline-color);
}

/* ==========================================
   Content
   ========================================== */

.mizu-timeline__content,
.mizu-timeline__opposite {
  min-width: 0;
}

.mizu-timeline__content {
  grid-area: content;
}

.mizu-timeline__opposite {
  grid-area: opposite;

  color: var(--mizu-text-muted);
}

.mizu-timeline--vertical .mizu-timeline__content,
.mizu-timeline--vertical .mizu-timeline__opposite {
  padding-bottom: 1.5rem;
}

.mizu-timeline--vertical .mizu-timeline__item--start .mizu-timeline__content,
.mizu-timeline--vertical .mizu-timeline__item--end .mizu-timeline__opposite {
  text-align: right;
}

.mizu-timeline--vertical .mizu-timeline__item:last-child .mizu-timeline__content,
.mizu-timeline--vertical .mizu-timeline__item:last-child .mizu-timeline__opposite {
  padding-bottom: 0;
}

.mizu-timeline__title {
  margin: 0;

  font-weight: 600;
  line-height: 1.4;
}

.mizu-timeline__description {
  margin: 0.25rem 0 0;

  color: var(--mizu-text-muted);
  line-height: 1.5;
}

.mizu-timeline__date {
  font-size: var(--mizu-font-size-sm);
}
</style>
