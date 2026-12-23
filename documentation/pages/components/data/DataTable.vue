<script setup>
import { computed, reactive, ref } from 'vue'
import { DataTable, Column, Tag, Button, Input } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - DataTable Documentation
   ========================================== */

const names = [
  'Azure SQL', 'Databricks', 'SharePoint', 'Power BI', 'Fabric', 'Teams',
  'Key Vault', 'Service Bus', 'Event Hub', 'Data Factory', 'Synapse', 'Purview',
]

const owners = ['Platform', 'Data', 'Workplace', 'Analytics', 'Security']
const statuses = ['Healthy', 'Degraded', 'Offline']

// Deterministic sample data so the examples are stable.
const services = Array.from({ length: 36 }, (_, index) => ({
  id: index + 1,
  name: `${names[index % names.length]} ${Math.floor(index / names.length) + 1}`,
  owner: owners[(index * 3) % owners.length],
  status: statuses[index % 7 === 0 ? 2 : index % 4 === 0 ? 1 : 0],
  cost: Math.round(((index * 977) % 4200) * 100) / 100 + 20,
}))

const few = services.slice(0, 6)

const nested = [
  { id: 1, name: 'Azure SQL', owner: { team: 'Platform', lead: 'Aiko' } },
  { id: 2, name: 'Databricks', owner: { team: 'Data', lead: 'Ren' } },
]

const statusColours = {
  Healthy: 'green',
  Degraded: 'amber',
  Offline: 'red',
}

const colours = ['mizu', 'blue', 'green', 'purple', 'amber']

const currency = (value) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(value)

const total = currency(
  few.reduce((sum, service) => sum + service.cost, 0)
)

/* ==========================================
   Interactive state
   ========================================== */

const loading = ref(true)

const showcaseFilters = ref({
  global: { value: null, matchMode: 'contains' },
})

const showcaseSelection = ref([])
const showcaseExpanded = ref([])
const showcase = ref(null)

const menuFilters = ref({
  name: { value: null, matchMode: 'contains' },
  status: { value: null, matchMode: 'equals' },
  cost: { value: null, matchMode: 'gte' },
})

const rowFilters = ref({
  name: { value: null, matchMode: 'contains' },
  owner: { value: null, matchMode: 'equals' },
})

const singleSelection = ref(null)
const multiSelection = ref([])
const expanded = ref([])
const sortField = ref('cost')
const sortOrder = ref(-1)
const multiSort = ref([
  { field: 'owner', order: 1 },
  { field: 'cost', order: -1 },
])

const page = reactive({ first: 0, rows: 5 })

const lazyRows = ref([])
const lazyTotal = ref(0)
const lazyLoading = ref(false)
const lazyState = reactive({ first: 0, rows: 5 })

function loadLazy(event = lazyState) {
  lazyLoading.value = true

  // Simulates a server round trip.
  setTimeout(() => {
    lazyState.first = event.first
    lazyState.rows = event.rows
    lazyTotal.value = services.length
    lazyRows.value = services.slice(event.first, event.first + event.rows)
    lazyLoading.value = false
  }, 600)
}

loadLazy()

const statusOptions = statuses
const ownerOptions = owners

const selectedCost = computed(() =>
  currency(
    multiSelection.value.reduce((sum, service) => sum + service.cost, 0)
  )
)

/* ==========================================
   Code Samples
   ========================================== */

const basicCode = `<DataTable :value="services" data-key="id">
  <Column field="name" header="Service" />
  <Column field="owner" header="Owner" />
  <Column field="status" header="Status" />
</DataTable>`

const stripedCode = `<DataTable :value="services" data-key="id" striped gridlines>
  <Column field="name" header="Service" />
  <Column field="owner" header="Owner" />
</DataTable>`

const sizeCode = `<DataTable :value="services" size="sm" />
<DataTable :value="services" size="md" />
<DataTable :value="services" size="lg" />`

const bodyCode = `<DataTable :value="services" data-key="id">
  <Column field="name" header="Service" />

  <Column field="status" header="Status">
    <template #body="{ value }">
      <Tag :color="statusColours[value]">{{ value }}</Tag>
    </template>
  </Column>

  <Column field="cost" header="Cost" align="right">
    <template #body="{ value }">{{ currency(value) }}</template>
    <template #footer>{{ total }}</template>
  </Column>
</DataTable>`

const nestedCode = `<Column field="owner.team" header="Team" />`

const editable = ref(few.map((row) => ({ ...row })))

function onEdit({ data, field, newValue }) {
  data[field] = newValue
}

const resizeCode = `<DataTable :value="services" resizable-columns reorderable-columns>
  <Column field="name" header="Service" />
  <Column field="owner" header="Owner" />
  <Column field="cost" header="Cost" />
</DataTable>

// Opt a column out
<Column field="id" header="ID" :resizable="false" :reorderable="false" />`

const frozenCode = `<DataTable :value="services" scroll-height="14rem">
  <Column field="name" header="Service" frozen width="12rem" />
  <Column field="owner" header="Owner" width="16rem" />
  ...
</DataTable>`

const editCode = `<DataTable :value="rows" edit-mode="cell" @cell-edit-complete="onEdit">
  <Column field="name" header="Service" editable />
  <Column field="status" header="Status" editable edit-type="select" :edit-options="statuses" />
  <Column field="cost" header="Cost" editable edit-type="numeric" />
</DataTable>

function onEdit({ data, field, newValue }) {
  data[field] = newValue
}`

const groupCode = `<DataTable :value="services" group-rows-by="owner">
  <template #groupheader="{ value, count }">
    {{ value }} ({{ count }})
  </template>
  ...
</DataTable>`

const scrollCode = `<DataTable :value="services" scroll-height="14rem">
  <Column field="name" header="Service" />
</DataTable>`

const slotsCode = `<DataTable :value="services">
  <template #header>Services</template>

  <Column field="name" header="Service" />

  <template #footer>36 services</template>
</DataTable>`

const loadingCode = `<DataTable :value="[]" loading>
  <Column field="name" header="Service" />
</DataTable>

<DataTable :value="[]" empty-message="No services yet">
  <Column field="name" header="Service" />
</DataTable>`

const colourCode = `<DataTable :value="services" color="blue" striped>
  <Column field="name" header="Service" />
</DataTable>`

const sortCode = `<DataTable
  :value="services"
  v-model:sort-field="sortField"
  v-model:sort-order="sortOrder"
>
  <Column field="name" header="Service" sortable />
  <Column field="owner" header="Owner" sortable />
  <Column field="cost" header="Cost" sortable align="right" />
</DataTable>`

const multiSortCode = `<DataTable
  :value="services"
  sort-mode="multiple"
  v-model:multi-sort-meta="multiSort"
>
  <Column field="owner" header="Owner" sortable />
  <Column field="cost" header="Cost" sortable />
</DataTable>`

const pageCode = `<DataTable
  :value="services"
  paginator
  :rows="5"
  :rows-per-page-options="[5, 10, 20]"
>
  <Column field="name" header="Service" />
  <Column field="owner" header="Owner" />
</DataTable>`

const filterCode = `const filters = ref({
  name: { value: null, matchMode: 'contains' },
  status: { value: null, matchMode: 'equals' },
  cost: { value: null, matchMode: 'gte' },
})

<DataTable :value="services" v-model:filters="filters" paginator :rows="5">
  <Column field="name" header="Service" filter />
  <Column field="status" header="Status" filter data-type="select"
          :filter-options="['Healthy', 'Degraded', 'Offline']" />
  <Column field="cost" header="Cost" filter data-type="numeric" />
</DataTable>`

const rowFilterCode = `<DataTable
  :value="services"
  v-model:filters="filters"
  filter-display="row"
>
  <Column field="name" header="Service" filter />
  <Column field="owner" header="Owner" filter data-type="select"
          :filter-options="owners" />
</DataTable>`

const globalCode = `const filters = ref({
  global: { value: null, matchMode: 'contains' },
})

<Input v-model="filters.global.value" placeholder="Search..." />

<DataTable
  :value="services"
  v-model:filters="filters"
  :global-filter-fields="['name', 'owner', 'status']"
>
  ...
</DataTable>`

const singleCode = `<DataTable
  :value="services"
  v-model:selection="selected"
  selection-mode="single"
  data-key="id"
>
  <Column selection />
  <Column field="name" header="Service" />
</DataTable>`

const multipleCode = `<DataTable
  :value="services"
  v-model:selection="selected"
  selection-mode="multiple"
  data-key="id"
>
  <Column selection />
  <Column field="name" header="Service" />
</DataTable>`

const expandCode = `<DataTable
  :value="services"
  v-model:expanded-rows="expanded"
  data-key="id"
>
  <Column expander />
  <Column field="name" header="Service" />

  <template #expansion="{ data }">
    {{ data.name }} is owned by {{ data.owner }}.
  </template>
</DataTable>`

const lazyCode = `<DataTable
  :value="rows"
  lazy
  paginator
  :rows="5"
  :first="first"
  :total-records="total"
  :loading="loading"
  @page="load"
>
  <Column field="name" header="Service" />
</DataTable>`

const exportCode = `const table = ref()

<DataTable ref="table" :value="services">...</DataTable>

<Button @click="table.exportCSV({ filename: 'services' })">
  Export CSV
</Button>`

const rowClassCode = `<DataTable
  :value="services"
  :row-class="(row) => row.status === 'Offline' ? 'row-offline' : ''"
>
  <Column field="name" header="Service" />
</DataTable>`
</script>

<template>
  <Documentation title="DataTable">
    <template #description>
      <p>
        A frosted-glass data grid with sorting, filtering,
        pagination, selection, row expansion and CSV export,
        built from simple Column definitions.
      </p>

      <p>
        Everything is controlled with <code>v-model</code>, or works
        uncontrolled. Use <code>lazy</code> to let a server do the work.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Showcase</h3>

          <p>
            Search, sort, filter, select, expand and page through
            the same data, then export it.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            ref="showcase"
            v-model:filters="showcaseFilters"
            v-model:selection="showcaseSelection"
            v-model:expanded-rows="showcaseExpanded"
            :value="services"
            :global-filter-fields="['name', 'owner', 'status']"
            data-key="id"
            selection-mode="multiple"
            :select-on-row-click="false"
            paginator
            :rows="6"
            :rows-per-page-options="[6, 12, 24]"
            aria-label="Services showcase"
          >
            <template #header>
              <div class="docs-datatable-toolbar">
                <div class="docs-datatable-toolbar__search">
                  <Input
                    v-model="showcaseFilters.global.value"
                    icon="search"
                    placeholder="Search services..."
                  />
                </div>

                <span class="docs-datatable-toolbar__count">
                  {{ showcaseSelection.length }} selected
                </span>

                <Button
                  size="sm"
                  @click="showcase.exportCSV({ filename: 'services' })"
                >
                  Export CSV
                </Button>
              </div>
            </template>

            <Column expander />
            <Column selection />
            <Column field="name" header="Service" sortable filter />

            <Column field="owner" header="Owner" sortable filter
                    data-type="select" :filter-options="ownerOptions" />

            <Column field="status" header="Status" sortable filter
                    data-type="select" :filter-options="statusOptions">
              <template #body="{ value }">
                <Tag :color="statusColours[value]">{{ value }}</Tag>
              </template>
            </Column>

            <Column field="cost" header="Monthly cost" sortable filter
                    data-type="numeric" align="right">
              <template #body="{ value }">{{ currency(value) }}</template>
            </Column>

            <template #expansion="{ data }">
              <strong>{{ data.name }}</strong> is owned by
              {{ data.owner }} and costs {{ currency(data.cost) }} a month.
            </template>
          </DataTable>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic</h3>

          <p>
            Pass an array to <code>value</code> and describe
            each column with <code>Column</code>.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few" data-key="id" aria-label="Services">
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
            <Column field="status" header="Status" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ basicCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sorting</h3>

          <p>
            Add <code>sortable</code> to a column. Click a header to cycle
            ascending, descending and unsorted.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:sort-field="sortField"
            v-model:sort-order="sortOrder"
            :value="few"
            data-key="id"
          >
            <Column field="name" header="Service" sortable />
            <Column field="owner" header="Owner" sortable />
            <Column field="cost" header="Cost" sortable align="right">
              <template #body="{ value }">{{ currency(value) }}</template>
            </Column>
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ sortCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Sort</h3>

          <p>
            Set <code>sort-mode="multiple"</code>, then hold Ctrl, Cmd or
            Shift while clicking to add more sort columns.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:multi-sort-meta="multiSort"
            :value="few"
            sort-mode="multiple"
            data-key="id"
          >
            <Column field="owner" header="Owner" sortable />
            <Column field="name" header="Service" sortable />
            <Column field="cost" header="Cost" sortable align="right" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ multiSortCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Pagination</h3>

          <p>
            Enable <code>paginator</code>. The Paginator component can also
            be used on its own.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:first="page.first"
            v-model:rows="page.rows"
            :value="services"
            data-key="id"
            paginator
            :rows-per-page-options="[5, 10, 20]"
          >
            <Column field="id" header="#" width="4rem" />
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ pageCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Column Filters</h3>

          <p>
            Add <code>filter</code> to show a filter button in the header.
            Choose a match mode, enter a value and press Apply.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:filters="menuFilters"
            :value="services"
            data-key="id"
            paginator
            :rows="5"
          >
            <Column field="name" header="Service" filter sortable />

            <Column field="status" header="Status" filter
                    data-type="select" :filter-options="statusOptions">
              <template #body="{ value }">
                <Tag :color="statusColours[value]">{{ value }}</Tag>
              </template>
            </Column>

            <Column field="cost" header="Cost" filter sortable
                    data-type="numeric" filter-match-mode="gte" align="right">
              <template #body="{ value }">{{ currency(value) }}</template>
            </Column>
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ filterCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Row Filters</h3>

          <p>
            Use <code>filter-display="row"</code> to show the filters inline
            under the headers.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:filters="rowFilters"
            :value="services"
            data-key="id"
            filter-display="row"
            paginator
            :rows="5"
          >
            <Column field="name" header="Service" filter />

            <Column field="owner" header="Owner" filter
                    data-type="select" :filter-options="ownerOptions" />

            <Column field="status" header="Status" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ rowFilterCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Global Search</h3>

          <p>
            Bind your own input to <code>filters.global.value</code> and list
            the searched fields in <code>global-filter-fields</code>. The
            showcase above uses this.
          </p>
        </div>

        <pre class="docs-datatable-code"><code>{{ globalCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Single Selection</h3>

          <p>
            Click a row, or use the radio column, to select one record.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:selection="singleSelection"
            :value="few"
            data-key="id"
            selection-mode="single"
          >
            <Column selection />
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
          </DataTable>

          <span class="docs-interaction">
            Selected: {{ singleSelection?.name ?? 'none' }}
          </span>
        </div>

        <pre class="docs-datatable-code"><code>{{ singleCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Multiple Selection</h3>

          <p>
            The header checkbox selects every row on the current page.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:selection="multiSelection"
            :value="few"
            data-key="id"
            selection-mode="multiple"
          >
            <Column selection />
            <Column field="name" header="Service" />
            <Column field="cost" header="Cost" align="right">
              <template #body="{ value }">{{ currency(value) }}</template>
            </Column>
          </DataTable>

          <span class="docs-interaction">
            {{ multiSelection.length }} selected, {{ selectedCost }} a month
          </span>
        </div>

        <pre class="docs-datatable-code"><code>{{ multipleCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Row Expansion</h3>

          <p>
            Add an <code>expander</code> column and an
            <code>expansion</code> slot.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-model:expanded-rows="expanded"
            :value="few"
            data-key="id"
          >
            <Column expander />
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />

            <template #expansion="{ data }">
              {{ data.name }} is owned by {{ data.owner }} and is currently
              {{ data.status.toLowerCase() }}.
            </template>
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ expandCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Lazy (Server-side)</h3>

          <p>
            With <code>lazy</code>, DataTable does not sort, filter or page.
            Load the data yourself when <code>page</code>,
            <code>sort</code> or <code>filter</code> fires.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            :value="lazyRows"
            lazy
            paginator
            :rows="lazyState.rows"
            :first="lazyState.first"
            :total-records="lazyTotal"
            :loading="lazyLoading"
            data-key="id"
            @page="loadLazy"
          >
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ lazyCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Export</h3>

          <p>
            Call <code>exportCSV()</code> on the component. It exports the
            filtered and sorted rows, or only the selection with
            <code>{ selectionOnly: true }</code>.
          </p>
        </div>

        <pre class="docs-datatable-code"><code>{{ exportCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Striped and Gridlines</h3>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few.slice(0, 4)" data-key="id" striped gridlines>
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ stripedCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-for="size in ['sm', 'md', 'lg']"
            :key="size"
            :value="few.slice(0, 2)"
            :size="size"
          >
            <Column field="name" :header="`Service (${size})`" />
            <Column field="owner" header="Owner" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ sizeCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Custom Cells and Footers</h3>

          <p>
            Use the <code>body</code>, <code>header</code> and
            <code>footer</code> slots to render any content.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few" data-key="id">
            <Column field="name" header="Service" />

            <Column field="status" header="Status">
              <template #body="{ value }">
                <Tag :color="statusColours[value]">{{ value }}</Tag>
              </template>
            </Column>

            <Column field="cost" header="Cost" align="right">
              <template #body="{ value }">{{ currency(value) }}</template>
              <template #footer>{{ total }}</template>
            </Column>

            <Column header="Actions" align="center">
              <template #body="{ data }">
                <Button size="sm" variant="text">{{ data.name }}</Button>
              </template>
            </Column>
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ bodyCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Nested Fields</h3>

          <p>Use dot notation to read nested values.</p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="nested" data-key="id">
            <Column field="name" header="Service" />
            <Column field="owner.team" header="Team" />
            <Column field="owner.lead" header="Lead" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ nestedCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Resize and Reorder</h3>

          <p>
            Drag a header edge to resize it (or focus the handle and use
            the arrow keys). Drag a header to move the column.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few" data-key="id" resizable-columns reorderable-columns>
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
            <Column field="status" header="Status" />
            <Column field="cost" header="Cost" align="right" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ resizeCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Frozen Columns</h3>

          <p>
            A <code>frozen</code> column stays pinned to the left while the
            rest scrolls horizontally. Give frozen and wide columns a width.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few" data-key="id" scroll-height="14rem">
            <Column field="name" header="Service" frozen width="12rem" />
            <Column field="owner" header="Owner" width="22rem" />
            <Column field="status" header="Status" width="22rem" />
            <Column field="cost" header="Cost" width="22rem" align="right" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ frozenCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Cell Editing</h3>

          <p>
            Click a cell (or focus it and press Enter or F2). Enter or
            leaving the cell saves, Escape cancels. The table never changes
            your data: update it in <code>cell-edit-complete</code>.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            :value="editable"
            data-key="id"
            edit-mode="cell"
            @cell-edit-complete="onEdit"
          >
            <Column field="name" header="Service" editable />
            <Column
              field="status"
              header="Status"
              editable
              edit-type="select"
              :edit-options="statusOptions"
            />
            <Column
              field="cost"
              header="Cost"
              align="right"
              editable
              edit-type="numeric"
            />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ editCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Row Grouping</h3>

          <p>
            <code>group-rows-by</code> orders rows by a field and adds a
            header for each group. Customise it with the
            <code>groupheader</code> slot.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few" data-key="id" group-rows-by="owner">
            <template #groupheader="{ value, count }">
              <strong>{{ value }}</strong>
              <span style="margin-left: 0.5rem; opacity: 0.7">
                {{ count }} {{ count === 1 ? 'service' : 'services' }}
              </span>
            </template>

            <Column field="name" header="Service" />
            <Column field="status" header="Status" />
            <Column field="cost" header="Cost" align="right" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ groupCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Scrollable</h3>

          <p>
            Set <code>scroll-height</code> to scroll the body
            while the header stays in view.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="services" data-key="id" scroll-height="12rem">
            <Column field="name" header="Service" sortable />
            <Column field="owner" header="Owner" />
            <Column field="status" header="Status" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ scrollCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Header and Footer</h3>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="few.slice(0, 3)" data-key="id">
            <template #header>Services</template>

            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />

            <template #footer>{{ services.length }} services in total</template>
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ slotsCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Loading and Empty</h3>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <Button size="sm" @click="loading = !loading">
            Toggle loading
          </Button>

          <DataTable :value="loading ? [] : few.slice(0, 2)" :loading="loading">
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
          </DataTable>

          <DataTable :value="[]" empty-message="No services yet">
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ loadingCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>Colours tint the glass without hiding it.</p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            v-for="colour in colours"
            :key="colour"
            :value="few.slice(0, 3)"
            :color="colour"
            selection-mode="single"
            :selection="few[1]"
            data-key="id"
            striped
          >
            <Column field="name" :header="colour" sortable />
            <Column field="owner" header="Owner" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ colourCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Row Classes</h3>

          <p>Pass a string or a function that returns a class name.</p>
        </div>

        <pre class="docs-datatable-code"><code>{{ rowClassCode }}</code></pre>
      </section>
    </template>

    <template #api>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>DataTable Properties</h3>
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
              <tr><td>value</td><td>Array</td><td>[]</td><td>Records to display</td></tr>
              <tr><td>dataKey</td><td>String</td><td></td><td>Field (dot notation allowed) that uniquely identifies a row</td></tr>
              <tr><td>size</td><td>String</td><td>md</td><td>sm, md or lg</td></tr>
              <tr><td>color</td><td>String</td><td>glass</td><td>glass or any MizuUI colour</td></tr>
              <tr><td>striped</td><td>Boolean</td><td>false</td><td>Alternate row backgrounds</td></tr>
              <tr><td>gridlines</td><td>Boolean</td><td>false</td><td>Show vertical lines between columns</td></tr>
              <tr><td>hoverRows</td><td>Boolean</td><td>true</td><td>Highlight the row under the pointer</td></tr>
              <tr><td>scrollHeight</td><td>String</td><td></td><td>Maximum body height; the header stays sticky</td></tr>
              <tr><td>loading</td><td>Boolean</td><td>false</td><td>Show the loading overlay</td></tr>
              <tr><td>emptyMessage</td><td>String</td><td>No records found</td><td>Text shown when there are no rows</td></tr>
              <tr><td>rowClass</td><td>String | Function</td><td></td><td>Class for each row, or a function (row, index) returning one</td></tr>
              <tr><td>ariaLabel</td><td>String</td><td></td><td>Accessible name for the table</td></tr>
              <tr><td>sortMode</td><td>String</td><td>single</td><td>single or multiple</td></tr>
              <tr><td>sortField (v-model)</td><td>String</td><td></td><td>Field sorted in single mode</td></tr>
              <tr><td>sortOrder (v-model)</td><td>Number</td><td>0</td><td>1 ascending, -1 descending, 0 none</td></tr>
              <tr><td>multiSortMeta (v-model)</td><td>Array</td><td></td><td>[{ field, order }] in multiple mode</td></tr>
              <tr><td>filters (v-model)</td><td>Object</td><td></td><td>{ global, [field]: { value, matchMode } }</td></tr>
              <tr><td>globalFilterFields</td><td>Array</td><td>[]</td><td>Fields searched by filters.global</td></tr>
              <tr><td>filterDisplay</td><td>String</td><td>menu</td><td>menu or row</td></tr>
              <tr><td>paginator</td><td>Boolean</td><td>false</td><td>Show the Paginator</td></tr>
              <tr><td>rows (v-model)</td><td>Number</td><td>10</td><td>Rows per page</td></tr>
              <tr><td>first (v-model)</td><td>Number</td><td>0</td><td>Index of the first row on the page</td></tr>
              <tr><td>rowsPerPageOptions</td><td>Array</td><td>[]</td><td>Shows a rows-per-page selector</td></tr>
              <tr><td>paginatorPosition</td><td>String</td><td>bottom</td><td>top, bottom or both</td></tr>
              <tr><td>lazy</td><td>Boolean</td><td>false</td><td>Leave sorting, filtering and paging to the application</td></tr>
              <tr><td>totalRecords</td><td>Number</td><td></td><td>Total record count when lazy</td></tr>
              <tr><td>selection (v-model)</td><td>Array | Object</td><td></td><td>Selected row (single) or rows (multiple)</td></tr>
              <tr><td>selectionMode</td><td>String</td><td></td><td>single or multiple</td></tr>
              <tr><td>selectOnRowClick</td><td>Boolean</td><td>true</td><td>Clicking a row toggles its selection</td></tr>
              <tr><td>expandedRows (v-model)</td><td>Array</td><td>[]</td><td>Expanded rows</td></tr>
              <tr><td>resizableColumns</td><td>Boolean</td><td>false</td><td>Drag header edges to resize columns</td></tr>
              <tr><td>reorderableColumns</td><td>Boolean</td><td>false</td><td>Drag headers to reorder columns</td></tr>
              <tr><td>editMode</td><td>String</td><td></td><td>cell enables editing of columns marked editable</td></tr>
              <tr><td>groupRowsBy</td><td>String</td><td></td><td>Field to group rows by</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Column Properties</h3>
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
              <tr><td>field</td><td>String</td><td></td><td>Row field to display; dot notation is supported</td></tr>
              <tr><td>header</td><td>String</td><td></td><td>Header text</td></tr>
              <tr><td>footer</td><td>String</td><td></td><td>Footer text</td></tr>
              <tr><td>align</td><td>String</td><td>left</td><td>left, center or right</td></tr>
              <tr><td>width</td><td>String</td><td></td><td>CSS width of the column</td></tr>
              <tr><td>sortable</td><td>Boolean</td><td>false</td><td>Header click sorts by this column</td></tr>
              <tr><td>sortField</td><td>String</td><td></td><td>Sort by another field</td></tr>
              <tr><td>filter</td><td>Boolean</td><td>false</td><td>Enable filtering for this column</td></tr>
              <tr><td>filterField</td><td>String</td><td></td><td>Filter on another field</td></tr>
              <tr><td>dataType</td><td>String</td><td>text</td><td>text, numeric or select</td></tr>
              <tr><td>filterMatchMode</td><td>String</td><td></td><td>Initial match mode (contains, startsWith, endsWith, equals, notEquals, notContains, gt, gte, lt, lte)</td></tr>
              <tr><td>filterOptions</td><td>Array</td><td>[]</td><td>Options for dataType select</td></tr>
              <tr><td>selection</td><td>Boolean</td><td>false</td><td>Checkbox or radio selection column</td></tr>
              <tr><td>expander</td><td>Boolean</td><td>false</td><td>Row expansion toggle column</td></tr>
              <tr><td>exportable</td><td>Boolean</td><td>true</td><td>Include in CSV export</td></tr>
              <tr><td>resizable / reorderable</td><td>Boolean</td><td>true</td><td>Opt out of table-level resizing or reordering</td></tr>
              <tr><td>frozen</td><td>Boolean</td><td>false</td><td>Pin to the left while scrolling (use for the first columns)</td></tr>
              <tr><td>editable</td><td>Boolean</td><td>false</td><td>Allow cell editing</td></tr>
              <tr><td>editType</td><td>String</td><td>text</td><td>text, numeric or select</td></tr>
              <tr><td>editOptions</td><td>Array</td><td>[]</td><td>Options for editType select (values or { label, value })</td></tr>
              <tr><td>headerClass</td><td>String | Array | Object</td><td></td><td>Class for the header cell</td></tr>
              <tr><td>bodyClass</td><td>String | Array | Object</td><td></td><td>Class for body cells</td></tr>
              <tr><td>footerClass</td><td>String | Array | Object</td><td></td><td>Class for the footer cell</td></tr>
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
              <tr><td>sort</td><td>{ sortField, sortOrder, multiSortMeta }</td><td>Sorting changed</td></tr>
              <tr><td>filter</td><td>{ filters }</td><td>A filter changed</td></tr>
              <tr><td>page</td><td>{ first, rows, page, pageCount }</td><td>Page or rows per page changed</td></tr>
              <tr><td>row-click</td><td>{ originalEvent, data, index }</td><td>A row was clicked</td></tr>
              <tr><td>row-select / row-unselect</td><td>{ data }</td><td>A row was selected or deselected</td></tr>
              <tr><td>row-expand / row-collapse</td><td>{ data }</td><td>A row was expanded or collapsed</td></tr>
              <tr><td>column-resize</td><td>{ column, width }</td><td>A column was resized</td></tr>
              <tr><td>column-reorder</td><td>{ from, to, order }</td><td>A column was moved</td></tr>
              <tr><td>cell-edit-complete</td><td>{ data, field, oldValue, newValue }</td><td>An edit was saved with a changed value</td></tr>
              <tr><td>update:*</td><td></td><td>Emitted for each v-model property</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Slots and Methods</h3>
        </div>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Where</th>
                <th>Scope</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr><td>default</td><td>DataTable</td><td></td><td>Column components</td></tr>
              <tr><td>header</td><td>DataTable</td><td></td><td>Content above the table</td></tr>
              <tr><td>footer</td><td>DataTable</td><td></td><td>Content below the table</td></tr>
              <tr><td>empty</td><td>DataTable</td><td></td><td>Content when there are no rows</td></tr>
              <tr><td>loading</td><td>DataTable</td><td></td><td>Replaces the loading spinner</td></tr>
              <tr><td>expansion</td><td>DataTable</td><td>data, index</td><td>Content of an expanded row</td></tr>
              <tr><td>groupheader</td><td>DataTable</td><td>data, value, count</td><td>Group header row content</td></tr>
              <tr><td>editor</td><td>Column</td><td>data, field, value, commit, cancel</td><td>Custom cell editor; call commit(newValue)</td></tr>
              <tr><td>body</td><td>Column</td><td>data, field, value, index</td><td>Custom cell content</td></tr>
              <tr><td>header</td><td>Column</td><td>column</td><td>Custom header content</td></tr>
              <tr><td>footer</td><td>Column</td><td>column</td><td>Custom footer content</td></tr>
              <tr><td>exportCSV(options)</td><td>Method</td><td>{ selectionOnly, filename }</td><td>Download the rows as a CSV file</td></tr>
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
            DataTable renders a native table with
            <code>thead</code>, <code>tbody</code> and
            <code>tfoot</code>, and header cells use
            <code>scope="col"</code>. Give the table a name with
            <code>aria-label</code>.
          </p>

          <p>
            Sortable headers are buttons, and the header cell exposes
            <code>aria-sort</code>. Filter buttons announce
            <code>aria-expanded</code> and open a dialog.
          </p>

          <p>
            Selectable rows are focusable and respond to Enter and Space,
            and expanders announce <code>aria-expanded</code>. While loading,
            <code>aria-busy</code> is set and the overlay has
            <code>role="status"</code>.
          </p>

          <p>
            Editable cells are focusable; Enter or F2 starts editing and
            Escape cancels. Resize handles are focusable separators that
            respond to the left and right arrow keys (Shift for larger
            steps). Column reordering is drag-only, so provide another
            way to choose the column order if it matters.
          </p>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-datatable-preview {
  flex-direction: column;
  align-items: stretch;
}

.docs-datatable-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.docs-datatable-toolbar__search {
  flex: 1 1 14rem;
  max-width: 22rem;
}

.docs-datatable-toolbar__count {
  margin-left: auto;
  color: var(--mizu-text-muted);
}

.docs-datatable-code {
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
