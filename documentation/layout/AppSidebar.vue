<script setup>
import {
  computed,
  ref,
  watch,
} from 'vue'

import {
  useRoute,
  useRouter,
} from 'vue-router'

import { PanelMenu } from '@/index.js'

import {
  findNavigationItem,
  findNavigationGroup,
} from '../config/navigation.js'

/* ==========================================
   MizuUI Documentation - Sidebar

   Uses the reusable MizuUI PanelMenu.

   Navigation is controlled by Vue Router,
   not by the PanelMenu component itself.
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  navigation: {
    type: Array,
    required: true,
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits(['navigate'])

/* ==========================================
   Router
   ========================================== */

const route = useRoute()
const router = useRouter()

/* ==========================================
   Active Navigation
   ========================================== */

const activeItem = computed(() =>
  findNavigationItem(route.path)
)

const activeKey = computed(() =>
  activeItem.value?.key ?? null
)

/* ==========================================
   Expanded Groups

   Getting Started is open initially.

   The group containing the current route
   is also expanded automatically.
   ========================================== */

const expandedKeys = ref(['getting-started'])

function expandActiveGroup() {
  const group = findNavigationGroup(route.path)

  if (
    group &&
    !expandedKeys.value.includes(group.key)
  ) {
    expandedKeys.value = [
      ...expandedKeys.value,
      group.key,
    ]
  }
}

/* ==========================================
   Route Synchronisation
   ========================================== */

watch(
  () => route.path,
  () => {
    expandActiveGroup()
  },
  { immediate: true }
)

/* ==========================================
   Selection
   ========================================== */

function handleItemSelect({ item }) {
  if (!item?.to) {
    return
  }

  router.push(item.to)

  emit('navigate')
}
</script>

<template>
  <aside class="docs-sidebar">

    <!-- ======================================
         MizuUI PanelMenu
         ====================================== -->

    <PanelMenu
      v-model:expandedKeys="expandedKeys"
      :model="navigation"
      :active-key="activeKey"
      multiple
      color="mizu"
      variant="glass"
      size="md"
      aria-label="Documentation navigation"
      @item-select="handleItemSelect"
    />

  </aside>
</template>

<style scoped>
/* ==========================================
   MizuUI Documentation - Sidebar
   ========================================== */

.docs-sidebar {
  padding: 24px 12px;

  border-right: 1px solid var(--mizu-border);
}

/* ==========================================
   PanelMenu Integration

   Keep the component's own styling.
   Only adjust spacing for the sidebar.
   ========================================== */

.docs-sidebar :deep(.mizu-panelmenu) {
  width: 100%;
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 768px) {
  .docs-sidebar {
    padding: 20px 12px;
  }
}
</style>