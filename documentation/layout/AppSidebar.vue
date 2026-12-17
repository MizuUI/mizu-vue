<script setup>
defineProps({
  navigation: {
    type: Array,
    required: true,
  },

  selectedPage: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select'])

function selectPage(component) {
  emit('select', component)
}
</script>

<template>
  <aside class="docs-sidebar">

    <!-- Getting Started -->
    <h2>Getting Started</h2>

    <nav aria-label="Getting started navigation">
      <button
        v-for="item in navigation.filter(
          (item) => ['Home', 'Installation'].includes(item.label)
        )"
        :key="item.label"
        type="button"
        class="docs-nav-item"
        :class="{ active: selectedPage === item.component }"
        :aria-current="
          selectedPage === item.component ? 'page' : undefined
        "
        @click="selectPage(item.component)"
      >
        {{ item.label }}
      </button>
    </nav>

    <!-- Components -->
    <h2 class="docs-sidebar-section">
      Components
    </h2>

    <nav aria-label="Component navigation">
      <button
        v-for="item in navigation.filter(
          (item) => !['Home', 'Installation'].includes(item.label)
        )"
        :key="item.label"
        type="button"
        class="docs-nav-item"
        :class="{ active: selectedPage === item.component }"
        :aria-current="
          selectedPage === item.component ? 'page' : undefined
        "
        @click="selectPage(item.component)"
      >
        {{ item.label }}
      </button>
    </nav>

  </aside>
</template>

<style scoped>
.docs-sidebar {
  padding: 32px 20px;
  border-right: 1px solid var(--mizu-border);
}

.docs-sidebar h2 {
  margin: 0 0 16px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--mizu-text-muted);
}

.docs-sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.docs-nav-item {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--mizu-text);
  text-align: left;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.docs-nav-item:hover {
  background: var(--mizu-glass-bg-hover);
}

.docs-nav-item.active {
  background: var(--mizu-glass-bg-hover);
  font-weight: 600;
}

.docs-nav-item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Sidebar Section Spacing
   ========================================== */

.docs-sidebar h2.docs-sidebar-section {
  margin-top: 32px;
}
</style>