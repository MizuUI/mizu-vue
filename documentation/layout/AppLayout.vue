<script setup>
import { ref, computed } from 'vue'

import AppHeader from './AppHeader.vue'
import Documentation from '../pages/Documentation.vue'

/* ==========================================
   MizuUI Documentation - AppLayout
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
    <!-- ======================================
         Application Header
         ====================================== -->

    <AppHeader
      :menu-open="menuOpen"
      @toggle-menu="toggleMenu"
    />

    <!-- ======================================
         Documentation
         ====================================== -->

    <Documentation ref="documentation" />
  </div>
</template>

<style>
/* ==========================================
   MizuUI Documentation - Application
   ========================================== */

.docs-app {
  position: relative;
  isolation: isolate;

  min-height: 100vh;

  background:
    radial-gradient(
      ellipse 65% 45% at 5% 10%,
      color-mix(
        in srgb,
        var(--mizu-cyan) 12%,
        transparent
      ),
      transparent 75%
    ),
    radial-gradient(
      ellipse 55% 50% at 95% 20%,
      color-mix(
        in srgb,
        var(--mizu-purple) 12%,
        transparent
      ),
      transparent 75%
    ),
    radial-gradient(
      ellipse 60% 45% at 55% 85%,
      color-mix(
        in srgb,
        var(--mizu-pink) 7%,
        transparent
      ),
      transparent 80%
    ),
    var(--mizu-surface);

  background-attachment: fixed;

  color: var(--mizu-text);
}

/* ==========================================
   Dark Mode

   Stronger illumination against a deep
   charcoal background.
   ========================================== */

@media (prefers-color-scheme: dark) {
  .docs-app {
    background:
      radial-gradient(
        ellipse 65% 45% at 5% 10%,
        color-mix(
          in srgb,
          var(--mizu-cyan) 18%,
          transparent
        ),
        transparent 75%
      ),
      radial-gradient(
        ellipse 55% 50% at 95% 20%,
        color-mix(
          in srgb,
          var(--mizu-purple) 20%,
          transparent
        ),
        transparent 75%
      ),
      radial-gradient(
        ellipse 60% 45% at 55% 85%,
        color-mix(
          in srgb,
          var(--mizu-pink) 12%,
          transparent
        ),
        transparent 80%
      ),
      var(--mizu-surface);
  }
}

/* ==========================================
   Responsive

   Avoid fixed background rendering costs
   on smaller devices.
   ========================================== */

@media (max-width: 768px) {
  .docs-app {
    background-attachment: scroll;
  }
}
</style>