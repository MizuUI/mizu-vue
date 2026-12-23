<script setup>
import { computed, ref, watch } from 'vue'

import Paginator from '../Paginator/Paginator.vue'
import Icon from '../../media/Icon/Icon.vue'
import Spinner from '../../feedback/Spinner/Spinner.vue'

import {
  filterRows,
  resolveField,
  sortRows,
} from '../DataTable/dataTableUtils.js'

/* ==========================================
   MizuUI - DataView

   Glass list or grid of cards for any data.
   You supply the card content in the list
   and grid slots; DataView adds layout,
   searching, sorting and paging.
   ========================================== */

const props = defineProps({
  value: {
    type: Array,
    default: () => [],
  },

  layout: {
    type: String,
    default: 'list',
    validator: (value) => ['list', 'grid'].includes(value),
  },

  striped: {
    type: Boolean,
    default: false,
  },

  dataKey: {
    type: String,
    default: '',
  },

  // Minimum card width in the grid layout.
  gridMinWidth: {
    type: String,
    default: '15rem',
  },

  sortField: {
    type: String,
    default: '',
  },

  sortOrder: {
    type: Number,
    default: 1,
  },

  // Search text, matched against filterFields.
  filterValue: {
    type: String,
    default: '',
  },

  filterFields: {
    type: Array,
    default: () => [],
  },

  paginator: {
    type: Boolean,
    default: false,
  },

  rows: {
    type: Number,
    default: 6,
  },

  first: {
    type: Number,
    default: 0,
  },

  rowsPerPageOptions: {
    type: Array,
    default: () => [],
  },

  loading: {
    type: Boolean,
    default: false,
  },

  emptyMessage: {
    type: String,
    default: 'No results found',
  },

  ariaLabel: {
    type: String,
    default: '',
  },
})

const emit = defineEmits([
  'update:first',
  'update:rows',
  'page',
])

const firstState = ref(props.first)
const rowsState = ref(props.rows)

watch(() => props.first, (value) => (firstState.value = value))
watch(() => props.rows, (value) => (rowsState.value = value))

// A new search or sort returns to the first page.
watch(
  () => [props.filterValue, props.sortField, props.sortOrder],
  () => {
    if (firstState.value === 0) return

    firstState.value = 0
    emit('update:first', 0)
  }
)

const processed = computed(() => {
  const filtered = props.filterValue && props.filterFields.length
    ? filterRows(
        props.value,
        { global: { value: props.filterValue, matchMode: 'contains' } },
        props.filterFields
      )
    : props.value

  return props.sortField
    ? sortRows(filtered, [
        { field: props.sortField, order: props.sortOrder },
      ])
    : filtered
})

const effectiveFirst = computed(() => {
  if (!props.paginator) return 0

  const lastPageStart =
    Math.floor(Math.max(processed.value.length - 1, 0) / rowsState.value) *
    rowsState.value

  return Math.min(firstState.value, lastPageStart)
})

const visible = computed(() =>
  props.paginator
    ? processed.value.slice(
        effectiveFirst.value,
        effectiveFirst.value + rowsState.value
      )
    : processed.value
)

function onPage(event) {
  firstState.value = event.first
  rowsState.value = event.rows

  emit('update:first', event.first)
  emit('update:rows', event.rows)
  emit('page', event)
}

function itemKey(item, index) {
  const key = props.dataKey ? resolveField(item, props.dataKey) : undefined

  return key ?? index
}
</script>

<template>
  <div
    class="mizu-dataview"
    :class="[`mizu-dataview--${layout}`, { 'mizu-dataview--striped': striped }]"
    :style="{ '--mizu-dataview-min': gridMinWidth }"
  >
    <div
      v-if="$slots.header"
      class="mizu-dataview__header"
    >
      <slot name="header" />
    </div>

    <div class="mizu-dataview__body">
      <ul
        v-if="visible.length"
        class="mizu-dataview__items"
        :aria-label="ariaLabel || undefined"
        :aria-busy="loading ? 'true' : undefined"
      >
        <li
          v-for="(item, index) in visible"
          :key="itemKey(item, index)"
          class="mizu-dataview__item"
        >
          <slot
            :name="layout === 'grid' && $slots.grid ? 'grid' : 'list'"
            :data="item"
            :index="index"
          />
        </li>
      </ul>

      <div
        v-else-if="!loading"
        class="mizu-dataview__empty"
      >
        <slot name="empty">
          <Icon name="search" size="1.4rem" />
          <span>{{ emptyMessage }}</span>
        </slot>
      </div>

      <div
        v-if="loading"
        class="mizu-dataview__loading"
        role="status"
      >
        <Spinner size="md" />
      </div>
    </div>

    <Paginator
      v-if="paginator"
      class="mizu-dataview__paginator"
      :first="effectiveFirst"
      :rows="rowsState"
      :total-records="processed.length"
      :rows-per-page-options="rowsPerPageOptions"
      @page="onPage"
    />

    <div
      v-if="$slots.footer"
      class="mizu-dataview__footer"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.mizu-dataview {
  --mizu-dataview-line: color-mix(
    in srgb,
    var(--mizu-text) 10%,
    transparent
  );

  position: relative;
  isolation: isolate;
  width: 100%;
  min-width: 0;
  overflow: hidden;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background: var(--mizu-glass-highlight), var(--mizu-glass-bg);

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    var(--mizu-glass-shadow),
    0 6px 18px var(--mizu-glass-shadow-color);

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

.mizu-dataview__header,
.mizu-dataview__footer {
  padding: 0.75rem 1rem;
  background: color-mix(in srgb, var(--mizu-text) 6%, transparent);
}

.mizu-dataview__header {
  border-bottom: 1px solid var(--mizu-dataview-line);
}

.mizu-dataview__footer {
  border-top: 1px solid var(--mizu-dataview-line);
}

.mizu-dataview__body {
  position: relative;
  padding: 1rem;
}

.mizu-dataview__items {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.mizu-dataview--grid .mizu-dataview__items {
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(var(--mizu-dataview-min), 100%), 1fr)
  );
}

.mizu-dataview__item {
  position: relative;
  min-width: 0;
  padding: 0.9rem 1rem;

  border: 1px solid var(--mizu-dataview-line);
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--mizu-text) 5%, transparent);

  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease;
}

.mizu-dataview--striped .mizu-dataview__item:nth-child(even) {
  background: color-mix(in srgb, var(--mizu-text) 10%, transparent);
}

.mizu-dataview__item:hover {
  transform: translateY(-2px);
  border-color: var(--mizu-glass-border);
  background: color-mix(in srgb, var(--mizu-text) 8%, transparent);
  box-shadow: 0 8px 22px var(--mizu-glass-shadow-color);
}

.mizu-dataview__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2.5rem 1rem;
  opacity: 0.7;
}

.mizu-dataview__loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--mizu-glass-bg) 70%, transparent);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
}

.mizu-dataview__paginator {
  border-top: 1px solid var(--mizu-dataview-line);
}

@media (prefers-reduced-motion: reduce) {
  .mizu-dataview__item {
    transition: none;
  }

  .mizu-dataview__item:hover {
    transform: none;
  }
}
</style>
