<script setup>
import { Fragment, cloneVNode, computed, useSlots } from 'vue'

import Avatar from './Avatar.vue'

/* ==========================================
   MizuUI - AvatarGroup

   Overlapping stack of Avatars. Avatars beyond
   `max` collapse into a "+N" avatar.
   ========================================== */

defineOptions({
  name: 'AvatarGroup',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  max: {
    type: Number,
    default: 0,
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value),
  },
})

/* ==========================================
   Slot Avatars
   ========================================== */

const slots = useSlots()

function flatten(nodes) {
  return nodes.flatMap((node) =>
    node.type === Fragment ? flatten(node.children || []) : [node]
  )
}

const avatars = computed(() =>
  flatten(slots.default?.() || [])
    .filter((node) => typeof node.type !== 'symbol')
    .map((node) => cloneVNode(node, { size: props.size }))
)

const visible = computed(() =>
  props.max > 0 ? avatars.value.slice(0, props.max) : avatars.value
)

const overflow = computed(() => avatars.value.length - visible.value.length)
</script>

<template>
  <div class="mizu-avatar-group" role="group">
    <component :is="avatar" v-for="(avatar, index) in visible" :key="index" />

    <Avatar
      v-if="overflow > 0"
      :size="size"
      :alt="`${overflow} more`"
      class="mizu-avatar-group__more"
    >
      +{{ overflow }}
    </Avatar>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - AvatarGroup
   ========================================== */

.mizu-avatar-group {
  display: inline-flex;
  align-items: center;
}

/* Each avatar overlaps the previous one, separated by a surface-coloured ring */
.mizu-avatar-group > :deep(.mizu-avatar) {
  margin-inline-start: -0.5rem;

  --mizu-avatar-ring: var(--mizu-surface);
}

.mizu-avatar-group > :deep(.mizu-avatar:first-child) {
  margin-inline-start: 0;
}

.mizu-avatar-group > :deep(.mizu-avatar .mizu-avatar__surface) {
  box-shadow:
    var(--mizu-glass-shadow),
    0 0 0 2px var(--mizu-avatar-ring);
}
</style>
