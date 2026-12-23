<script setup>
import {
  Fragment,
  camelize,
  computed,
  onBeforeUpdate,
  useSlots,
} from 'vue'

import Column from '../Column/Column.vue'
import Spinner from '../../feedback/Spinner/Spinner.vue'

/* ==========================================
   MizuUI - DataTable

   Glass data grid driven by child Column
   components.
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  value: {
    type: Array,
    default: () => [],
  },

  dataKey: {
    type: String,
    default: '',
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },

  color: {
    type: String,
    default: 'glass',
  },

  striped: {
    type: Boolean,
    default: false,
  },

  gridlines: {
    type: Boolean,
    default: false,
  },

  hoverRows: {
    type: Boolean,
    default: true,
  },

  scrollHeight: {
    type: String,
    default: '',
  },

  loading: {
    type: Boolean,
    default: false,
  },

  emptyMessage: {
    type: String,
    default: 'No records found',
  },

  rowClass: {
    type: [String, Function],
    default: '',
  },

  ariaLabel: {
    type: String,
    default: '',
  },
})

const slots = useSlots()

/* ==========================================
   Columns

   Column vnodes are read from the default
   slot on every render, so v-for, v-if and
   reactive props all work.
   ========================================== */

function flatten(nodes, out = []) {
  for (const node of nodes || []) {
    if (node.type === Fragment) {
      flatten(node.children, out)
    } else if (node.type === Column) {
      out.push(node)
    }
  }

  return out
}

function toColumn(node) {
  const definitions = Column.props
  const column = {}

  for (const [key, definition] of Object.entries(definitions)) {
    column[key] = definition.default
  }

  // vnode props keep the template's spelling (header-class).
  for (const [rawKey, value] of Object.entries(node.props || {})) {
    const key = camelize(rawKey)

    if (key in definitions) column[key] = value
  }

  column.slots =
    node.children && typeof node.children === 'object'
      ? node.children
      : {}

  return column
}

let columnCache = null

onBeforeUpdate(() => {
  columnCache = null
})

function getColumns() {
  columnCache ??= flatten(slots.default?.()).map(toColumn)

  return columnCache
}

/* ==========================================
   Rows and cells
   ========================================== */

function resolveField(row, field) {
  if (!field) return undefined

  return field
    .split('.')
    .reduce((value, key) => value?.[key], row)
}

function rowKey(row, index) {
  const key = props.dataKey
    ? resolveField(row, props.dataKey)
    : undefined

  return key ?? index
}

function rowClasses(row, index) {
  return typeof props.rowClass === 'function'
    ? props.rowClass(row, index)
    : props.rowClass
}

function hasFooter() {
  return (
    getColumns().length > 0 &&
    getColumns().some(
      (column) => column.footer || column.slots.footer
    )
  )
}

const classes = computed(() => [
  'mizu-datatable',
  `mizu-datatable--${props.size}`,
  {
    'mizu-datatable--striped': props.striped,
    'mizu-datatable--gridlines': props.gridlines,
    'mizu-datatable--hover': props.hoverRows,
  },
])

const colourStyle = computed(() =>
  props.color === 'glass'
    ? undefined
    : { '--mizu-datatable-color': `var(--mizu-${props.color})` }
)

const scrollStyle = computed(() =>
  props.scrollHeight ? { maxHeight: props.scrollHeight } : undefined
)
</script>

<template>
  <div
    :class="classes"
    :style="colourStyle"
  >
    <div
      v-if="$slots.header"
      class="mizu-datatable__header"
    >
      <slot name="header" />
    </div>

    <div
      class="mizu-datatable__scroll"
      :style="scrollStyle"
    >
      <table
        class="mizu-datatable__table"
        :aria-label="ariaLabel || undefined"
        :aria-busy="loading ? 'true' : undefined"
      >
        <thead>
          <tr>
            <th
              v-for="(column, index) in getColumns()"
              :key="index"
              scope="col"
              :class="[
                `mizu-datatable__cell--${column.align}`,
                column.headerClass,
              ]"
              :style="column.width ? { width: column.width } : undefined"
            >
              <component
                :is="column.slots.header"
                v-if="column.slots.header"
                :column="column"
              />

              <template v-else>
                {{ column.header }}
              </template>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(row, rowIndex) in value"
            :key="rowKey(row, rowIndex)"
            :class="rowClasses(row, rowIndex)"
          >
            <td
              v-for="(column, columnIndex) in getColumns()"
              :key="columnIndex"
              :class="[
                `mizu-datatable__cell--${column.align}`,
                column.bodyClass,
              ]"
            >
              <component
                :is="column.slots.body"
                v-if="column.slots.body"
                :data="row"
                :field="column.field"
                :value="resolveField(row, column.field)"
                :index="rowIndex"
              />

              <template v-else>
                {{ resolveField(row, column.field) }}
              </template>
            </td>
          </tr>

          <tr
            v-if="!value.length && !loading"
            class="mizu-datatable__empty"
          >
            <td :colspan="Math.max(getColumns().length, 1)">
              <slot name="empty">
                {{ emptyMessage }}
              </slot>
            </td>
          </tr>
        </tbody>

        <tfoot v-if="hasFooter()">
          <tr>
            <td
              v-for="(column, index) in getColumns()"
              :key="index"
              :class="[
                `mizu-datatable__cell--${column.align}`,
                column.footerClass,
              ]"
            >
              <component
                :is="column.slots.footer"
                v-if="column.slots.footer"
                :column="column"
              />

              <template v-else>
                {{ column.footer }}
              </template>
            </td>
          </tr>
        </tfoot>
      </table>

      <div
        v-if="loading"
        class="mizu-datatable__loading"
        role="status"
      >
        <slot name="loading">
          <Spinner size="md" />
        </slot>
      </div>
    </div>

    <div
      v-if="$slots.footer"
      class="mizu-datatable__footer"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - DataTable
   ========================================== */

.mizu-datatable {
  --mizu-datatable-color: transparent;
  --mizu-datatable-pad-y: 0.65rem;
  --mizu-datatable-pad-x: 1rem;
  --mizu-datatable-font-size: var(--mizu-font-size-md);

  --mizu-datatable-line: color-mix(
    in srgb,
    var(--mizu-text) 10%,
    transparent
  );

  --mizu-datatable-head-bg: color-mix(
    in srgb,
    var(--mizu-datatable-color) 16%,
    color-mix(in srgb, var(--mizu-text) 6%, transparent)
  );

  --mizu-datatable-stripe: color-mix(
    in srgb,
    var(--mizu-text) 4%,
    transparent
  );

  --mizu-datatable-hover: color-mix(
    in srgb,
    var(--mizu-datatable-color) 14%,
    color-mix(in srgb, var(--mizu-text) 7%, transparent)
  );

  position: relative;
  isolation: isolate;
  width: 100%;
  min-width: 0;
  overflow: hidden;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 1rem;

  background:
    var(--mizu-glass-highlight),
    color-mix(
      in srgb,
      var(--mizu-datatable-color) 12%,
      var(--mizu-glass-bg)
    );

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
  font-size: var(--mizu-datatable-font-size);
  color: var(--mizu-text);
}

.mizu-datatable--sm {
  --mizu-datatable-pad-y: 0.4rem;
  --mizu-datatable-pad-x: 0.75rem;
  --mizu-datatable-font-size: var(--mizu-font-size-sm);
}

.mizu-datatable--lg {
  --mizu-datatable-pad-y: 0.9rem;
  --mizu-datatable-pad-x: 1.25rem;
  --mizu-datatable-font-size: var(--mizu-font-size-lg);
}

/* ==========================================
   Header and footer slots
   ========================================== */

.mizu-datatable__header,
.mizu-datatable__footer {
  padding: var(--mizu-datatable-pad-y) var(--mizu-datatable-pad-x);
}

.mizu-datatable__header {
  border-bottom: 1px solid var(--mizu-datatable-line);
}

.mizu-datatable__footer {
  border-top: 1px solid var(--mizu-datatable-line);
}

/* ==========================================
   Table
   ========================================== */

.mizu-datatable__scroll {
  position: relative;
  overflow: auto;
}

.mizu-datatable__table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.mizu-datatable__table th,
.mizu-datatable__table td {
  padding: var(--mizu-datatable-pad-y) var(--mizu-datatable-pad-x);
  border-bottom: 1px solid var(--mizu-datatable-line);
  text-align: left;
}

.mizu-datatable__table th {
  position: sticky;
  top: 0;
  z-index: 1;

  background: var(--mizu-datatable-head-bg);
  -webkit-backdrop-filter: blur(var(--mizu-glass-blur));
  backdrop-filter: blur(var(--mizu-glass-blur));

  font-weight: 600;
  white-space: nowrap;
}

.mizu-datatable__table tbody tr:last-child td {
  border-bottom: 0;
}

.mizu-datatable__table tfoot td {
  border-top: 1px solid var(--mizu-datatable-line);
  border-bottom: 0;
  background: var(--mizu-datatable-head-bg);
  font-weight: 600;
}

.mizu-datatable__table .mizu-datatable__cell--center {
  text-align: center;
}

.mizu-datatable__table .mizu-datatable__cell--right {
  text-align: right;
}

/* ==========================================
   Row styles
   ========================================== */

.mizu-datatable--striped tbody tr:nth-child(even) {
  background: var(--mizu-datatable-stripe);
}

.mizu-datatable--hover tbody tr:not(.mizu-datatable__empty):hover {
  background: var(--mizu-datatable-hover);
}

.mizu-datatable--gridlines .mizu-datatable__table th,
.mizu-datatable--gridlines .mizu-datatable__table td {
  border-right: 1px solid var(--mizu-datatable-line);
}

.mizu-datatable--gridlines .mizu-datatable__table th:last-child,
.mizu-datatable--gridlines .mizu-datatable__table td:last-child {
  border-right: 0;
}

/* ==========================================
   Empty and loading
   ========================================== */

.mizu-datatable__table .mizu-datatable__empty td {
  padding-block: 2rem;
  text-align: center;
  color: var(--mizu-text-muted);
}

.mizu-datatable__loading {
  position: absolute;
  inset: 0;
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  background: color-mix(in srgb, var(--mizu-glass-bg) 60%, transparent);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
}
</style>
