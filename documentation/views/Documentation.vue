<script setup>
import { computed, ref, useSlots } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { TabMenu } from '@/index.js'
import { useCodePanels } from '../composables/useCodePanels.js'

/* ==========================================
   MizuUI - Documentation Page

   Shared page shell: introduction plus
   Examples / API / Accessibility tabs.
   A tab is shown only when its slot is used.
   ========================================== */

const props = defineProps({
  title: {
    type: String,
    required: true,
  },

  section: {
    type: String,
    default: 'Components',
  },
})

const slots = useSlots()
const route = useRoute()
const router = useRouter()

const allTabs = [
  { key: 'examples', label: 'Examples' },
  { key: 'api', label: 'API' },
  { key: 'accessibility', label: 'Accessibility' },
]

const tabs = computed(() =>
  allTabs.filter((tab) => slots[tab.key])
)

// The active tab lives in the URL (?tab=api) so it can be linked to.
const activeTab = computed({
  get() {
    const requested = route.query.tab

    return tabs.value.some((tab) => tab.key === requested)
      ? requested
      : tabs.value[0]?.key
  },

  set(key) {
    router.replace({
      query: {
        ...route.query,
        tab: key === tabs.value[0]?.key ? undefined : key,
      },
    })
  },
})

const page = ref(null)

useCodePanels(page, () => route.fullPath)
</script>

<template>
  <div ref="page" class="docs-page">
    <section class="docs-intro">
      <div class="docs-breadcrumb">
        {{ props.section }} / {{ props.title }}
      </div>

      <h2>{{ props.title }}</h2>

      <slot name="description" />
    </section>

    <TabMenu
      v-if="tabs.length > 1"
      v-model="activeTab"
      class="docs-page-tabs"
      :model="tabs"
      aria-label="Documentation sections"
    />

    <template v-for="tab in tabs" :key="tab.key">
      <slot v-if="activeTab === tab.key" :name="tab.key" />
    </template>
  </div>
</template>

<style scoped>
.docs-page-tabs {
  margin-bottom: 32px;
}
</style>
