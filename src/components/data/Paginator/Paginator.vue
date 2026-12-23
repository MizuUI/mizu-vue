<script setup>
import { computed } from 'vue'

import Icon from '../../media/Icon/Icon.vue'
import Select from '../../form/Select/Select.vue'

/* ==========================================
   MizuUI - Paginator

   Page navigation for lists and tables.
   `first` is the zero-based index of the
   first record on the current page.
   ========================================== */

const props = defineProps({
  first: {
    type: Number,
    default: 0,
  },

  rows: {
    type: Number,
    default: 10,
  },

  totalRecords: {
    type: Number,
    default: 0,
  },

  rowsPerPageOptions: {
    type: Array,
    default: () => [],
  },

  pageLinkSize: {
    type: Number,
    default: 5,
  },

  showFirstLast: {
    type: Boolean,
    default: true,
  },

  showCurrentPageReport: {
    type: Boolean,
    default: true,
  },

  currentPageReportTemplate: {
    type: String,
    default: '{first}–{last} of {totalRecords}',
  },

  ariaLabel: {
    type: String,
    default: 'Pagination',
  },
})

const emit = defineEmits([
  'update:first',
  'update:rows',
  'page',
])

/* ==========================================
   Page maths
   ========================================== */

const pageCount = computed(() =>
  Math.max(1, Math.ceil(props.totalRecords / props.rows))
)

const currentPage = computed(() =>
  Math.min(Math.floor(props.first / props.rows), pageCount.value - 1)
)

const pages = computed(() => {
  const size = Math.min(props.pageLinkSize, pageCount.value)

  let start = Math.max(0, currentPage.value - Math.floor(size / 2))
  const end = Math.min(pageCount.value, start + size)

  start = Math.max(0, end - size)

  return Array.from({ length: end - start }, (_, index) => start + index)
})

const report = computed(() => {
  const first = props.totalRecords ? props.first + 1 : 0
  const last = Math.min(props.first + props.rows, props.totalRecords)

  return props.currentPageReportTemplate
    .replace('{first}', first)
    .replace('{last}', last)
    .replace('{totalRecords}', props.totalRecords)
    .replace('{currentPage}', currentPage.value + 1)
    .replace('{totalPages}', pageCount.value)
})

/* ==========================================
   Actions
   ========================================== */

function goTo(page) {
  const target = Math.min(Math.max(page, 0), pageCount.value - 1)

  if (target === currentPage.value) return

  const first = target * props.rows

  emit('update:first', first)

  emit('page', {
    first,
    rows: props.rows,
    page: target,
    pageCount: pageCount.value,
  })
}

function changeRows(rows) {
  if (rows === props.rows) return

  emit('update:rows', rows)
  emit('update:first', 0)

  emit('page', {
    first: 0,
    rows,
    page: 0,
    pageCount: Math.max(1, Math.ceil(props.totalRecords / rows)),
  })
}
</script>

<template>
  <nav
    class="mizu-paginator"
    :aria-label="ariaLabel"
  >
    <span
      v-if="showCurrentPageReport"
      class="mizu-paginator__report"
      aria-live="polite"
    >
      {{ report }}
    </span>

    <div class="mizu-paginator__pages">
      <button
        v-if="showFirstLast"
        type="button"
        class="mizu-paginator__button"
        aria-label="First page"
        :disabled="currentPage === 0"
        @click="goTo(0)"
      >
        <Icon name="angle-double-left" size="1rem" />
      </button>

      <button
        type="button"
        class="mizu-paginator__button"
        aria-label="Previous page"
        :disabled="currentPage === 0"
        @click="goTo(currentPage - 1)"
      >
        <Icon name="angle-left" size="1rem" />
      </button>

      <button
        v-for="page in pages"
        :key="page"
        type="button"
        class="mizu-paginator__button mizu-paginator__page"
        :class="{ 'mizu-paginator__page--active': page === currentPage }"
        :aria-label="`Page ${page + 1}`"
        :aria-current="page === currentPage ? 'page' : undefined"
        @click="goTo(page)"
      >
        {{ page + 1 }}
      </button>

      <button
        type="button"
        class="mizu-paginator__button"
        aria-label="Next page"
        :disabled="currentPage >= pageCount - 1"
        @click="goTo(currentPage + 1)"
      >
        <Icon name="angle-right" size="1rem" />
      </button>

      <button
        v-if="showFirstLast"
        type="button"
        class="mizu-paginator__button"
        aria-label="Last page"
        :disabled="currentPage >= pageCount - 1"
        @click="goTo(pageCount - 1)"
      >
        <Icon name="angle-double-right" size="1rem" />
      </button>
    </div>

    <div
      v-if="rowsPerPageOptions.length"
      class="mizu-paginator__rows"
    >
      <span>Rows</span>

      <Select
        :model-value="rows"
        :options="rowsPerPageOptions"
        aria-label="Rows per page"
        @update:model-value="changeRows"
      />
    </div>
  </nav>
</template>

<style scoped>
/* ==========================================
   MizuUI - Paginator
   ========================================== */

.mizu-paginator {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;

  padding: 0.6rem 1rem;

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-font-size-md);
  color: var(--mizu-text);
}

.mizu-paginator__report {
  color: var(--mizu-text-muted);
  font-variant-numeric: tabular-nums;
}

.mizu-paginator__pages {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;

  padding: 0.25rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 9999px;

  background: color-mix(in srgb, var(--mizu-text) 5%, transparent);
}

.mizu-paginator__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 2rem;
  height: 2rem;
  padding: 0 0.5rem;

  border: 0;
  border-radius: 9999px;

  background: transparent;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;

  cursor: pointer;

  transition:
    background 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.mizu-paginator__button:hover:not(:disabled) {
  background: color-mix(in srgb, var(--mizu-text) 10%, transparent);
}

.mizu-paginator__button:active:not(:disabled) {
  transform: scale(0.94);
}

.mizu-paginator__button:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-paginator__button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.mizu-paginator__page--active {
  background: var(--mizu-gradient);
  background-origin: border-box;
  color: var(--mizu-white);
  font-weight: 600;

  box-shadow: 0 2px 14px var(--mizu-glow);
}

.mizu-paginator__page--active:hover:not(:disabled) {
  background: var(--mizu-gradient);
  background-origin: border-box;
}

.mizu-paginator__rows {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  color: var(--mizu-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .mizu-paginator__button {
    transition: none;
  }

  .mizu-paginator__button:active:not(:disabled) {
    transform: none;
  }
}
</style>
