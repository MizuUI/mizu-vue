<script setup>
import {
  computed,
  ref,
  watch,
} from 'vue'

import Icon from './Icon.vue'

/* ==========================================
   MizuUI - PanelMenu

   Hierarchical navigation with collapsible
   groups and selectable menu items.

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

const internalExpanded = ref([
  ...props.expandedKeys,
])

/* ==========================================
   Model Helpers
   ========================================== */

function itemKey(item, path) {
  return item.key ?? path
}

function hasChildren(item) {
  return Array.isArray(item.items) &&
    item.items.length > 0
}

function isDisabled(item) {
  return props.disabled || Boolean(item.disabled)
}

function isExpanded(key) {
  return internalExpanded.value.includes(key)
}

function isActive(item, key) {
  return props.activeKey !== null &&
    props.activeKey === key
}

/* ==========================================
   Normalise Model

   Every item receives a stable path within
   the current model.

   Explicit keys are preferred, particularly
   when the model changes dynamically.
   ========================================== */

const allNodes = computed(() => {
  const result = []

  function walk(items, depth = 0, parent = null, path = '') {
    items.forEach((item, index) => {
      if (!item || typeof item !== 'object') return

      const currentPath = path
        ? `${path}-${index}`
        : String(index)

      const key = itemKey(item, currentPath)

      const node = {
        key,
        item,
        depth,
        parent,
        hasChildren: hasChildren(item),
      }

      result.push(node)

      if (node.hasChildren) {
        walk(
          item.items,
          depth + 1,
          key,
          currentPath
        )
      }
    })
  }

  walk(props.model)

  return result
})

/* ==========================================
   Visible Nodes

   Only descendants of expanded groups
   appear in the rendered menu.
   ========================================== */

const visibleNodes = computed(() => {
  const result = []

  function walk(items, depth = 0, path = '') {
    items.forEach((item, index) => {
      if (!item || typeof item !== 'object') return

      const currentPath = path
        ? `${path}-${index}`
        : String(index)

      const key = itemKey(item, currentPath)

      const node = {
        key,
        item,
        depth,
        hasChildren: hasChildren(item),
      }

      result.push(node)

      if (
        node.hasChildren &&
        isExpanded(key)
      ) {
        walk(
          item.items,
          depth + 1,
          currentPath
        )
      }
    })
  }

  walk(props.model)

  return result
})

/* ==========================================
   Expansion
   ========================================== */

function toggleGroup(node) {
  if (isDisabled(node.item)) return

  const key = node.key
  const expanded = isExpanded(key)

  let next

  if (expanded) {
    next = internalExpanded.value.filter(
      (entry) => entry !== key
    )
  } else if (props.multiple) {
    next = [
      ...internalExpanded.value,
      key,
    ]
  } else {
    next = [key]
  }

  internalExpanded.value = next

  emit('update:expandedKeys', [...next])

  emit('group-toggle', {
    item: node.item,
    key,
    expanded: !expanded,
  })
}

/* ==========================================
   Selection
   ========================================== */

function selectItem(node, event) {
  if (isDisabled(node.item)) return

  const item = node.item

  emit('item-select', {
    item,
    key: node.key,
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

function handleKeydown(event, node) {
  if (isDisabled(node.item)) return

  if (!node.hasChildren) return

  if (
    event.key === 'ArrowRight' &&
    !isExpanded(node.key)
  ) {
    event.preventDefault()
    toggleGroup(node)
  }

  if (
    event.key === 'ArrowLeft' &&
    isExpanded(node.key)
  ) {
    event.preventDefault()
    toggleGroup(node)
  }
}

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

   Automatically reveal the active item
   when activeKey changes.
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

    if (
      next.length !== internalExpanded.value.length ||
      next.some(
        (key, index) =>
          key !== internalExpanded.value[index]
      )
    ) {
      internalExpanded.value = next

      emit('update:expandedKeys', [...next])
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
    <div class="mizu-panelmenu__list">
      <template
        v-for="node in visibleNodes"
        :key="node.key"
      >
        <!-- ==================================
             Expandable Group
             ================================== -->

        <button
          v-if="node.hasChildren"
          type="button"
          class="mizu-panelmenu__item mizu-panelmenu__group"
          :class="{
            'mizu-panelmenu__item--expanded':
              isExpanded(node.key),

            'mizu-panelmenu__item--disabled':
              isDisabled(node.item),
          }"
          :style="{
            '--mizu-panelmenu-depth': node.depth,
          }"
          :disabled="isDisabled(node.item)"
          :aria-expanded="isExpanded(node.key)"
          @click="toggleGroup(node)"
          @keydown="handleKeydown($event, node)"
        >
          <span class="mizu-panelmenu__leading">
            <Icon
              v-if="node.item.icon"
              :name="node.item.icon"
              class="mizu-panelmenu__icon"
              aria-hidden="true"
            />

            <span class="mizu-panelmenu__label">
              {{ node.item.label }}
            </span>
          </span>

          <Icon
            name="chevron-down"
            class="mizu-panelmenu__chevron"
            :class="{
              'mizu-panelmenu__chevron--expanded':
                isExpanded(node.key),
            }"
            aria-hidden="true"
          />
        </button>

        <!-- ==================================
             Navigation Item
             ================================== -->

        <button
          v-else
          type="button"
          class="mizu-panelmenu__item mizu-panelmenu__link"
          :class="{
            'mizu-panelmenu__item--active':
              isActive(node.item, node.key),

            'mizu-panelmenu__item--disabled':
              isDisabled(node.item),
          }"
          :style="{
            '--mizu-panelmenu-depth': node.depth,
          }"
          :disabled="isDisabled(node.item)"
          :aria-current="
            isActive(node.item, node.key)
              ? 'page'
              : undefined
          "
          @click="selectItem(node, $event)"
        >
          <span class="mizu-panelmenu__leading">
            <Icon
              v-if="node.item.icon"
              :name="node.item.icon"
              class="mizu-panelmenu__icon"
              aria-hidden="true"
            />

            <span class="mizu-panelmenu__label">
              {{ node.item.label }}
            </span>
          </span>
        </button>
      </template>
    </div>
  </nav>
</template>

<style scoped>
/* ==========================================
   MizuUI - PanelMenu
   ========================================== */

.mizu-panelmenu {
  --mizu-panelmenu-color: var(--mizu-mizu);

  --mizu-panelmenu-indent: 1.125rem;
  --mizu-panelmenu-gap: 0.25rem;
  --mizu-panelmenu-padding: 0.65rem 0.75rem;

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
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
   List
   ========================================== */

.mizu-panelmenu__list {
  display: flex;
  flex-direction: column;
  gap: var(--mizu-panelmenu-gap);
}

/* ==========================================
   Items
   ========================================== */

.mizu-panelmenu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  width: 100%;
  min-width: 0;

  box-sizing: border-box;

  padding: var(--mizu-panelmenu-padding);

  padding-left: calc(
    0.75rem +
    var(--mizu-panelmenu-depth) *
    var(--mizu-panelmenu-indent)
  );

  border: 1px solid transparent;
  border-radius: 0.625rem;

  background: transparent;
  color: var(--mizu-text);

  font-family: inherit;
  font-size: var(--mizu-font-size-md);
  line-height: 1.4;
  text-align: left;

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

/* ==========================================
   Leading Content
   ========================================== */

.mizu-panelmenu__leading {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  min-width: 0;
  flex: 1;
}

/* ==========================================
   Label
   ========================================== */

.mizu-panelmenu__label {
  min-width: 0;

  overflow-wrap: anywhere;
}

/* ==========================================
   Icons
   ========================================== */

.mizu-panelmenu__icon {
  flex-shrink: 0;

  font-size: 1.125rem;
  line-height: 1;

  color: var(--mizu-text-muted);
}

/* ==========================================
   Groups

   Subtle colour highlighting distinguishes
   expandable sections from navigation items.
   ========================================== */

.mizu-panelmenu__group {
  font-weight: 600;

  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 7%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 12%,
    transparent
  );
}

/* ==========================================
   Expanded Group
   ========================================== */

.mizu-panelmenu__group.mizu-panelmenu__item--expanded {
  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 12%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 22%,
    transparent
  );

  color: var(--mizu-text);
}

/* ==========================================
   Group Icons
   ========================================== */

.mizu-panelmenu__group .mizu-panelmenu__icon {
  color: var(--mizu-panelmenu-color);
}

/* ==========================================
   Chevron
   ========================================== */

.mizu-panelmenu__chevron {
  flex-shrink: 0;

  font-size: 0.875rem;
  line-height: 1;

  color: var(--mizu-text-muted);

  transition: transform 0.2s ease;
}

.mizu-panelmenu__chevron--expanded {
  transform: rotate(180deg);
}

/* ==========================================
   Hover
   ========================================== */

@media (hover: hover) {
  .mizu-panelmenu__item:hover:not(:disabled) {
    background: color-mix(
      in srgb,
      var(--mizu-panelmenu-color) 9%,
      transparent
    );
  }
}

/* ==========================================
   Active Item
   ========================================== */

.mizu-panelmenu__item--active {
  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 15%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 30%,
    transparent
  );

  color: var(--mizu-text);

  font-weight: 600;
}

.mizu-panelmenu__item--active
.mizu-panelmenu__icon {
  color: var(--mizu-panelmenu-color);
}

/* ==========================================
   Glass Variant
   ========================================== */

.mizu-panelmenu--glass
.mizu-panelmenu__item--active {
  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 15%,
    var(--mizu-glass-bg)
  );
}

/* ==========================================
   Solid Variant
   ========================================== */

.mizu-panelmenu--solid
.mizu-panelmenu__item--active {
  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 12%,
    var(--mizu-surface)
  );
}

/* ==========================================
   Focus
   ========================================== */

.mizu-panelmenu__item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-panelmenu__item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.mizu-panelmenu--disabled {
  opacity: 0.6;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-panelmenu__item,
  .mizu-panelmenu__chevron {
    transition: none;
  }
}
</style>