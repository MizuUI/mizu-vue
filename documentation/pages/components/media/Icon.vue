<script setup>
import { computed, ref } from 'vue'
import { Icon } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'
const search = ref('')
const copiedIcon = ref('')

const iconFiles = import.meta.glob('@/icons/*.svg')

const icons = Object.keys(iconFiles)
  .map(path => path.split('/').pop().replace('.svg', ''))
  .sort()

const filteredIcons = computed(() => {
  const query = search.value.trim().toLowerCase()

  if (!query) return icons

  return icons.filter(name => name.toLowerCase().includes(query))
})

async function copyIcon(name) {
  try {
    await navigator.clipboard.writeText(name)
    copiedIcon.value = name

    setTimeout(() => {
      if (copiedIcon.value === name) copiedIcon.value = ''
    }, 1500)
  } catch {
    copiedIcon.value = ''
  }
}

const colors = [
  'var(--mizu-text)',
  'var(--mizu-focus)',
  '#2563eb',
  '#16a34a',
  '#dc2626',
  '#d97706'
]
</script>

<template>
  <Documentation title="Icons">
    <template #description>
      <p>
        MizuUI includes a collection of SVG icons designed to work
        seamlessly with our components, colours and themes.
      </p>
    </template>

    <template #examples>
      <!-- Gallery -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Icon Gallery</h3>

          <p>
            Browse the available icons. Search by name and click an icon
            to copy its name.
          </p>
        </div>

        <div class="docs-icon-search">
          <input
            v-model="search"
            type="search"
            placeholder="Search icons..."
            aria-label="Search icons"
          />

          <span>{{ filteredIcons.length }} icons</span>
        </div>

        <div class="docs-icon-grid">
          <button
            v-for="name in filteredIcons"
            :key="name"
            type="button"
            class="docs-icon-item"
            :title="`Copy ${name}`"
            @click="copyIcon(name)"
          >
            <Icon :name="name" :size="28" />

            <span class="docs-icon-name">
              {{ name }}
            </span>

            <span
              v-if="copiedIcon === name"
              class="docs-icon-copied"
            >
              Copied!
            </span>
          </button>
        </div>

        <p v-if="filteredIcons.length === 0" class="docs-icon-empty">
          No icons found.
        </p>
      </section>

      <!-- Sizes -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Sizes</h3>

          <p>
            Icons can be displayed at any size using the size property.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-icon-examples">
            <div v-for="size in [16, 20, 24, 32, 40, 48]" :key="size">
              <Icon name="check" :size="size" />
              <span>{{ size }}px</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Colours -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Colours</h3>

          <p>
            Icons inherit their surrounding text colour by default,
            or can be assigned a specific colour.
          </p>
        </div>

        <div class="docs-preview">
          <div class="docs-icon-examples">
            <div v-for="color in colors" :key="color">
              <Icon name="check" :size="32" :color="color" />
              <span>{{ color }}</span>
            </div>
          </div>
        </div>
      </section>
    </template>

    <template #api>
      <!-- Properties -->
      <section class="docs-section">
        <div class="docs-section-heading">
          <h3>Properties</h3>

          <p>
            Available properties for the Icon component.
          </p>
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
              <tr>
                <td>name</td>
                <td>String</td>
                <td>Required</td>
                <td>Name of the SVG icon without the file extension.</td>
              </tr>

              <tr>
                <td>size</td>
                <td>String | Number</td>
                <td>24</td>
                <td>Icon size in pixels or a valid CSS size.</td>
              </tr>

              <tr>
                <td>color</td>
                <td>String</td>
                <td>currentColor</td>
                <td>Any valid CSS colour or CSS variable.</td>
              </tr>

              <tr>
                <td>label</td>
                <td>String</td>
                <td>''</td>
                <td>Accessible name. When set the icon has role="img"; otherwise it is hidden from assistive technology.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </Documentation>
</template>

<style scoped>
.docs-icon-search {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.docs-icon-search input {
  width: 100%;
  max-width: 360px;
  padding: 10px 14px;
  border: 1px solid var(--mizu-border);
  border-radius: 10px;
  background: var(--mizu-surface);
  color: var(--mizu-text);
  font: inherit;
  outline: none;
}

.docs-icon-search input:focus {
  border-color: var(--mizu-focus);
}

.docs-icon-search span {
  font-size: 13px;
  color: var(--mizu-text-muted);
  white-space: nowrap;
}

.docs-icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
}

.docs-icon-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 105px;
  padding: 16px 10px;
  border: 1px solid var(--mizu-border);
  border-radius: 12px;
  background: var(--mizu-surface);
  color: var(--mizu-text);
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.docs-icon-item:hover {
  border-color: var(--mizu-focus);
  background: color-mix(in srgb, var(--mizu-text) 6%, transparent);
}

.docs-icon-name {
  max-width: 100%;
  font-size: 12px;
  text-align: center;
  overflow-wrap: anywhere;
}

.docs-icon-copied {
  position: absolute;
  top: 6px;
  right: 6px;
  font-size: 10px;
  color: var(--mizu-focus);
}

.docs-icon-empty {
  padding: 24px;
  text-align: center;
  color: var(--mizu-text-muted);
}

.docs-icon-examples {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 32px;
}

.docs-icon-examples > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: var(--mizu-text);
}

.docs-icon-examples span {
  font-size: 12px;
  color: var(--mizu-text-muted);
}
</style>