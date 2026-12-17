<script setup>
import { ref, computed } from 'vue'

import AppHeader from './AppHeader.vue'
import Documentation from '../pages/Documentation.vue'

/* ==========================================
   Documentation Reference
   ========================================== */

const documentation = ref(null)

/* ==========================================
   Mobile Navigation
   ========================================== */

const menuOpen = computed(() =>
  documentation.value?.isSidebarOpen ?? false
)

function toggleMenu() {
  documentation.value?.toggleSidebar()
}
</script>

<template>
  <div class="docs-app">
    <AppHeader
      :menu-open="menuOpen"
      @toggle-menu="toggleMenu"
    />

    <Documentation ref="documentation" />
  </div>
</template>

<style>
/* ==========================================
   Documentation Application
   ========================================== */

.docs-app {
  min-height: 100vh;
}
</style>