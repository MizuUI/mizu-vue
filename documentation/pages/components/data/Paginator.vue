<script setup>
import { reactive } from 'vue'
import { Paginator } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - Paginator Documentation
   ========================================== */

const basic = reactive({ first: 0, rows: 10 })
const options = reactive({ first: 40, rows: 10 })
const compact = reactive({ first: 0, rows: 25 })

const basicCode = `<Paginator
  v-model:first="first"
  :rows="10"
  :total-records="120"
/>`

const optionsCode = `<Paginator
  v-model:first="first"
  v-model:rows="rows"
  :total-records="120"
  :rows-per-page-options="[10, 20, 50]"
/>`

const compactCode = `<Paginator
  v-model:first="first"
  :rows="25"
  :total-records="120"
  :show-first-last="false"
  :page-link-size="3"
  current-page-report-template="Page {currentPage} of {totalPages}"
/>`
</script>

<template>
  <Documentation title="Paginator">
    <template #description>
      <p>
        Page navigation for lists and tables. DataTable uses it
        for its <code>paginator</code> option, and it can be used
        on its own.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic</h3>

          <p>
            <code>first</code> is the zero-based index of the first
            record on the page.
          </p>
        </div>

        <div class="docs-preview docs-paginator-preview">
          <Paginator
            v-model:first="basic.first"
            :rows="basic.rows"
            :total-records="120"
          />
        </div>

        <pre class="docs-paginator-code"><code>{{ basicCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Rows per Page</h3>
        </div>

        <div class="docs-preview docs-paginator-preview">
          <Paginator
            v-model:first="options.first"
            v-model:rows="options.rows"
            :total-records="120"
            :rows-per-page-options="[10, 20, 50]"
          />
        </div>

        <pre class="docs-paginator-code"><code>{{ optionsCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Compact</h3>

          <p>
            Hide the first and last buttons, shorten the page links
            and customise the report.
          </p>
        </div>

        <div class="docs-preview docs-paginator-preview">
          <Paginator
            v-model:first="compact.first"
            :rows="compact.rows"
            :total-records="120"
            :show-first-last="false"
            :page-link-size="3"
            current-page-report-template="Page {currentPage} of {totalPages}"
          />
        </div>

        <pre class="docs-paginator-code"><code>{{ compactCode }}</code></pre>
      </section>
    </template>

    <template #api>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr><td>first (v-model)</td><td>Number</td><td>0</td><td>Index of the first record on the page</td></tr>
              <tr><td>rows (v-model)</td><td>Number</td><td>10</td><td>Records per page</td></tr>
              <tr><td>totalRecords</td><td>Number</td><td>0</td><td>Total number of records</td></tr>
              <tr><td>rowsPerPageOptions</td><td>Array</td><td>[]</td><td>Shows a rows-per-page selector</td></tr>
              <tr><td>pageLinkSize</td><td>Number</td><td>5</td><td>Number of page buttons</td></tr>
              <tr><td>showFirstLast</td><td>Boolean</td><td>true</td><td>Show first and last buttons</td></tr>
              <tr><td>showCurrentPageReport</td><td>Boolean</td><td>true</td><td>Show the summary text</td></tr>
              <tr><td>currentPageReportTemplate</td><td>String</td><td>{first}–{last} of {totalRecords}</td><td>Also supports {currentPage} and {totalPages}</td></tr>
              <tr><td>ariaLabel</td><td>String</td><td>Pagination</td><td>Accessible name of the navigation</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Events</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Payload</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr><td>page</td><td>{ first, rows, page, pageCount }</td><td>The page or rows per page changed</td></tr>
              <tr><td>update:first</td><td>Number</td><td>New first index</td></tr>
              <tr><td>update:rows</td><td>Number</td><td>New rows per page</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Accessibility</h3>

          <p>
            Paginator is a <code>nav</code> landmark. Every button has an
            accessible name, the current page has
            <code>aria-current="page"</code>, and the summary is announced
            politely when it changes.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-paginator-preview {
  flex-direction: column;
  align-items: stretch;
}

.docs-paginator-code {
  margin: 0;
  padding: 1rem 1.25rem;
  overflow-x: auto;
  box-sizing: border-box;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text);
  font-size: 0.8125rem;
}
</style>
