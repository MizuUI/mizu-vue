<script setup>
import {
  computed,
  provide,
  ref,
  useId,
  watch,
} from 'vue'

import PanelMenuList from './PanelMenuList.vue'

/* ==========================================
   MizuUI - PanelMenu

   Hierarchical navigation with animated,
   collapsible groups.

   Framework-independent navigation:
   applications handle routing through
   the item-select event.

   Model:
   {
     key,
     label,
     icon,
     items,
     disabled,
     to,
     url,
     command
   }

   Rendering is delegated to the internal
   PanelMenuList, which recurses for nested
   groups so each group owns an animatable
   region.
   ========================================== */

defineOptions({
  name: 'PanelMenu',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  model: {
    type: Array,
    default: () => [],
  },

  activeKey: {
    type: [String, Number],
    default: null,
  },

  expandedKeys: {
    type: Array,
    default: () => [],
  },

  multiple: {
    type: Boolean,
    default: true,
  },

  color: {
    type: String,
    default: 'mizu',
    validator: (value) =>
      [
        'mizu',
        'blue',
        'green',
        'red',
        'amber',
        'cyan',
        'purple',
        'gray',
        'black',
        'white',
        'pink',
      ].includes(value),
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid'].includes(value),
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  ariaLabel: {
    type: String,
    default: 'Navigation',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:expandedKeys',
  'item-select',
  'group-toggle',
])

/* ==========================================
   State
   ========================================== */

const uid = useId()

const internalExpanded = ref([
  ...props.expandedKeys,
])

/* ==========================================
   Model Helpers
   ========================================== */

function hasChildren(item) {
  return Array.isArray(item?.items) &&
    item.items.length > 0
}

function isDisabled(item) {
  return props.disabled || Boolean(item?.disabled)
}

function isExpanded(key) {
  return internalExpanded.value.includes(key)
}

function isActive(key) {
  return props.activeKey !== null &&
    props.activeKey === key
}

// Accepts "mi mi-home", "mi-home" or "home"
function iconName(icon) {
  if (!icon) return ''

  return String(icon)
    .trim()
    .replace(/^(mi\s+)?mi-/, '')
}

function regionId(key) {
  return `${uid}-region-${String(key).replace(/[^\w-]/g, '-')}`
}

/* ==========================================
   Normalise Model

   Used to find the parents of the active
   item. Paths match PanelMenuList so keys
   are consistent when items have no key.
   ========================================== */

const allNodes = computed(() => {
  const result = []

  function walk(items, parent = null, path = '') {
    items.forEach((item, index) => {
      if (!item || typeof item !== 'object') return

      const currentPath = path
        ? `${path}-${index}`
        : String(index)

      const key = item.key ?? currentPath

      result.push({ key, parent })

      if (hasChildren(item)) {
        walk(item.items, key, currentPath)
      }
    })
  }

  walk(props.model)

  return result
})

/* ==========================================
   Expansion
   ========================================== */

function setExpanded(next) {
  internalExpanded.value = next
  emit('update:expandedKeys', [...next])
}

function toggleGroup(key, item) {
  if (isDisabled(item)) return

  const expanded = isExpanded(key)

  let next

  if (expanded) {
    next = internalExpanded.value.filter(
      (entry) => entry !== key
    )
  } else if (props.multiple) {
    next = [...internalExpanded.value, key]
  } else {
    next = [key]
  }

  setExpanded(next)

  emit('group-toggle', {
    item,
    key,
    expanded: !expanded,
  })
}

/* ==========================================
   Selection
   ========================================== */

function selectItem(key, item, event) {
  if (isDisabled(item)) return

  emit('item-select', {
    item,
    key,
    originalEvent: event,
  })

  if (typeof item.command === 'function') {
    item.command({
      item,
      originalEvent: event,
    })
  }
}

/* ==========================================
   Keyboard
   ========================================== */

function handleKeydown(event, key, item) {
  if (isDisabled(item) || !hasChildren(item)) return

  if (event.key === 'ArrowRight' && !isExpanded(key)) {
    event.preventDefault()
    toggleGroup(key, item)
  }

  if (event.key === 'ArrowLeft' && isExpanded(key)) {
    event.preventDefault()
    toggleGroup(key, item)
  }
}

/* ==========================================
   Shared Context for PanelMenuList
   ========================================== */

provide('mizuPanelMenu', {
  hasChildren,
  isDisabled,
  isExpanded,
  isActive,
  iconName,
  regionId,
  toggleGroup,
  selectItem,
  handleKeydown,
})

/* ==========================================
   Synchronisation
   ========================================== */

watch(
  () => props.expandedKeys,
  (value) => {
    internalExpanded.value = [...value]
  },
  { deep: true }
)

/* ==========================================
   Active Item Expansion

   Reveals the active item by expanding
   its parent groups.
   ========================================== */

watch(
  () => [props.activeKey, props.model],
  () => {
    if (props.activeKey === null) return

    const node = allNodes.value.find(
      (entry) => entry.key === props.activeKey
    )

    if (!node) return

    const parents = []
    let parentKey = node.parent

    while (parentKey !== null) {
      parents.unshift(parentKey)

      const parentNode = allNodes.value.find(
        (entry) => entry.key === parentKey
      )

      parentKey = parentNode?.parent ?? null
    }

    if (!parents.length) return

    const next = props.multiple
      ? [...internalExpanded.value]
      : []

    parents.forEach((key) => {
      if (!next.includes(key)) {
        next.push(key)
      }
    })

    const changed =
      next.length !== internalExpanded.value.length ||
      next.some(
        (key, index) =>
          key !== internalExpanded.value[index]
      )

    if (changed) {
      setExpanded(next)
    }
  },
  { immediate: true }
)

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-panelmenu',

  `mizu-panelmenu--${props.variant}`,
  `mizu-panelmenu--${props.color}`,
  `mizu-panelmenu--${props.size}`,

  {
    'mizu-panelmenu--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-panelmenu-color':
    `var(--mizu-${props.color})`,
}))
</script>

<template>
  <nav
    :class="classes"
    :style="styles"
    :aria-label="ariaLabel"
  >
    <PanelMenuList
      :items="model"
      :depth="0"
      path=""
    />
  </nav>
</template>

<style scoped>
/* ==========================================
   MizuUI - PanelMenu

   Root tokens only. Item, region and
   animation styles live in PanelMenuList.
   ========================================== */

.mizu-panelmenu {
  --mizu-panelmenu-color: var(--mizu-mizu);
  --mizu-panelmenu-accent: var(--mizu-panelmenu-color);
  --mizu-panelmenu-active-base: transparent;

  --mizu-panelmenu-fill-7: linear-gradient(
    color-mix(in srgb, var(--mizu-panelmenu-color) 7%, transparent),
    color-mix(in srgb, var(--mizu-panelmenu-color) 7%, transparent)
  );
  --mizu-panelmenu-fill-9: linear-gradient(
    color-mix(in srgb, var(--mizu-panelmenu-color) 9%, transparent),
    color-mix(in srgb, var(--mizu-panelmenu-color) 9%, transparent)
  );
  --mizu-panelmenu-fill-12: linear-gradient(
    color-mix(in srgb, var(--mizu-panelmenu-color) 12%, transparent),
    color-mix(in srgb, var(--mizu-panelmenu-color) 12%, transparent)
  );
  --mizu-panelmenu-fill-15: linear-gradient(
    color-mix(in srgb, var(--mizu-panelmenu-color) 15%, transparent),
    color-mix(in srgb, var(--mizu-panelmenu-color) 15%, transparent)
  );
  --mizu-panelmenu-fill-16: linear-gradient(
    color-mix(in srgb, var(--mizu-panelmenu-color) 16%, transparent),
    color-mix(in srgb, var(--mizu-panelmenu-color) 16%, transparent)
  );

  --mizu-panelmenu-indent: 1.125rem;
  --mizu-panelmenu-gap: 0.25rem;
  --mizu-panelmenu-padding: 0.65rem 0.75rem;

  /* Motion */
  --mizu-panelmenu-duration: 0.34s;
  --mizu-panelmenu-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --mizu-panelmenu-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --mizu-panelmenu-stagger: 30ms;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

/* ==========================================
   Mizu Brand Accent
   ========================================== */

.mizu-panelmenu--mizu {
  --mizu-panelmenu-accent: var(--mizu-gradient);

  --mizu-panelmenu-fill-7: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 7%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 7%, transparent) 40%,
    color-mix(in srgb, var(--mizu-brand-cyan) 7%, transparent)
  );
  --mizu-panelmenu-fill-9: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 9%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 9%, transparent) 40%,
    color-mix(in srgb, var(--mizu-brand-cyan) 9%, transparent)
  );
  --mizu-panelmenu-fill-12: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 12%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 12%, transparent) 40%,
    color-mix(in srgb, var(--mizu-brand-cyan) 12%, transparent)
  );
  --mizu-panelmenu-fill-15: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 15%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 15%, transparent) 40%,
    color-mix(in srgb, var(--mizu-brand-cyan) 15%, transparent)
  );
  --mizu-panelmenu-fill-16: linear-gradient(
    90deg,
    color-mix(in srgb, var(--mizu-brand-magenta) 16%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 16%, transparent) 40%,
    color-mix(in srgb, var(--mizu-brand-cyan) 16%, transparent)
  );
}

/* ==========================================
   Variants
   ========================================== */

.mizu-panelmenu--glass {
  --mizu-panelmenu-active-base: var(--mizu-glass-bg);
}

.mizu-panelmenu--solid {
  --mizu-panelmenu-active-base: var(--mizu-surface);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-panelmenu--sm {
  --mizu-panelmenu-indent: 1rem;
  --mizu-panelmenu-gap: 0.125rem;
  --mizu-panelmenu-padding: 0.45rem 0.625rem;
}

.mizu-panelmenu--md {
  --mizu-panelmenu-indent: 1.125rem;
  --mizu-panelmenu-gap: 0.25rem;
  --mizu-panelmenu-padding: 0.65rem 0.75rem;
}

.mizu-panelmenu--lg {
  --mizu-panelmenu-indent: 1.375rem;
  --mizu-panelmenu-gap: 0.375rem;
  --mizu-panelmenu-padding: 0.85rem 1rem;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-panelmenu--disabled {
  opacity: 0.6;
}
</style>