<script setup>
import {
  Fragment,
  camelize,
  computed,
  onBeforeUnmount,
  toRaw,
  onBeforeUpdate,
  onMounted,
  onUpdated,
  ref,
  useSlots,
  watch,
} from 'vue'

import Column from '../Column/Column.vue'
import Paginator from '../Paginator/Paginator.vue'
import ColumnFilter from './ColumnFilter.vue'
import Checkbox from '../../form/Checkbox/Checkbox.vue'
import Radio from '../../form/Radio/Radio.vue'
import Icon from '../../media/Icon/Icon.vue'
import Spinner from '../../feedback/Spinner/Spinner.vue'

import {
  defaultMatchMode,
  filterRows,
  isEmpty,
  resolveField,
  sortRows,
  toCSV,
} from './dataTableUtils.js'

/* ==========================================
   MizuUI - DataTable

   Glass data grid driven by child Column
   components: sorting, filtering, paging,
   selection and row expansion.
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

  /* Sorting */

  sortMode: {
    type: String,
    default: 'single',
    validator: (value) => ['single', 'multiple'].includes(value),
  },

  sortField: {
    type: String,
    default: '',
  },

  // 1 ascending, -1 descending, 0 none
  sortOrder: {
    type: Number,
    default: 0,
  },

  // [{ field, order }] for sortMode="multiple"
  multiSortMeta: {
    type: Array,
    default: null,
  },

  /* Filtering */

  // { global: { value, matchMode }, [field]: { value, matchMode } }
  filters: {
    type: Object,
    default: null,
  },

  globalFilterFields: {
    type: Array,
    default: () => [],
  },

  filterDisplay: {
    type: String,
    default: 'menu',
    validator: (value) => ['menu', 'row'].includes(value),
  },

  /* Paging */

  paginator: {
    type: Boolean,
    default: false,
  },

  rows: {
    type: Number,
    default: 10,
  },

  first: {
    type: Number,
    default: 0,
  },

  rowsPerPageOptions: {
    type: Array,
    default: () => [],
  },

  paginatorPosition: {
    type: String,
    default: 'bottom',
    validator: (value) => ['top', 'bottom', 'both'].includes(value),
  },

  // Server-side data: sorting, filtering and paging are left to
  // the application, which reacts to the sort, filter and page events.
  lazy: {
    type: Boolean,
    default: false,
  },

  totalRecords: {
    type: Number,
    default: null,
  },

  /* Selection */

  selection: {
    type: [Array, Object],
    default: null,
  },

  selectionMode: {
    type: String,
    default: '',
    validator: (value) => ['', 'single', 'multiple'].includes(value),
  },

  selectOnRowClick: {
    type: Boolean,
    default: true,
  },

  /* Expansion */

  expandedRows: {
    type: Array,
    default: () => [],
  },

  /* Layout */

  resizableColumns: {
    type: Boolean,
    default: false,
  },

  reorderableColumns: {
    type: Boolean,
    default: false,
  },

  /* Editing */

  editMode: {
    type: String,
    default: '',
    validator: (value) => ['', 'cell'].includes(value),
  },

  /* Grouping: rows are ordered by this field, with a header per group. */

  groupRowsBy: {
    type: String,
    default: '',
  },
})

const emit = defineEmits([
  'column-resize',
  'column-reorder',
  'cell-edit-complete',
  'update:sortField',
  'update:sortOrder',
  'update:multiSortMeta',
  'update:filters',
  'update:first',
  'update:rows',
  'update:selection',
  'update:expandedRows',
  'sort',
  'filter',
  'page',
  'row-click',
  'row-select',
  'row-unselect',
  'row-expand',
  'row-collapse',
])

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

function toColumn(node, index) {
  const definitions = Column.props
  const column = {}

  for (const [key, definition] of Object.entries(definitions)) {
    column[key] =
      typeof definition.default === 'function'
        ? definition.default()
        : definition.default
  }

  // vnode props keep the template's spelling (header-class,
  // bare boolean attributes arrive as '').
  for (const [rawKey, value] of Object.entries(node.props || {})) {
    const key = camelize(rawKey)

    if (!(key in definitions)) continue

    column[key] =
      definitions[key].type === Boolean && value === ''
        ? true
        : value
  }

  column.slots =
    node.children && typeof node.children === 'object'
      ? node.children
      : {}

  column.sortKey = column.sortField || column.field
  column.filterKey = column.filterField || column.field
  column.key = column.field || (column.selection ? '__selection' : column.expander ? '__expander' : `__col${index}`)

  return column
}

let columnCache = null

onBeforeUpdate(() => {
  columnCache = null
})

const columnOrder = ref([])

function getColumns() {
  if (!columnCache) {
    const columns = flatten(slots.default?.()).map(toColumn)

    columnCache = columnOrder.value.length
      ? [...columns].sort(
          (a, b) =>
            orderIndex(a, columns) - orderIndex(b, columns)
        )
      : columns
  }

  return columnCache
}

// Columns missing from the saved order (new ones) keep their place.
function orderIndex(column, columns) {
  const saved = columnOrder.value.indexOf(column.key)

  return saved === -1 ? columns.indexOf(column) : saved
}

/* ==========================================
   State

   Each piece of state follows its prop, and
   reports changes through update events, so
   it works with or without v-model.
   ========================================== */

function initialSortMeta() {
  if (props.sortMode === 'multiple' && props.multiSortMeta) {
    return [...props.multiSortMeta]
  }

  return props.sortField && props.sortOrder
    ? [{ field: props.sortField, order: props.sortOrder }]
    : []
}

const sortMeta = ref(initialSortMeta())
const filterState = ref({ ...(props.filters || {}) })
const firstState = ref(props.first)
const rowsState = ref(props.rows)

watch(
  () => [props.sortField, props.sortOrder, props.multiSortMeta],
  () => {
    sortMeta.value = initialSortMeta()
  },
  { deep: true }
)

watch(
  () => props.filters,
  (filters) => {
    filterState.value = { ...(filters || {}) }
  },
  { deep: true }
)

watch(() => props.first, (value) => (firstState.value = value))
watch(() => props.rows, (value) => (rowsState.value = value))

/* ==========================================
   Processing pipeline

   filter -> sort -> page
   ========================================== */

const processed = computed(() => {
  if (props.lazy) return props.value

  const filtered = filterRows(
    props.value,
    filterState.value,
    props.globalFilterFields
  )

  const sorted = props.groupRowsBy
    ? [
        { field: props.groupRowsBy, order: 1 },
        ...sortMeta.value.filter((e) => e.field !== props.groupRowsBy),
      ]
    : sortMeta.value

  return sortRows(filtered, sorted)
})

const total = computed(() =>
  props.lazy
    ? props.totalRecords ?? props.value.length
    : processed.value.length
)

// Keep the current page valid when the data shrinks.
const effectiveFirst = computed(() => {
  if (!props.paginator) return 0

  const lastPageStart =
    Math.floor(Math.max(total.value - 1, 0) / rowsState.value) *
    rowsState.value

  return Math.min(firstState.value, lastPageStart)
})

const visibleRows = computed(() => {
  if (!props.paginator || props.lazy) return processed.value

  return processed.value.slice(
    effectiveFirst.value,
    effectiveFirst.value + rowsState.value
  )
})

/* ==========================================
   Sorting
   ========================================== */

function sortOrderFor(key) {
  return sortMeta.value.find((entry) => entry.field === key)?.order || 0
}

function sortPosition(key) {
  return sortMeta.value.findIndex((entry) => entry.field === key) + 1
}

function ariaSort(column) {
  if (!column.sortable) return undefined

  const order = sortOrderFor(column.sortKey)

  if (order === 1) return 'ascending'
  if (order === -1) return 'descending'

  return 'none'
}

function setSort(meta) {
  sortMeta.value = meta

  const [primary] = meta

  emit('update:sortField', primary?.field ?? '')
  emit('update:sortOrder', primary?.order ?? 0)
  emit('update:multiSortMeta', meta)

  emit('sort', {
    sortField: primary?.field ?? '',
    sortOrder: primary?.order ?? 0,
    multiSortMeta: meta,
  })

  resetPage()
}

// Cycle: ascending, descending, unsorted.
function toggleSort(column, event) {
  const key = column.sortKey
  const current = sortOrderFor(key)
  const next = current === 0 ? 1 : current === 1 ? -1 : 0

  const additive =
    props.sortMode === 'multiple' &&
    (event.ctrlKey || event.metaKey || event.shiftKey)

  const others = additive
    ? sortMeta.value.filter((entry) => entry.field !== key)
    : []

  if (additive && current !== 0) {
    // Update in place so the priority order is kept.
    setSort(
      next === 0
        ? others
        : sortMeta.value.map((entry) =>
            entry.field === key ? { ...entry, order: next } : entry
          )
    )

    return
  }

  setSort(next === 0 ? others : [...others, { field: key, order: next }])
}

/* ==========================================
   Filtering
   ========================================== */

const hasRowFilters = computed(
  () => props.filterDisplay === 'row' && getColumns().some((c) => c.filter)
)

function filterFor(column) {
  return filterState.value[column.filterKey]
}

function setFilter(column, filter) {
  filterState.value = {
    ...filterState.value,
    [column.filterKey]: filter,
  }

  emitFilters()
}

function emitFilters() {
  emit('update:filters', filterState.value)
  emit('filter', { filters: filterState.value })

  resetPage()
}

function rowFilterInput(column, event) {
  const raw = event.target.value
  const value =
    column.dataType === 'numeric' && raw !== '' ? Number(raw) : raw

  setFilter(column, {
    value: isEmpty(value) ? null : value,
    matchMode:
      column.filterMatchMode || defaultMatchMode(column.dataType),
  })
}

function filterOptionValue(option) {
  return option?.value ?? option
}

function filterOptionLabel(option) {
  return option?.label ?? option
}

/* ==========================================
   Paging
   ========================================== */

function resetPage() {
  if (props.lazy) {
    emit('page', pageEvent(0, rowsState.value))
  }

  if (firstState.value !== 0) {
    firstState.value = 0
    emit('update:first', 0)
  }
}

function pageEvent(first, rows) {
  return {
    first,
    rows,
    page: Math.floor(first / rows),
    pageCount: Math.max(1, Math.ceil(total.value / rows)),
  }
}

function onPage(event) {
  firstState.value = event.first
  rowsState.value = event.rows

  emit('update:first', event.first)
  emit('update:rows', event.rows)
  emit('page', event)
}

/* ==========================================
   Selection
   ========================================== */

function sameRow(a, b) {
  if (props.dataKey) {
    return (
      resolveField(a, props.dataKey) === resolveField(b, props.dataKey)
    )
  }

  return a === b
}

const selectedRows = computed(() => {
  if (!props.selection) return []

  return Array.isArray(props.selection)
    ? props.selection
    : [props.selection]
})

function isSelected(row) {
  return selectedRows.value.some((entry) => sameRow(entry, row))
}

function selectRow(row) {
  if (props.selectionMode === 'single') {
    if (isSelected(row)) {
      emit('update:selection', null)
      emit('row-unselect', { data: row })
    } else {
      emit('update:selection', row)
      emit('row-select', { data: row })
    }

    return
  }

  if (isSelected(row)) {
    emit(
      'update:selection',
      selectedRows.value.filter((entry) => !sameRow(entry, row))
    )

    emit('row-unselect', { data: row })
  } else {
    emit('update:selection', [...selectedRows.value, row])
    emit('row-select', { data: row })
  }
}

const someVisibleSelected = computed(
  () =>
    !allVisibleSelected.value &&
    visibleRows.value.some((row) => isSelected(row))
)

const allVisibleSelected = computed(
  () =>
    visibleRows.value.length > 0 &&
    visibleRows.value.every((row) => isSelected(row))
)

function toggleAll() {
  if (allVisibleSelected.value) {
    emit(
      'update:selection',
      selectedRows.value.filter(
        (entry) => !visibleRows.value.some((row) => sameRow(entry, row))
      )
    )
  } else {
    const missing = visibleRows.value.filter((row) => !isSelected(row))

    emit('update:selection', [...selectedRows.value, ...missing])
  }
}

const rowSelectable = computed(
  () => !!props.selectionMode && props.selectOnRowClick
)

function onRowClick(event, row, index) {
  // Controls inside cells handle their own clicks.
  if (event.target.closest('button, a, input, select, label, textarea')) {
    return
  }

  emit('row-click', { originalEvent: event, data: row, index })

  if (rowSelectable.value) selectRow(row)
}

function onRowKeydown(event, row, index) {
  if (event.target !== event.currentTarget) return

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    onRowClick(event, row, index)
  }
}

/* ==========================================
   Expansion
   ========================================== */

function isExpanded(row) {
  return props.expandedRows.some((entry) => sameRow(entry, row))
}

function toggleExpanded(row) {
  if (isExpanded(row)) {
    emit(
      'update:expandedRows',
      props.expandedRows.filter((entry) => !sameRow(entry, row))
    )

    emit('row-collapse', { data: row })
  } else {
    emit('update:expandedRows', [...props.expandedRows, row])
    emit('row-expand', { data: row })
  }
}

/* ==========================================
   Rendering helpers
   ========================================== */

function rowKey(row, index) {
  const key = props.dataKey
    ? resolveField(row, props.dataKey)
    : undefined

  return key ?? index
}

function rowClasses(row, index) {
  const custom =
    typeof props.rowClass === 'function'
      ? props.rowClass(row, index)
      : props.rowClass

  return [
    custom,
    {
      'mizu-datatable__row--selected': isSelected(row),
      'mizu-datatable__row--selectable': rowSelectable.value,
    },
  ]
}

function hasFooter() {
  return getColumns().some(
    (column) => column.footer || column.slots.footer
  )
}

function columnStyle(column) {
  const width =
    widths.value[column.key] ||
    column.width ||
    (column.selection || column.expander ? '3rem' : '')

  const style = {}

  if (width) {
    style.width = typeof width === 'number' ? `${width}px` : width
  }

  if (column.frozen) {
    style.left = `${frozenOffsets.value[column.key] || 0}px`
  }

  return style
}

const tableStyle = computed(() => {
  const values = Object.values(widths.value)

  // Frozen columns only make sense when the table can overflow.
  if (!values.length) {
    return getColumns().some((column) => column.frozen)
      ? { minWidth: 'max-content' }
      : undefined
  }

  return values.length
    ? {
        tableLayout: 'fixed',
        width: `${values.reduce((sum, width) => sum + width, 0)}px`,
      }
    : undefined
})

function cellClasses(column, kind = 'td') {
  return [
    `mizu-datatable__cell--${column.align}`,
    {
      'mizu-datatable__frozen': column.frozen,
      'mizu-datatable__frozen--edge':
        column.frozen && isLastFrozen(column),
    },
    kind === 'th'
      ? column.headerClass
      : kind === 'tf'
        ? column.footerClass
        : column.bodyClass,
  ]
}

function isLastFrozen(column) {
  const columns = getColumns()
  const index = columns.indexOf(column)

  return !columns[index + 1]?.frozen
}

/* ==========================================
   Frozen columns

   Sticky offsets are the measured widths of
   the frozen columns before each one.
   ========================================== */

const headRow = ref(null)
const frozenOffsets = ref({})

function measureFrozen() {
  if (!headRow.value) return

  const next = {}
  let left = 0

  getColumns().forEach((column, index) => {
    if (!column.frozen) return

    next[column.key] = left
    left += headRow.value.children[index]?.getBoundingClientRect().width || 0
  })

  if (JSON.stringify(next) !== JSON.stringify(frozenOffsets.value)) {
    frozenOffsets.value = next
  }
}

let resizeObserver = null

onMounted(() => {
  measureFrozen()

  if (typeof ResizeObserver !== 'undefined' && headRow.value) {
    resizeObserver = new ResizeObserver(measureFrozen)
    resizeObserver.observe(headRow.value)
  }
})

onUpdated(measureFrozen)

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  stopResize?.()
})

/* ==========================================
   Column resizing
   ========================================== */

const MIN_COLUMN_WIDTH = 56

const widths = ref({})

function canResize(column) {
  return props.resizableColumns && column.resizable && !column.selection && !column.expander
}

// Every column is pinned to its rendered width first, so only the
// dragged column changes.
function snapshotWidths() {
  if (Object.keys(widths.value).length) return

  const next = {}

  getColumns().forEach((column, index) => {
    next[column.key] = Math.round(
      headRow.value.children[index].getBoundingClientRect().width
    )
  })

  widths.value = next
}

function setWidth(column, width) {
  widths.value = {
    ...widths.value,
    [column.key]: Math.max(MIN_COLUMN_WIDTH, Math.round(width)),
  }
}

let stopResize = null

function startResize(column, event) {
  snapshotWidths()

  const startX = event.clientX
  const startWidth = widths.value[column.key]

  const move = (e) => setWidth(column, startWidth + e.clientX - startX)

  const cleanup = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', stop)
    window.removeEventListener('pointercancel', stop)

    stopResize = null
  }

  const stop = () => {
    cleanup()

    emit('column-resize', {
      column: column.key,
      width: widths.value[column.key],
    })
  }

  stopResize = cleanup

  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', stop)
  window.addEventListener('pointercancel', stop)
}

function onResizerKeydown(column, event) {
  const step = event.shiftKey ? 40 : 10

  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

  event.preventDefault()
  snapshotWidths()

  setWidth(
    column,
    widths.value[column.key] + (event.key === 'ArrowRight' ? step : -step)
  )

  emit('column-resize', {
    column: column.key,
    width: widths.value[column.key],
  })
}

/* ==========================================
   Column reordering
   ========================================== */

const dragKey = ref(null)
const dropKey = ref(null)

function canReorder(column) {
  return (
    props.reorderableColumns &&
    column.reorderable &&
    !column.selection &&
    !column.expander
  )
}

function onDragStart(column, event) {
  dragKey.value = column.key
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', column.key)
}

function onDragOver(column, event) {
  if (dragKey.value === null || !canReorder(column)) return

  event.preventDefault()
  dropKey.value = column.key
}

function onDrop(column) {
  const keys = getColumns().map((entry) => entry.key)
  const from = keys.indexOf(dragKey.value)
  const to = keys.indexOf(column.key)

  if (from !== -1 && to !== -1 && from !== to) {
    keys.splice(to, 0, keys.splice(from, 1)[0])
    columnOrder.value = keys

    emit('column-reorder', { from, to, order: keys })
  }

  onDragEnd()
}

function onDragEnd() {
  dragKey.value = null
  dropKey.value = null
}

/* ==========================================
   Cell editing

   The table never mutates rows. Handle
   cell-edit-complete and update your data.
   ========================================== */

const editing = ref(null)
const draft = ref('')

const vFocus = {
  mounted: (el) => {
    el.focus()
    el.select?.()
  },
}

function canEdit(column) {
  return props.editMode === 'cell' && column.editable
}

function isEditing(row, column) {
  return (
    !!editing.value &&
    toRaw(editing.value.row) === toRaw(row) &&
    editing.value.key === column.key
  )
}

function startEdit(row, column) {
  if (isEditing(row, column)) return

  editing.value = { row, key: column.key }
  draft.value = resolveField(row, column.field) ?? ''
}

function commitEdit(column, newValue = draft.value) {
  if (!editing.value) return

  const { row } = editing.value
  const oldValue = resolveField(row, column.field)

  editing.value = null

  const value =
    column.editType === 'numeric' && newValue !== ''
      ? Number(newValue)
      : newValue

  if (value !== oldValue) {
    emit('cell-edit-complete', {
      data: row,
      field: column.field,
      oldValue,
      newValue: value,
    })
  }
}

function cancelEdit() {
  editing.value = null
}

function optionValue(option) {
  return typeof option === 'object' ? option.value : option
}

function optionLabel(option) {
  return typeof option === 'object' ? option.label : option
}

/* ==========================================
   Row grouping
   ========================================== */

// For each visible row that starts a group: the group's value and size.
const groupStarts = computed(() => {
  const starts = new Map()

  if (!props.groupRowsBy) return starts

  let current
  let start

  visibleRows.value.forEach((row, index) => {
    const value = resolveField(row, props.groupRowsBy)

    if (index === 0 || value !== current) {
      current = value
      start = { value, count: 0 }
      starts.set(row, start)
    }

    start.count++
  })

  return starts
})

const columnCount = computed(() => Math.max(getColumns().length, 1))

const classes = computed(() => [
  'mizu-datatable',
  `mizu-datatable--${props.size}`,
  {
    'mizu-datatable--striped': props.striped,
    'mizu-datatable--gridlines': props.gridlines,
    'mizu-datatable--hover': props.hoverRows,
    'mizu-datatable--tinted': props.color !== 'glass',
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

const showTopPaginator = computed(
  () =>
    props.paginator &&
    ['top', 'both'].includes(props.paginatorPosition)
)

const showBottomPaginator = computed(
  () =>
    props.paginator &&
    ['bottom', 'both'].includes(props.paginatorPosition)
)

/* ==========================================
   Export
   ========================================== */

function exportCSV({ selectionOnly = false, filename = 'export' } = {}) {
  const columns = getColumns().filter(
    (column) => column.field && column.exportable
  )

  const rows = selectionOnly ? selectedRows.value : processed.value

  // The byte order mark lets Excel read UTF-8 correctly
  const blob = new Blob(['\uFEFF', toCSV(rows, columns)], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${filename}.csv`
  link.click()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

defineExpose({ exportCSV })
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

    <Paginator
      v-if="showTopPaginator"
      class="mizu-datatable__paginator mizu-datatable__paginator--top"
      :first="effectiveFirst"
      :rows="rowsState"
      :total-records="total"
      :rows-per-page-options="rowsPerPageOptions"
      @page="onPage"
    />

    <div
      class="mizu-datatable__scroll"
      :style="scrollStyle"
    >
      <table
        class="mizu-datatable__table"
        :aria-label="ariaLabel || undefined"
        :aria-busy="loading ? 'true' : undefined"
        :aria-rowcount="paginator ? total : undefined"
        :style="tableStyle"
      >
        <thead>
          <tr ref="headRow">
            <th
              v-for="column in getColumns()"
              :key="column.key"
              scope="col"
              :aria-sort="ariaSort(column)"
              :draggable="canReorder(column) ? 'true' : undefined"
              @dragstart="onDragStart(column, $event)"
              @dragover="onDragOver(column, $event)"
              @drop.prevent="onDrop(column)"
              @dragend="onDragEnd"
              :class="[
                ...cellClasses(column, 'th'),
                {
                  'mizu-datatable__th--reorderable': canReorder(column),
                  'mizu-datatable__th--dragging': dragKey === column.key,
                  'mizu-datatable__th--drop':
                    dropKey === column.key && dragKey !== column.key,
                  'mizu-datatable__th--sortable': column.sortable,
                  'mizu-datatable__th--sorted': sortOrderFor(column.sortKey) !== 0,
                },
              ]"
              :style="columnStyle(column)"
            >
              <div class="mizu-datatable__th-content">
                <Checkbox
                  v-if="column.selection && selectionMode === 'multiple'"
                  :model-value="allVisibleSelected"
                  :indeterminate="someVisibleSelected"
                  aria-label="Select all rows"
                  @update:model-value="toggleAll"
                />

                <button
                  v-else-if="column.slots.header && column.sortable"
                  type="button"
                  class="mizu-datatable__sort"
                  @click="toggleSort(column, $event)"
                >
                  <component
                    :is="column.slots.header"
                    :column="column"
                  />

                  <span class="mizu-datatable__sort-icon">
                    <Icon
                      :name="
                        sortOrderFor(column.sortKey) === 1
                          ? 'sort-up'
                          : sortOrderFor(column.sortKey) === -1
                            ? 'sort-down'
                            : 'sort'
                      "
                      size="0.9rem"
                    />
                  </span>
                </button>

                <component
                  :is="column.slots.header"
                  v-else-if="column.slots.header"
                  :column="column"
                />

                <button
                  v-else-if="column.sortable"
                  type="button"
                  class="mizu-datatable__sort"
                  @click="toggleSort(column, $event)"
                >
                  <span>{{ column.header }}</span>

                  <span class="mizu-datatable__sort-icon">
                    <Icon
                      :name="
                        sortOrderFor(column.sortKey) === 1
                          ? 'sort-up'
                          : sortOrderFor(column.sortKey) === -1
                            ? 'sort-down'
                            : 'sort'
                      "
                      size="0.9rem"
                    />

                    <sup
                      v-if="sortMeta.length > 1 && sortPosition(column.sortKey)"
                    >
                      {{ sortPosition(column.sortKey) }}
                    </sup>
                  </span>
                </button>

                <template v-else-if="!column.selection && !column.expander">
                  {{ column.header }}
                </template>

                <ColumnFilter
                  v-if="column.filter && filterDisplay === 'menu'"
                  :model-value="filterFor(column)"
                  :label="column.header || column.field"
                  :data-type="column.dataType"
                  :options="column.filterOptions"
                  :default-mode="column.filterMatchMode"
                  @update:model-value="setFilter(column, $event)"
                />
              </div>

              <span
                v-if="canResize(column)"
                class="mizu-datatable__resizer"
                role="separator"
                aria-orientation="vertical"
                tabindex="0"
                :aria-label="`Resize ${column.header || column.field} column`"
                @pointerdown.prevent.stop="startResize(column, $event)"
                @keydown="onResizerKeydown(column, $event)"
              />
            </th>
          </tr>

          <tr
            v-if="hasRowFilters"
            class="mizu-datatable__filter-row"
          >
            <th
              v-for="column in getColumns()"
              :key="column.key"
              :class="cellClasses(column, 'th')"
              :style="columnStyle(column)"
            >
              <template v-if="column.filter">
                <select
                  v-if="column.dataType === 'select'"
                  class="mizu-datatable__filter-input"
                  :aria-label="`Filter ${column.header || column.field}`"
                  :value="filterFor(column)?.value ?? ''"
                  @change="rowFilterInput(column, $event)"
                >
                  <option value="">Any</option>

                  <option
                    v-for="option in column.filterOptions"
                    :key="filterOptionValue(option)"
                    :value="filterOptionValue(option)"
                  >
                    {{ filterOptionLabel(option) }}
                  </option>
                </select>

                <input
                  v-else
                  class="mizu-datatable__filter-input"
                  :type="column.dataType === 'numeric' ? 'number' : 'search'"
                  :aria-label="`Filter ${column.header || column.field}`"
                  :placeholder="`Filter…`"
                  :value="filterFor(column)?.value ?? ''"
                  autocomplete="off"
                  @input="rowFilterInput(column, $event)"
                />
              </template>
            </th>
          </tr>
        </thead>

        <tbody>
          <template
            v-for="(row, rowIndex) in visibleRows"
            :key="rowKey(row, rowIndex)"
          >
            <tr
              v-if="groupStarts.has(row)"
              class="mizu-datatable__group"
            >
              <td :colspan="columnCount">
                <slot
                  name="groupheader"
                  :data="row"
                  :value="groupStarts.get(row).value"
                  :count="groupStarts.get(row).count"
                >
                  <strong>{{ groupStarts.get(row).value }}</strong>
                  <span class="mizu-datatable__group-count">
                    {{ groupStarts.get(row).count }}
                  </span>
                </slot>
              </td>
            </tr>

            <tr
              :class="rowClasses(row, rowIndex)"
              :tabindex="rowSelectable ? 0 : undefined"
              :aria-selected="selectionMode ? isSelected(row) : undefined"
              @click="onRowClick($event, row, rowIndex)"
              @keydown="onRowKeydown($event, row, rowIndex)"
            >
              <td
                v-for="column in getColumns()"
                :key="column.key"
                :class="[
                  ...cellClasses(column),
                  {
                    'mizu-datatable__cell--editable': canEdit(column),
                    'mizu-datatable__cell--editing': isEditing(row, column),
                  },
                ]"
                :style="columnStyle(column)"
                :tabindex="canEdit(column) && !isEditing(row, column) ? 0 : undefined"
                @click.stop="canEdit(column) ? startEdit(row, column) : onRowClick($event, row, rowIndex)"
                @keydown.enter.self="canEdit(column) && startEdit(row, column)"
                @keydown.f2.self="canEdit(column) && startEdit(row, column)"
              >
                <template v-if="column.selection">
                  <Checkbox
                    v-if="selectionMode === 'multiple'"
                    :model-value="isSelected(row)"
                    aria-label="Select row"
                    @update:model-value="selectRow(row)"
                  />

                  <Radio
                    v-else
                    :model-value="isSelected(row) ? 'selected' : ''"
                    value="selected"
                    aria-label="Select row"
                    @update:model-value="selectRow(row)"
                  />
                </template>

                <button
                  v-else-if="column.expander"
                  type="button"
                  class="mizu-datatable__expander"
                  :class="{ 'mizu-datatable__expander--open': isExpanded(row) }"
                  :aria-expanded="isExpanded(row) ? 'true' : 'false'"
                  :aria-label="isExpanded(row) ? 'Collapse row' : 'Expand row'"
                  @click.stop="toggleExpanded(row)"
                >
                  <Icon name="angle-right" size="1rem" />
                </button>

                <template v-else-if="isEditing(row, column)">
                  <component
                    :is="column.slots.editor"
                    v-if="column.slots.editor"
                    :data="row"
                    :field="column.field"
                    :value="draft"
                    :commit="(value) => commitEdit(column, value)"
                    :cancel="cancelEdit"
                  />

                  <select
                    v-else-if="column.editType === 'select'"
                    v-focus
                    class="mizu-datatable__editor"
                    :aria-label="`Edit ${column.header || column.field}`"
                    :value="draft"
                    @change="commitEdit(column, $event.target.value)"
                    @blur="cancelEdit"
                    @keydown.esc.stop="cancelEdit"
                  >
                    <option
                      v-for="option in column.editOptions"
                      :key="optionValue(option)"
                      :value="optionValue(option)"
                    >
                      {{ optionLabel(option) }}
                    </option>
                  </select>

                  <input
                    v-else
                    v-model="draft"
                    v-focus
                    class="mizu-datatable__editor"
                    :type="column.editType === 'numeric' ? 'number' : 'text'"
                    :aria-label="`Edit ${column.header || column.field}`"
                    @keydown.enter.stop.prevent="commitEdit(column)"
                    @keydown.esc.stop="cancelEdit"
                    @blur="commitEdit(column)"
                  />
                </template>

                <component
                  :is="column.slots.body"
                  v-else-if="column.slots.body"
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
              v-if="$slots.expansion && isExpanded(row)"
              class="mizu-datatable__expansion"
            >
              <td :colspan="columnCount">
                <slot
                  name="expansion"
                  :data="row"
                  :index="rowIndex"
                />
              </td>
            </tr>
          </template>

          <tr
            v-if="!visibleRows.length && !loading"
            class="mizu-datatable__empty"
          >
            <td :colspan="columnCount">
              <slot name="empty">
                <Icon name="search" size="1.4rem" />
                <span>{{ emptyMessage }}</span>
              </slot>
            </td>
          </tr>
        </tbody>

        <tfoot v-if="hasFooter()">
          <tr>
            <td
              v-for="column in getColumns()"
              :key="column.key"
              :class="cellClasses(column, 'tf')"
              :style="columnStyle(column)"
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

    <Paginator
      v-if="showBottomPaginator"
      class="mizu-datatable__paginator"
      :first="effectiveFirst"
      :rows="rowsState"
      :total-records="total"
      :rows-per-page-options="rowsPerPageOptions"
      @page="onPage"
    />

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
  --mizu-datatable-accent: var(--mizu-mizu);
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

.mizu-datatable--tinted {
  --mizu-datatable-accent: var(--mizu-datatable-color);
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
   Header, footer and paginator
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

.mizu-datatable__paginator {
  border-top: 1px solid var(--mizu-datatable-line);
}

.mizu-datatable__paginator--top {
  border-top: 0;
  border-bottom: 1px solid var(--mizu-datatable-line);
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

.mizu-datatable__th-content {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.mizu-datatable__cell--right .mizu-datatable__th-content {
  flex-direction: row-reverse;
}

/* ==========================================
   Sorting
   ========================================== */

.mizu-datatable__sort {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;

  padding: 0.15rem 0.4rem;
  margin: -0.15rem -0.4rem;

  border: 0;
  border-radius: 0.5rem;

  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;

  transition: background 0.2s ease;
}

.mizu-datatable__sort:hover {
  background: color-mix(in srgb, var(--mizu-text) 10%, transparent);
}

.mizu-datatable__sort:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-datatable__sort-icon {
  display: inline-flex;
  align-items: flex-start;

  color: var(--mizu-text-muted);
  opacity: 0.6;

  transition:
    color 0.2s ease,
    opacity 0.2s ease,
    transform 0.25s ease;
}

.mizu-datatable__sort:hover .mizu-datatable__sort-icon {
  opacity: 1;
}

.mizu-datatable__th--sorted .mizu-datatable__sort-icon {
  color: var(--mizu-datatable-accent);
  opacity: 1;
  filter: drop-shadow(0 0 6px var(--mizu-datatable-accent));
}

.mizu-datatable__sort-icon sup {
  font-size: 0.65rem;
  font-weight: 700;
}

/* ==========================================
   Row filters
   ========================================== */

.mizu-datatable__filter-row th {
  top: auto;
  padding-block: 0.35rem;
  font-weight: 400;
}

.mizu-datatable__filter-input {
  width: 100%;
  min-width: 6rem;
  height: var(--mizu-control-height-sm);
  padding: 0 0.6rem;
  box-sizing: border-box;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: color-mix(in srgb, var(--mizu-text) 5%, transparent);
  color: inherit;
  font: inherit;
}

.mizu-datatable__filter-input::placeholder {
  color: var(--mizu-placeholder);
  opacity: 1;
}

.mizu-datatable__filter-input:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

/* ==========================================
   Resizing, reordering, frozen columns
   ========================================== */

.mizu-datatable__resizer {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  z-index: 2;
  width: 7px;
  cursor: col-resize;
  touch-action: none;
}

.mizu-datatable__resizer::after {
  content: '';
  position: absolute;
  top: 25%;
  bottom: 25%;
  left: 3px;
  width: 1px;
  background: var(--mizu-datatable-line);
  transition: background 0.15s ease, box-shadow 0.15s ease;
}

.mizu-datatable__resizer:hover::after,
.mizu-datatable__resizer:focus-visible::after {
  top: 15%;
  bottom: 15%;
  width: 2px;
  background: var(--mizu-gradient);
  box-shadow: var(--mizu-glow);
}

.mizu-datatable__resizer:focus-visible {
  outline: none;
}

.mizu-datatable__th--reorderable {
  cursor: grab;
}

.mizu-datatable__th--dragging {
  opacity: 0.45;
}

.mizu-datatable__table th.mizu-datatable__th--drop {
  box-shadow: inset 3px 0 0 var(--mizu-focus);
}

.mizu-datatable__table .mizu-datatable__frozen {
  position: sticky;
  z-index: 1;
  background: var(--mizu-datatable-head-bg);
  -webkit-backdrop-filter: blur(var(--mizu-glass-blur));
  backdrop-filter: blur(var(--mizu-glass-blur));
}

.mizu-datatable__table th.mizu-datatable__frozen {
  z-index: 3;
}

.mizu-datatable__table .mizu-datatable__frozen--edge {
  box-shadow: 6px 0 12px -6px color-mix(in srgb, var(--mizu-shade) 45%, transparent);
}

/* ==========================================
   Editing
   ========================================== */

.mizu-datatable__cell--editable {
  cursor: text;
}

.mizu-datatable__cell--editable:hover {
  box-shadow: inset 0 0 0 1px var(--mizu-glass-border);
}

.mizu-datatable__cell--editable:focus-visible,
.mizu-datatable__table .mizu-datatable__cell--editing {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}

.mizu-datatable__editor {
  width: 100%;
  min-width: 5rem;
  height: var(--mizu-control-height-sm);
  padding: 0 0.5rem;
  box-sizing: border-box;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: color-mix(in srgb, var(--mizu-text) 8%, transparent);
  color: inherit;
  font: inherit;
}

.mizu-datatable__editor:focus {
  outline: none;
}

/* ==========================================
   Row groups
   ========================================== */

.mizu-datatable__table tbody tr.mizu-datatable__group td {
  background: color-mix(in srgb, var(--mizu-text) 7%, transparent);
  border-left: 3px solid var(--mizu-focus);
}

.mizu-datatable__group-count {
  margin-left: 0.5rem;
  padding: 0.05rem 0.55rem;
  border-radius: 999px;
  background: var(--mizu-gradient);
  color: var(--mizu-white);
  font-size: 0.75rem;
  font-weight: 700;
}

/* ==========================================
   Row styles
   ========================================== */

.mizu-datatable--striped tbody tr:nth-child(even) {
  background: var(--mizu-datatable-stripe);
}

.mizu-datatable__table tbody tr {
  transition: background 0.2s ease, box-shadow 0.2s ease;
}

.mizu-datatable--hover tbody tr:not(.mizu-datatable__empty):not(.mizu-datatable__expansion):hover {
  background: var(--mizu-datatable-hover);
}

.mizu-datatable__row--selectable {
  cursor: pointer;
}

.mizu-datatable__row--selectable:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}

.mizu-datatable__table tbody tr.mizu-datatable__row--selected {
  background: color-mix(
    in srgb,
    var(--mizu-datatable-accent) 22%,
    transparent
  );

  box-shadow:
    inset 3px 0 0 var(--mizu-datatable-accent),
    inset 0 0 24px color-mix(
      in srgb,
      var(--mizu-datatable-accent) 14%,
      transparent
    );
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
   Expansion
   ========================================== */

.mizu-datatable__expander {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 1.75rem;
  height: 1.75rem;
  padding: 0;

  border: 0;
  border-radius: 9999px;

  background: transparent;
  color: inherit;
  cursor: pointer;

  transition:
    background 0.2s ease,
    transform 0.25s ease;
}

.mizu-datatable__expander:hover {
  background: color-mix(in srgb, var(--mizu-text) 12%, transparent);
}

.mizu-datatable__expander:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-datatable__expander--open {
  transform: rotate(90deg);
}

.mizu-datatable__table tbody tr.mizu-datatable__expansion td {
  padding: 1rem 1.5rem;
  background: color-mix(in srgb, var(--mizu-text) 5%, transparent);
  box-shadow: inset 3px 0 0 var(--mizu-datatable-accent);
}

/* ==========================================
   Empty and loading
   ========================================== */

.mizu-datatable__table .mizu-datatable__empty td {
  padding-block: 2.5rem;
  text-align: center;
  color: var(--mizu-text-muted);
}

.mizu-datatable__empty td > * {
  vertical-align: middle;
}

.mizu-datatable__empty td span {
  margin-left: 0.5rem;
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

@media (prefers-reduced-motion: reduce) {
  .mizu-datatable__table tbody tr,
  .mizu-datatable__sort,
  .mizu-datatable__sort-icon,
  .mizu-datatable__expander {
    transition: none;
  }
}
</style>
