<script setup>
import {
  ref,
  watch,
  onMounted,
  onUnmounted,
} from 'vue'

import { useRoute } from 'vue-router'

import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import Documentation from '../pages/Documentation.vue'

import { navigation } from '../config/navigation.js'

/* ==========================================
   MizuUI Documentation - AppLayout

   Application shell responsible for:
   - Sticky header
   - Sticky sidebar
   - Mobile navigation drawer
   - Responsive layout
   - Background scroll locking

   Documentation.vue handles page content.
   ========================================== */

const route = useRoute()

/* ==========================================
   Mobile Navigation
   ========================================== */

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

/* ==========================================
   Close Mobile Menu on Route Change
   ========================================== */

watch(
  () => route.fullPath,
  () => {
    closeMenu()
  }
)

/* ==========================================
   Route Navigation

   AppSidebar emits navigate when a
   documentation item is selected.
   ========================================== */

function handleNavigate() {
  closeMenu()
}

/* ==========================================
   Keyboard Dismissal
   ========================================== */

function handleKeydown(event) {
  if (
    event.key === 'Escape' &&
    menuOpen.value
  ) {
    closeMenu()
  }
}

/* ==========================================
   Background Scroll Lock
   ========================================== */

watch(menuOpen, (open) => {
  document.body.style.overflow = open
    ? 'hidden'
    : ''
})

/* ==========================================
   Lifecycle
   ========================================== */

onMounted(() => {
  window.addEventListener(
    'keydown',
    handleKeydown
  )
})

onUnmounted(() => {
  window.removeEventListener(
    'keydown',
    handleKeydown
  )

  document.body.style.overflow = ''
})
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
         Documentation Layout
         ====================================== -->

    <div class="docs-layout">

      <!-- ==================================
           Mobile Backdrop
           ================================== -->

      <div
        v-if="menuOpen"
        class="docs-sidebar-backdrop"
        aria-hidden="true"
        @click="closeMenu"
      />

      <!-- ==================================
           Navigation Sidebar
           ================================== -->

      <div
        id="docs-mobile-navigation"
        class="docs-sidebar-container"
        :class="{ 'is-open': menuOpen }"
      >
        <AppSidebar
          :navigation="navigation"
          @navigate="handleNavigate"
        />
      </div>

      <!-- ==================================
           Documentation Content
           ================================== -->

      <main class="docs-content">
        <Documentation />
      </main>

    </div>
  </div>
</template>

<style>
/* ==========================================
   MizuUI Documentation - Application
   ========================================== */

.docs-app {
  --docs-header-height: 83px;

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
   Documentation Grid
   ========================================== */

.docs-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);

  min-height: calc(
    100vh - var(--docs-header-height)
  );
}

/* ==========================================
   Sticky Sidebar

   Stays below the header and scrolls
   independently of the documentation.
   ========================================== */

.docs-sidebar-container {
  position: sticky;
  top: var(--docs-header-height);

  align-self: start;

  height: calc(
    100dvh - var(--docs-header-height)
  );

  min-width: 0;

  overflow-y: auto;
  overscroll-behavior: contain;

  scrollbar-width: thin;
  scrollbar-color:
    var(--mizu-border)
    transparent;
}

/* ==========================================
   Documentation Content
   ========================================== */

.docs-content {
  min-width: 0;
  max-width: 1400px;
  width: 100%;

  padding: 40px;
}

/* ==========================================
   Mobile Backdrop
   ========================================== */

.docs-sidebar-backdrop {
  display: none;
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
   ========================================== */

@media (max-width: 768px) {
  .docs-app {
    --docs-header-height: 65px;

    background-attachment: scroll;
  }

  .docs-layout {
    display: block;

    min-height: calc(
      100vh - var(--docs-header-height)
    );
  }

  /* ========================================
     Mobile Sidebar
     ======================================== */

  .docs-sidebar-container {
    position: fixed;

    top: var(--docs-header-height);
    left: 0;
    bottom: 0;

    z-index: 30;

    width: min(280px, 85vw);
    height: auto;

    overflow-y: auto;

    background: var(--mizu-surface);
    border-right: 1px solid var(--mizu-border);

    box-shadow:
      12px 0 32px rgba(0, 0, 0, 0.12);

    transform: translateX(-100%);

    transition: transform 0.25s ease;
  }

  .docs-sidebar-container.is-open {
    transform: translateX(0);
  }

  /* ========================================
     Mobile Backdrop
     ======================================== */

  .docs-sidebar-backdrop {
    display: block;

    position: fixed;
    inset: var(--docs-header-height) 0 0;

    z-index: 25;

    background: rgba(0, 0, 0, 0.35);

    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }

  /* ========================================
     Mobile Content
     ======================================== */

  .docs-content {
    max-width: 100%;
    padding: 24px 20px;
  }
}

/* ==========================================
   Small Screens
   ========================================== */

@media (max-width: 380px) {
  .docs-content {
    padding: 20px 16px;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .docs-sidebar-container {
    transition: none;
  }
}
</style>