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

/* ==========================================
   MizuUI Documentation - Navigation

   Pages are now loaded by Vue Router.

   Navigation contains paths rather than
   imported Vue components.
   ========================================== */

const navigation = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'Installation',
    path: '/getting-started/installation',
  },
  {
    label: 'Button',
    path: '/components/button',
  },
  {
    label: 'Card',
    path: '/components/card',
  },
  {
    label: 'Dialog',
    path: '/components/dialog',
  },
  {
    label: 'ConfirmDialog',
    path: '/components/confirm-dialog',
  },
  {
    label: 'Input',
    path: '/components/input',
  },
  {
    label: 'Textarea',
    path: '/components/textarea',
  },
  {
    label: 'Checkbox',
    path: '/components/checkbox',
  },
  {
    label: 'Radio',
    path: '/components/radio',
  },
  {
    label: 'Select',
    path: '/components/select',
  },
  {
    label: 'DatePicker',
    path: '/components/date-picker',
  },
  {
    label: 'TimePicker',
    path: '/components/time-picker',
  },
  {
    label: 'ToggleButton',
    path: '/components/toggle-button',
  },
  {
    label: 'ToggleSwitch',
    path: '/components/toggle-switch',
  },
  {
    label: 'Divider',
    path: '/components/divider',
  },
  {
    label: 'Icon',
    path: '/components/icon',
  },
  {
    label: 'SplitButton',
    path: '/components/split-button',
  },
  {
    label: 'ToolTip',
    path: '/components/tooltip',
  },
  {
    label: 'FormField',
    path: '/components/form-field',
  },
  {
    label: 'Tag',
    path: '/components/tag',
  },
  {
    label: 'Toast',
    path: '/components/toast',
  },
  {
    label: 'Accordian',
    path: '/components/accordian',
  },
  {
    label: 'OTP',
    path: '/components/otp',
  },
  {
    label: 'Rating',
    path: '/components/rating',
  },
  {
    label: 'Spinner',
    path: '/components/spinner',
  },
  {
    label: 'Image',
    path: '/components/image',
  },
  {
    label: 'ImageCarousel',
    path: '/components/image-carousel',
  },
  {
    label: 'Skeleton',
    path: '/components/skeleton',
  },
  {
    label: 'ProgressBar',
    path: '/components/progress-bar',
  },
  {
    label: 'FileUpload',
    path: '/components/file-upload',
  },
  {
    label: 'ListBox',
    path: '/components/list-box',
  },
  {
    label: 'PickList',
    path: '/components/pick-list',
  },
  {
    label: 'Fieldset',
    path: '/components/fieldset',
  },
  {
    label: 'Panel',
    path: '/components/panel',
  },
  {
    label: 'Slider',
    path: '/components/slider',
  },
  {
    label: 'Menu',
    path: '/components/menu',
  },
  {
    label: 'PanelMenu',
    path: '/components/panel-menu',
  },
  {
    label: 'TabMenu',
    path: '/components/tab-menu',
  },
]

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
   that emit navigate with a component label.
   ========================================== */

function navigateTo(label) {
  const item = navigation.find(
    (entry) => entry.label === label
  )

  if (!item) return

  router.push(item.path)
  closeSidebar()
}

/* ==========================================
   Route Changes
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
   ========================================== */

watch(isSidebarOpen, (open) => {
  document.body.style.overflow = open
    ? 'hidden'
    : ''
})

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

  .docs-sidebar-backdrop {
    display: block;

    position: fixed;
    inset: 65px 0 0;

    z-index: 25;

    background: rgba(0, 0, 0, 0.35);

    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }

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