<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import Icon from './Icon.vue'
import { usePopover } from '../composables/usePopover.js'

const props = defineProps({
  model: {
    type: Array,
    default: () => [],
  },
  popup: {
    type: Boolean,
    default: true,
  },
  color: {
    type: String,
    default: 'glass',
    validator: (value) =>
      [
        'glass',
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
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['item-select'])

const {
  isOpen,
  triggerRef,
  panelRef,
  position,
  open,
  close,
  toggle: togglePopover,
  updatePosition,
} = usePopover()

const generatedId = useId()
const menuId = `${generatedId}-menu`

const activeIndex = ref(-1)
const itemRefs = ref([])

/* ==========================================
   Menu items
   ========================================== */

const items = computed(() => props.model)

function isSelectable(item) {
  return item && !item.separator && !item.disabled
}

function firstSelectable() {
  return items.value.findIndex(isSelectable)
}

function lastSelectable() {
  for (let i = items.value.length - 1; i >= 0; i--) {
    if (isSelectable(items.value[i])) return i
  }

  return -1
}

function nextSelectable(start, direction) {
  const count = items.value.length

  if (!count) return -1

  let index = start

  for (let i = 0; i < count; i++) {
    index = (index + direction + count) % count

    if (isSelectable(items.value[index])) {
      return index
    }
  }

  return -1
}

/* ==========================================
   Icons
   ========================================== */

function iconName(icon) {
  if (!icon) return ''

  return icon.trim().replace(/^(mi\s+)?mi-/, '')
}

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-menu',
  `mizu-menu--${props.color}`,
  {
    'mizu-menu--popup': props.popup,
    'mizu-menu--disabled': props.disabled,
  },
])

const menuStyle = computed(() => ({
  '--mizu-menu-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
  ...(props.popup
    ? {
        position: 'fixed',
        top: `${position.value.top}px`,
        left: `${position.value.left}px`,
      }
    : {}),
}))

/* ==========================================
   Focus
   ========================================== */

function focusItem(index) {
  if (index < 0) return

  activeIndex.value = index

  nextTick(() => {
    itemRefs.value[index]?.focus()
  })
}

/* ==========================================
   Open / Close
   ========================================== */

async function show(options = {}) {
  if (props.disabled) return

  activeIndex.value = firstSelectable()

  await open(options)
  await nextTick()

  updatePosition()
  focusItem(activeIndex.value)
}

function hide() {
  close(true)
}

function toggle(options = {}) {
  if (isOpen.value) {
    hide()
  } else {
    show(options)
  }
}

/* ==========================================
   Selection
   ========================================== */

function selectItem(item) {
  if (!isSelectable(item)) return

  // Return the complete original object
  emit('item-select', item)

  // Execute an optional developer-defined command
  if (typeof item.command === 'function') {
    item.command({ item })
  }

  hide()
}

/* ==========================================
   Keyboard
   ========================================== */

function handleKeydown(event) {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      focusItem(nextSelectable(activeIndex.value, 1))
      break

    case 'ArrowUp':
      event.preventDefault()
      focusItem(nextSelectable(activeIndex.value, -1))
      break

    case 'Home':
      event.preventDefault()
      focusItem(firstSelectable())
      break

    case 'End':
      event.preventDefault()
      focusItem(lastSelectable())
      break

    case 'Enter':
    case ' ':
      if (activeIndex.value >= 0) {
        event.preventDefault()
        selectItem(items.value[activeIndex.value])
      }
      break

    case 'Escape':
      event.preventDefault()
      hide()
      break

    case 'Tab':
      close()
      break
  }
}

/* ==========================================
   Model updates
   ========================================== */

watch(
  () => props.model,
  () => {
    activeIndex.value = firstSelectable()
    itemRefs.value = []

    if (isOpen.value) {
      nextTick(updatePosition)
    }
  }
)

/* ==========================================
   Public API
   ========================================== */

defineExpose({
  show,
  hide,
  toggle,
  isOpen,
})
</script>

<template>
  <!-- Popup menu -->
  <Teleport v-if="popup" to="body">
    <div
      v-if="isOpen"
      :id="menuId"
      ref="panelRef"
      :class="classes"
      :style="menuStyle"
      role="menu"
      tabindex="-1"
      @keydown="handleKeydown"
    >
      <template v-for="(item, index) in items" :key="item.id ?? index">
        <!-- Separator -->
        <div
          v-if="item.separator"
          class="mizu-menu__separator"
          role="separator"
        />

        <!-- Menu item -->
        <button
          v-else
          :ref="(el) => (itemRefs[index] = el)"
          type="button"
          role="menuitem"
          class="mizu-menu__item"
          :class="{
            'mizu-menu__item--active': index === activeIndex,
            'mizu-menu__item--disabled': item.disabled,
          }"
          :disabled="item.disabled"
          :tabindex="index === activeIndex ? 0 : -1"
          @mouseenter="activeIndex = index"
          @click="selectItem(item)"
        >
          <Icon
            v-if="item.icon"
            :name="iconName(item.icon)"
            class="mizu-menu__icon"
          />

          <span class="mizu-menu__content">
            <span class="mizu-menu__label">
              {{ item.label }}
            </span>

            <span
              v-if="item.description"
              class="mizu-menu__description"
            >
              {{ item.description }}
            </span>
          </span>
        </button>
      </template>
    </div>
  </Teleport>

  <!-- Inline menu -->
  <div
    v-else
    :id="menuId"
    :class="classes"
    :style="menuStyle"
    role="menu"
    @keydown="handleKeydown"
  >
    <template v-for="(item, index) in items" :key="item.id ?? index">
      <div
        v-if="item.separator"
        class="mizu-menu__separator"
        role="separator"
      />

      <button
        v-else
        :ref="(el) => (itemRefs[index] = el)"
        type="button"
        role="menuitem"
        class="mizu-menu__item"
        :disabled="item.disabled"
        :tabindex="index === activeIndex ? 0 : -1"
        @click="selectItem(item)"
      >
        <Icon
          v-if="item.icon"
          :name="iconName(item.icon)"
          class="mizu-menu__icon"
        />

        <span class="mizu-menu__content">
          <span class="mizu-menu__label">
            {{ item.label }}
          </span>

          <span
            v-if="item.description"
            class="mizu-menu__description"
          >
            {{ item.description }}
          </span>
        </span>
      </button>
    </template>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Menu
   ========================================== */

.mizu-menu {
  min-width: 200px;
  max-width: min(320px, calc(100vw - 16px));

  padding: 6px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: color-mix(
    in srgb,
    var(--mizu-surface) 85%,
    transparent
  );

  -webkit-backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 12px 32px rgba(15, 23, 42, 0.18);

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

.mizu-menu--popup {
  z-index: 2000;
}

/* ==========================================
   Items
   ========================================== */

.mizu-menu__item {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  width: 100%;
  padding: 0.65rem 0.75rem;

  border: 0;
  border-radius: 0.5rem;

  background: transparent;
  color: var(--mizu-text);

  font: inherit;
  text-align: left;

  cursor: pointer;
}

.mizu-menu__item:hover:not(:disabled),
.mizu-menu__item--active:not(:disabled) {
  background: color-mix(
    in srgb,
    var(--mizu-menu-color) 15%,
    transparent
  );
}

.mizu-menu--glass .mizu-menu__item:hover:not(:disabled),
.mizu-menu--glass .mizu-menu__item--active:not(:disabled) {
  background: var(--mizu-glass-bg-hover);
}

.mizu-menu__item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}

.mizu-menu__item--disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ==========================================
   Icon
   ========================================== */

.mizu-menu__icon {
  font-size: 1rem;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Text
   ========================================== */

.mizu-menu__content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.mizu-menu__label {
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.35;
}

.mizu-menu__description {
  font-size: 0.75rem;
  line-height: 1.35;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Separator
   ========================================== */

.mizu-menu__separator {
  height: 1px;
  margin: 6px 8px;

  background: linear-gradient(
    90deg,
    transparent,
    var(--mizu-glass-border) 20%,
    var(--mizu-glass-border) 80%,
    transparent
  );
}

/* ==========================================
   Disabled Menu
   ========================================== */

.mizu-menu--disabled {
  opacity: 0.5;
  pointer-events: none;
}
</style>
