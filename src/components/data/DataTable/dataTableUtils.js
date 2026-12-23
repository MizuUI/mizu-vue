/* ==========================================
   MizuUI - DataTable helpers

   Pure functions for field access, sorting,
   filtering and CSV export.
   ========================================== */

export const MATCH_MODES = {
  text: [
    { label: 'Contains', value: 'contains' },
    { label: 'Does not contain', value: 'notContains' },
    { label: 'Starts with', value: 'startsWith' },
    { label: 'Ends with', value: 'endsWith' },
    { label: 'Equals', value: 'equals' },
    { label: 'Does not equal', value: 'notEquals' },
  ],

  numeric: [
    { label: 'Equals', value: 'equals' },
    { label: 'Does not equal', value: 'notEquals' },
    { label: 'Greater than', value: 'gt' },
    { label: 'Greater or equal', value: 'gte' },
    { label: 'Less than', value: 'lt' },
    { label: 'Less or equal', value: 'lte' },
  ],

  select: [
    { label: 'Equals', value: 'equals' },
    { label: 'Does not equal', value: 'notEquals' },
  ],
}

export function resolveField(row, field) {
  if (!field) return undefined

  return String(field)
    .split('.')
    .reduce((value, key) => value?.[key], row)
}

export function isEmpty(value) {
  return (
    value === null ||
    value === undefined ||
    value === '' ||
    (Array.isArray(value) && value.length === 0)
  )
}

/* ==========================================
   Sorting
   ========================================== */

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
})

function compareValues(a, b) {
  if (isEmpty(a) && isEmpty(b)) return 0
  if (isEmpty(a)) return 1
  if (isEmpty(b)) return -1

  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }

  if (a instanceof Date && b instanceof Date) {
    return a - b
  }

  return collator.compare(String(a), String(b))
}

// meta: [{ field, order }] where order is 1 or -1.
export function sortRows(rows, meta) {
  if (!meta.length) return rows

  return rows
    .map((row, index) => ({ row, index }))
    .sort((left, right) => {
      for (const { field, order } of meta) {
        const a = resolveField(left.row, field)
        const b = resolveField(right.row, field)

        // Empty values stay last in both directions
        if (isEmpty(a) !== isEmpty(b)) return isEmpty(a) ? 1 : -1

        const result = compareValues(a, b)

        if (result !== 0) return result * order
      }

      // Keep the sort stable for equal rows.
      return left.index - right.index
    })
    .map((entry) => entry.row)
}

/* ==========================================
   Filtering
   ========================================== */

function toComparable(value) {
  if (value instanceof Date) return value.getTime()

  return value
}

export function matches(value, filter, matchMode) {
  if (isEmpty(filter)) return true

  const cell = toComparable(value)
  const target = toComparable(filter)

  if (Array.isArray(filter)) {
    return filter.includes(value)
  }

  const numericMode = ['gt', 'gte', 'lt', 'lte'].includes(matchMode)

  // Empty cells never satisfy a numeric comparison
  if (numericMode && isEmpty(cell)) return false

  switch (matchMode) {
    case 'equals':
      if (isEmpty(cell)) return false

      return typeof cell === 'number' || typeof target === 'number'
        ? Number(cell) === Number(target)
        : String(cell).toLowerCase() === String(target).toLowerCase()

    case 'notEquals':
      return !matches(value, filter, 'equals')

    case 'gt':
      return Number(cell) > Number(target)

    case 'gte':
      return Number(cell) >= Number(target)

    case 'lt':
      return Number(cell) < Number(target)

    case 'lte':
      return Number(cell) <= Number(target)

    case 'startsWith':
      return String(cell ?? '').toLowerCase().startsWith(String(target).toLowerCase())

    case 'endsWith':
      return String(cell ?? '').toLowerCase().endsWith(String(target).toLowerCase())

    case 'notContains':
      return !String(cell ?? '').toLowerCase().includes(String(target).toLowerCase())

    case 'contains':
    default:
      return String(cell ?? '').toLowerCase().includes(String(target).toLowerCase())
  }
}

/*
  filters: { global: { value, matchMode }, [field]: { value, matchMode } }
  Column filters combine with AND. The global filter matches when any
  of globalFields contains the text.
*/
export function filterRows(rows, filters, globalFields) {
  const entries = Object.entries(filters || {}).filter(
    ([key, filter]) => key !== 'global' && !isEmpty(filter?.value)
  )

  const global = filters?.global
  const hasGlobal = !isEmpty(global?.value) && globalFields.length

  if (!entries.length && !hasGlobal) return rows

  return rows.filter((row) => {
    for (const [field, filter] of entries) {
      if (!matches(resolveField(row, field), filter.value, filter.matchMode)) {
        return false
      }
    }

    if (hasGlobal) {
      return globalFields.some((field) =>
        matches(
          resolveField(row, field),
          global.value,
          global.matchMode || 'contains'
        )
      )
    }

    return true
  })
}

export function defaultMatchMode(dataType) {
  return dataType === 'numeric' || dataType === 'select'
    ? 'equals'
    : 'contains'
}

/* ==========================================
   CSV export
   ========================================== */

function csvCell(value) {
  const text = isEmpty(value) ? '' : String(value)

  return /[",\n\r]/.test(text)
    ? `"${text.replace(/"/g, '""')}"`
    : text
}

export function toCSV(rows, columns) {
  const header = columns.map((column) => csvCell(column.header || column.field))

  const lines = rows.map((row) =>
    columns
      .map((column) => csvCell(resolveField(row, column.field)))
      .join(',')
  )

  return [header.join(','), ...lines].join('\n')
}
