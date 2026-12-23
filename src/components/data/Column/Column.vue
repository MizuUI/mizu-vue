<script setup>
/* ==========================================
   MizuUI - Column

   Describes one DataTable column. It renders
   nothing itself: DataTable reads its props
   and slots (header, body, footer).
   ========================================== */

defineProps({
  field: {
    type: String,
    default: '',
  },

  header: {
    type: String,
    default: '',
  },

  footer: {
    type: String,
    default: '',
  },

  align: {
    type: String,
    default: 'left',
    validator: (value) =>
      ['left', 'center', 'right'].includes(value),
  },

  width: {
    type: String,
    default: '',
  },

  sortable: {
    type: Boolean,
    default: false,
  },

  // Sort by another field, for example when the cell is formatted.
  sortField: {
    type: String,
    default: '',
  },

  filter: {
    type: Boolean,
    default: false,
  },

  // Filter on another field. Defaults to `field`.
  filterField: {
    type: String,
    default: '',
  },

  dataType: {
    type: String,
    default: 'text',
    validator: (value) =>
      ['text', 'numeric', 'select'].includes(value),
  },

  filterMatchMode: {
    type: String,
    default: '',
  },

  // Options for dataType="select": strings or { label, value }.
  filterOptions: {
    type: Array,
    default: () => [],
  },

  // Renders a selection checkbox (or radio) column.
  selection: {
    type: Boolean,
    default: false,
  },

  // Renders the row expansion toggle.
  expander: {
    type: Boolean,
    default: false,
  },

  exportable: {
    type: Boolean,
    default: true,
  },

  // Opt out of DataTable's resizableColumns.
  resizable: {
    type: Boolean,
    default: true,
  },

  // Opt out of DataTable's reorderableColumns.
  reorderable: {
    type: Boolean,
    default: true,
  },

  // Pins the column to the left while scrolling horizontally.
  // Frozen columns should be the first columns.
  frozen: {
    type: Boolean,
    default: false,
  },

  // Cell editing (DataTable editMode="cell").
  editable: {
    type: Boolean,
    default: false,
  },

  editType: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'numeric', 'select'].includes(value),
  },

  editOptions: {
    type: Array,
    default: () => [],
  },

  headerClass: {
    type: [String, Array, Object],
    default: '',
  },

  bodyClass: {
    type: [String, Array, Object],
    default: '',
  },

  footerClass: {
    type: [String, Array, Object],
    default: '',
  },
})
</script>

<template>
  <!-- Configuration only; DataTable renders the cells. -->
</template>
