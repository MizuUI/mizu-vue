<script setup>
import { ref } from 'vue'
import { DataTable, Column, Tag, Button } from '@/index.js'
import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI - DataTable Documentation
   ========================================== */

const services = [
  { id: 1, name: 'Azure SQL', owner: 'Platform', status: 'Healthy', cost: 1240.5 },
  { id: 2, name: 'Databricks', owner: 'Data', status: 'Degraded', cost: 3890 },
  { id: 3, name: 'SharePoint', owner: 'Workplace', status: 'Healthy', cost: 410.25 },
  { id: 4, name: 'Power BI', owner: 'Analytics', status: 'Healthy', cost: 720 },
  { id: 5, name: 'Fabric', owner: 'Data', status: 'Offline', cost: 0 },
  { id: 6, name: 'Teams', owner: 'Workplace', status: 'Healthy', cost: 180 },
  { id: 7, name: 'Key Vault', owner: 'Security', status: 'Healthy', cost: 35.8 },
  { id: 8, name: 'Service Bus', owner: 'Platform', status: 'Degraded', cost: 96.4 },
]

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
  services.reduce((sum, service) => sum + service.cost, 0)
)

const loading = ref(true)

/* ==========================================
   Code Samples
   ========================================== */

const basicCode = `<DataTable :value="services" data-key="id">
  <Column field="name" header="Service" />
  <Column field="owner" header="Owner" />
  <Column field="status" header="Status" />
</DataTable>`

const stripedCode = `<DataTable
  :value="services"
  data-key="id"
  striped
  gridlines
>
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
    <template #body="{ value }">
      {{ currency(value) }}
    </template>

    <template #footer>{{ total }}</template>
  </Column>
</DataTable>`

const nestedCode = `<DataTable :value="rows" data-key="id">
  <Column field="name" header="Service" />
  <Column field="owner.team" header="Team" />
  <Column field="owner.lead" header="Lead" />
</DataTable>`

const scrollCode = `<DataTable
  :value="services"
  scroll-height="14rem"
>
  <Column field="name" header="Service" />
</DataTable>`

const slotsCode = `<DataTable :value="services">
  <template #header>Services</template>

  <Column field="name" header="Service" />

  <template #footer>8 services</template>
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
        Display records in a frosted-glass data grid
        built from simple Column definitions.
      </p>

      <p>
        This first release covers rendering, layout and
        states. Sorting, pagination, selection and
        filtering are added in later releases.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Basic</h3>

          <p>
            Pass an array to <code>value</code> and describe
            each column with <code>Column</code>.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="services" data-key="id" aria-label="Services">
            <Column field="name" header="Service" />
            <Column field="owner" header="Owner" />
            <Column field="status" header="Status" />
          </DataTable>
        </div>

        <pre class="docs-datatable-code"><code>{{ basicCode }}</code></pre>
      </section>

      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Striped and Gridlines</h3>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable
            :value="services.slice(0, 4)"
            data-key="id"
            striped
            gridlines
          >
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
            :value="services.slice(0, 2)"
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
          <DataTable :value="services" data-key="id">
            <Column field="name" header="Service" />

            <Column field="status" header="Status">
              <template #body="{ value }">
                <Tag :color="statusColours[value]">{{ value }}</Tag>
              </template>
            </Column>

            <Column field="cost" header="Cost" align="right">
              <template #body="{ value }">
                {{ currency(value) }}
              </template>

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
          <h3>Scrollable</h3>

          <p>
            Set <code>scroll-height</code> to scroll the body
            while the header stays in view.
          </p>
        </div>

        <div class="docs-preview docs-datatable-preview">
          <DataTable :value="services" data-key="id" scroll-height="12rem">
            <Column field="name" header="Service" />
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
          <DataTable :value="services.slice(0, 3)" data-key="id">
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

          <DataTable :value="loading ? [] : services.slice(0, 2)" :loading="loading">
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
            :value="services.slice(0, 2)"
            :color="colour"
            striped
          >
            <Column field="name" :header="colour" />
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
              <tr><td>headerClass</td><td>String | Array | Object</td><td></td><td>Class for the header cell</td></tr>
              <tr><td>bodyClass</td><td>String | Array | Object</td><td></td><td>Class for body cells</td></tr>
              <tr><td>footerClass</td><td>String | Array | Object</td><td></td><td>Class for the footer cell</td></tr>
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
                <th>Slot</th>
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
              <tr><td>body</td><td>Column</td><td>data, field, value, index</td><td>Custom cell content</td></tr>
              <tr><td>header</td><td>Column</td><td>column</td><td>Custom header content</td></tr>
              <tr><td>footer</td><td>Column</td><td>column</td><td>Custom footer content</td></tr>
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
            <code>scope="col"</code>.
          </p>

          <p>
            Give the table an accessible name with
            <code>aria-label</code>. While loading,
            <code>aria-busy</code> is set and the overlay
            has <code>role="status"</code>.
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
