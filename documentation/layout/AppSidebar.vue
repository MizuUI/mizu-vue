<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

/* ==========================================
   MizuUI Documentation - Sidebar
   ========================================== */

const props = defineProps({
  navigation: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['navigate'])

/* ==========================================
   Navigation Groups
   ========================================== */

const gettingStarted = computed(() =>
  props.navigation.filter((item) =>
    ['Home', 'Installation'].includes(item.label)
  )
)

const components = computed(() =>
  props.navigation.filter((item) =>
    !['Home', 'Installation'].includes(item.label)
  )
)

/* ==========================================
   Navigation
   ========================================== */

function navigate() {
  emit('navigate')
}
</script>

<template>
  <aside class="docs-sidebar">

    <!-- ======================================
         Getting Started
         ====================================== -->

    <h2>Getting Started</h2>

    <nav aria-label="Getting started navigation">
      <RouterLink
        v-for="item in gettingStarted"
        :key="item.path"
        :to="item.path"
        class="docs-nav-item"
        active-class="active"
        exact-active-class="active"
        @click="navigate"
      >
        {{ item.label }}
      </RouterLink>
    </nav>

    <!-- ======================================
         Components
         ====================================== -->

    <h2 class="docs-sidebar-section">
      Components
    </h2>

    <nav aria-label="Component navigation">
      <RouterLink
        v-for="item in components"
        :key="item.path"
        :to="item.path"
        class="docs-nav-item"
        active-class="active"
        @click="navigate"
      >
        {{ item.label }}
      </RouterLink>
    </nav>

  </aside>
</template>

<style scoped>
/* ==========================================
   MizuUI Documentation - Sidebar
   ========================================== */

.docs-sidebar {
  padding: 32px 20px;
  border-right: 1px solid var(--mizu-border);
}

/* ==========================================
   Section Headings
   ========================================== */

.docs-sidebar h2 {
  margin: 0 0 16px;

  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;

  color: var(--mizu-text-muted);
}

/* ==========================================
   Navigation
   ========================================== */

.docs-sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* ==========================================
   Navigation Items
   ========================================== */

.docs-nav-item {
  display: block;

  width: 100%;
  padding: 10px 12px;

  border: none;
  border-radius: 8px;

  background: transparent;
  color: var(--mizu-text);

  text-align: left;
  text-decoration: none;

  font-family: inherit;
  font-size: 14px;
  font-weight: 500;

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

/* ==========================================
   Hover
   ========================================== */

.docs-nav-item:hover {
  background: var(--mizu-glass-bg-hover);
}

/* ==========================================
   Active Page
   ========================================== */

.docs-nav-item.active {
  background: var(--mizu-glass-bg-hover);
  font-weight: 600;
}

/* ==========================================
   Focus
   ========================================== */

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

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .docs-nav-item {
    transition: none;
  }
}
</style>