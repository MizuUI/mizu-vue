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
