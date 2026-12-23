<script setup>
import {
  ref,
  watch,
  onMounted,
  onUnmounted,
} from 'vue'

import {
  RouterView,
  useRouter,
} from 'vue-router'

import AppSidebar from '../layout/AppSidebar.vue'

import {
  navigation,
  findNavigationByLabel,
} from '../config/navigation.js'

/* ==========================================
   MizuUI Documentation

   Router-based documentation layout.

   Navigation is defined centrally in
   docs/config/navigation.js.

   AppSidebar handles the grouped navigation
   using MizuUI PanelMenu.
   ========================================== */

/* ==========================================
   Router
   ========================================== */

const router = useRouter()

/* ==========================================
   Mobile Navigation
   ========================================== */

const isSidebarOpen = ref(false)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar() {
  isSidebarOpen.value = false
}

/* ==========================================
   Programmatic Navigation

   Supports existing documentation pages
   that emit navigation labels such as:

   emit('navigate', 'Button')

   The shared configuration resolves labels
   into their corresponding routes.
   ========================================== */

function navigateTo(label) {
  const item = findNavigationByLabel(label)

  if (!item?.to) {
    return
  }

  router.push(item.to)

  closeSidebar()
}

/* ==========================================
   Route Changes

   Automatically close the mobile sidebar
   whenever navigation occurs.
   ========================================== */

watch(
  () => router.currentRoute.value.fullPath,
  () => {
    closeSidebar()
  }
)

/* ==========================================
   Keyboard Dismissal
   ========================================== */

function handleKeydown(event) {
  if (
    event.key === 'Escape' &&
    isSidebarOpen.value
  ) {
    closeSidebar()
  }
}

/* ==========================================
   Background Scrolling

   Prevent background scrolling while the
   mobile navigation drawer is open.
   ========================================== */

watch(isSidebarOpen, (open) => {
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

/* ==========================================
   Expose Navigation to AppLayout

   AppLayout uses these to control the
   mobile menu from AppHeader.
   ========================================== */

defineExpose({
  isSidebarOpen,
  toggleSidebar,
})
</script>

<template>
  <div class="docs-layout">

    <!-- ======================================
         Mobile Backdrop
         ====================================== -->

    <div
      v-if="isSidebarOpen"
      class="docs-sidebar-backdrop"
      aria-hidden="true"
      @click="closeSidebar"
    />

    <!-- ======================================
         Sidebar

         Grouped navigation is provided by
         docs/config/navigation.js.
         ====================================== -->

    <div
      id="docs-mobile-navigation"
      class="docs-sidebar-container"
      :class="{ 'is-open': isSidebarOpen }"
    >
      <AppSidebar
        :navigation="navigation"
        @navigate="closeSidebar"
      />
    </div>

    <!-- ======================================
         Documentation Content

         Vue Router lazy-loads each page.
         Existing @navigate events continue
         to work.
         ====================================== -->

    <main class="docs-content">
      <RouterView v-slot="{ Component }">
        <component
          :is="Component"
          @navigate="navigateTo"
        />
      </RouterView>
    </main>

  </div>
</template>

<style scoped>
/* ==========================================
   Documentation Layout
   ========================================== */

.docs-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);

  min-height: calc(100vh - 83px);
}

/* ==========================================
   Sidebar
   ========================================== */

.docs-sidebar-container {
  min-width: 0;
}

/* ==========================================
   Content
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
   Responsive
   ========================================== */

@media (max-width: 768px) {
  .docs-layout {
    display: block;
    min-height: calc(100vh - 65px);
  }

  /* ========================================
     Mobile Sidebar
     ======================================== */

  .docs-sidebar-container {
    position: fixed;

    top: 65px;
    left: 0;
    bottom: 0;

    z-index: 30;

    width: min(280px, 85vw);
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
    inset: 65px 0 0;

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