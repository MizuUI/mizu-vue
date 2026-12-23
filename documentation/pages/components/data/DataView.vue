<script setup>
import { reactive, ref } from 'vue'
import { DataView, Button, Input, Tag } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - DataView Documentation
   ========================================== */

const categories = ['Compute', 'Storage', 'Network', 'Security']

const products = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  name: `Service ${index + 1}`,
  category: categories[index % categories.length],
  price: 10 + ((index * 37) % 90),
  stock: index % 5 === 0 ? 'Out of stock' : 'In stock',
}))

const layout = ref('grid')
const search = ref('')
const sortOrder = ref(1)
const page = reactive({ first: 0, rows: 6 })
const loading = ref(false)

function toggleSort() {
  sortOrder.value = sortOrder.value === 1 ? -1 : 1
}

const basicCode = `<DataView :value="products" data-key="id">
  <template #list="{ data }">
    <strong>{{ data.name }}</strong>
    <span>{{ data.category }}</span>
  </template>
</DataView>`

const layoutCode = `<DataView :value="products" :layout="layout" paginator :rows="6">
  <template #list="{ data }">...</template>
  <template #grid="{ data }">...</template>
</DataView>`

const stripedCode = `<DataView :value="products" layout="list" striped>
  <template #list="{ data }">...</template>
</DataView>`

const searchCode = `<DataView
  :value="products"
  :filter-value="search"
  :filter-fields="['name', 'category']"
  sort-field="price"
  :sort-order="sortOrder"
/>`

const emptyCode = `<DataView :value="[]" empty-message="Nothing here yet" />`
</script>

<template>
  <Documentation title="DataView">
    <template #description>
      <p>
        A glass list or grid of cards for any data. You provide the card
        content; DataView adds layout, searching, sorting and paging.
        Use <a href="#/components/data-table">DataTable</a> when the data
        is tabular.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic</h3>

          <p>
            The <code>list</code> slot renders each item inside a card.
          </p>
        </div>

        <div class="docs-preview docs-dataview-preview">
          <DataView :value="products.slice(0, 3)" data-key="id" aria-label="Services">
            <template #list="{ data }">
              <div class="docs-dataview-row">
                <strong>{{ data.name }}</strong>
                <Tag>{{ data.category }}</Tag>
              </div>
            </template>
          </DataView>
        </div>

        <pre class="docs-dataview-code"><code>{{ basicCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>List, Grid and Paging</h3>

          <p>
            Switch <code>layout</code> between list and grid. Without a
            <code>grid</code> slot the grid reuses the <code>list</code>
            slot.
          </p>
        </div>

        <div class="docs-preview docs-dataview-preview">
          <DataView
            :value="products"
            data-key="id"
            :layout="layout"
            paginator
            :rows="page.rows"
            :first="page.first"
            :rows-per-page-options="[6, 9, 12]"
            @update:first="page.first = $event"
            @update:rows="page.rows = $event"
          >
            <template #header>
              <div class="docs-dataview-toolbar">
                <span>{{ products.length }} services</span>

                <div class="docs-dataview-toolbar__buttons">
                  <Button
                    :variant="layout === 'list' ? 'solid' : 'glass'"
                    size="sm"
                    @click="layout = 'list'"
                  >
                    List
                  </Button>

                  <Button
                    :variant="layout === 'grid' ? 'solid' : 'glass'"
                    size="sm"
                    @click="layout = 'grid'"
                  >
                    Grid
                  </Button>
                </div>
              </div>
            </template>

            <template #list="{ data }">
              <div class="docs-dataview-row">
                <div>
                  <strong>{{ data.name }}</strong>
                  <div class="docs-dataview-muted">{{ data.category }}</div>
                </div>

                <span class="docs-dataview-price">£{{ data.price }}</span>
              </div>
            </template>

            <template #grid="{ data }">
              <div class="docs-dataview-card">
                <Tag>{{ data.category }}</Tag>
                <strong>{{ data.name }}</strong>
                <span class="docs-dataview-price">£{{ data.price }}</span>
                <span class="docs-dataview-muted">{{ data.stock }}</span>
              </div>
            </template>
          </DataView>
        </div>

        <pre class="docs-dataview-code"><code>{{ layoutCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Search and Sort</h3>

          <p>
            Pass your own search text with <code>filter-value</code> and
            the fields to match with <code>filter-fields</code>.
          </p>
        </div>

        <div class="docs-preview docs-dataview-preview">
          <DataView
            :value="products"
            data-key="id"
            layout="list"
            :filter-value="search"
            :filter-fields="['name', 'category']"
            sort-field="price"
            :sort-order="sortOrder"
            paginator
            :rows="4"
          >
            <template #header>
              <div class="docs-dataview-toolbar">
                <div class="docs-dataview-search">
                  <Input v-model="search" icon="search" placeholder="Search..." />
                </div>

                <Button variant="glass" size="sm" @click="toggleSort">
                  Price {{ sortOrder === 1 ? '↑' : '↓' }}
                </Button>
              </div>
            </template>

            <template #list="{ data }">
              <div class="docs-dataview-row">
                <div>
                  <strong>{{ data.name }}</strong>
                  <div class="docs-dataview-muted">{{ data.category }}</div>
                </div>

                <span class="docs-dataview-price">£{{ data.price }}</span>
              </div>
            </template>
          </DataView>
        </div>

        <pre class="docs-dataview-code"><code>{{ searchCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Striped</h3>

          <p>
            Add <code>striped</code> to alternate the background of
            every other item, in both list and grid layouts.
          </p>
        </div>

        <div class="docs-preview docs-dataview-preview">
          <DataView :value="products.slice(0, 5)" data-key="id" layout="list" striped>
            <template #list="{ data }">
              <div class="docs-dataview-row">
                <div>
                  <strong>{{ data.name }}</strong>
                  <div class="docs-dataview-muted">{{ data.category }}</div>
                </div>

                <span class="docs-dataview-price">£{{ data.price }}</span>
              </div>
            </template>
          </DataView>
        </div>

        <pre class="docs-dataview-code"><code>{{ stripedCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Empty and Loading</h3>
        </div>

        <div class="docs-preview docs-dataview-preview">
          <DataView :value="[]" empty-message="Nothing here yet" />

          <DataView :value="products.slice(0, 2)" :loading="loading">
            <template #list="{ data }">{{ data.name }}</template>
          </DataView>

          <div>
            <Button variant="glass" size="sm" @click="loading = !loading">
              Toggle loading
            </Button>
          </div>
        </div>

        <pre class="docs-dataview-code"><code>{{ emptyCode }}</code></pre>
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
              <tr><td>value</td><td>Array</td><td>[]</td><td>Items to display</td></tr>
              <tr><td>layout</td><td>String</td><td>list</td><td>list or grid</td></tr>
              <tr><td>striped</td><td>Boolean</td><td>false</td><td>Alternate item backgrounds</td></tr>
              <tr><td>dataKey</td><td>String</td><td></td><td>Field that uniquely identifies an item</td></tr>
              <tr><td>gridMinWidth</td><td>String</td><td>15rem</td><td>Minimum card width in the grid layout</td></tr>
              <tr><td>sortField</td><td>String</td><td></td><td>Field to sort by</td></tr>
              <tr><td>sortOrder</td><td>Number</td><td>1</td><td>1 ascending, -1 descending</td></tr>
              <tr><td>filterValue</td><td>String</td><td></td><td>Search text</td></tr>
              <tr><td>filterFields</td><td>Array</td><td>[]</td><td>Fields matched by the search text</td></tr>
              <tr><td>paginator</td><td>Boolean</td><td>false</td><td>Show a paginator</td></tr>
              <tr><td>rows (v-model)</td><td>Number</td><td>6</td><td>Items per page</td></tr>
              <tr><td>first (v-model)</td><td>Number</td><td>0</td><td>Index of the first item on the page</td></tr>
              <tr><td>rowsPerPageOptions</td><td>Array</td><td>[]</td><td>Shows a rows-per-page selector</td></tr>
              <tr><td>loading</td><td>Boolean</td><td>false</td><td>Show the loading overlay</td></tr>
              <tr><td>emptyMessage</td><td>String</td><td>No results found</td><td>Message when nothing matches</td></tr>
              <tr><td>ariaLabel</td><td>String</td><td></td><td>Accessible name of the list</td></tr>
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
              <tr><td>update:first / update:rows</td><td>Number</td><td>v-model updates</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Slots</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Scope</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr><td>list</td><td>data, index</td><td>Card content (also used for grid when there is no grid slot)</td></tr>
              <tr><td>grid</td><td>data, index</td><td>Card content for the grid layout</td></tr>
              <tr><td>header / footer</td><td></td><td>Content above and below the cards</td></tr>
              <tr><td>empty</td><td></td><td>Content when there are no items</td></tr>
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
            Items are rendered as a native list, so screen readers announce
            the item count. Name it with <code>aria-label</code>. Make any
            interactive content in your cards (links, buttons) keyboard
            accessible yourself. While loading, <code>aria-busy</code> is
            set and the overlay has <code>role="status"</code>.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-dataview-preview {
  flex-direction: column;
  align-items: stretch;
}

.docs-dataview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.docs-dataview-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
}

.docs-dataview-muted {
  opacity: 0.65;
  font-size: 0.875rem;
}

.docs-dataview-price {
  font-weight: 700;
}

.docs-dataview-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.docs-dataview-toolbar__buttons {
  display: flex;
  gap: 0.5rem;
}

.docs-dataview-search {
  flex: 1 1 14rem;
  max-width: 22rem;
}

.docs-dataview-code {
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
