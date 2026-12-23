<script setup>
import {
  RouterView,
  useRouter,
} from 'vue-router'

import {
  findNavigationByLabel,
} from '../config/navigation.js'

/* ==========================================
   MizuUI Documentation

   Renders the current documentation page
   using Vue Router.

   AppLayout handles:
   - Header
   - Sidebar
   - Mobile navigation
   - Responsive layout
   - Background scrolling

   Navigation configuration is shared through
   docs/config/navigation.js.
   ========================================== */

/* ==========================================
   Router
   ========================================== */

const router = useRouter()

/* ==========================================
   Programmatic Navigation

   Supports existing documentation pages
   that emit navigation events such as:

   emit('navigate', 'Button')

   The shared navigation configuration
   resolves labels to their routes.
   ========================================== */

function navigateTo(label) {
  const item = findNavigationByLabel(label)

  if (!item?.to) {
    return
  }

  router.push(item.to)
}
</script>

<template>
  <!-- ======================================
       Documentation Content

       AppLayout provides the main content
       container and responsive spacing.
       ====================================== -->

  <RouterView v-slot="{ Component }">
    <component
      :is="Component"
      @navigate="navigateTo"
    />
  </RouterView>
</template>