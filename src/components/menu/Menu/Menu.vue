<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'
import Icon from '../../media/Icon/Icon.vue'
import { usePopover } from '../../../composables/usePopover.js'

/* ==========================================
   MizuUI - Menu

   Flat list of actions, shown as a popup
   or inline. Colours tint the surface,
   border, icons and highlights; glass
   remains neutral.
   ========================================== */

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
   State

   Inline menus start with the first enabled
   item focusable so Tab can reach the menu.
   ========================================== */

const activeIndex = ref(firstSelectable())
const itemRefs = ref([])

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

function hoverItem(item, index) {
  if (isSelectable(item)) {
    activeIndex.value = index
  }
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
  // Inline menus are always visible
  if (!props.popup) return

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
  if (props.disabled || !isSelectable(item)) return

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
  if (props.disabled) return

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
      if (props.popup) {
        event.preventDefault()
        hide()
      }
      break

    case 'Tab':
      if (props.popup) {
        close()
      }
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
          @mouseenter="hoverItem(item, index)"
          @click="selectItem(item)"
        >
          <Icon
            v-if="item.icon"
            :name="iconName(item.icon)"
            class="mizu-menu__icon"
            aria-hidden="true"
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
        :class="{
          'mizu-menu__item--active': index === activeIndex,
          'mizu-menu__item--disabled': item.disabled,
        }"
        :disabled="item.disabled"
        :tabindex="index === activeIndex ? 0 : -1"
        @mouseenter="hoverItem(item, index)"
        @focus="activeIndex = index"
        @click="selectItem(item)"
      >
        <Icon
          v-if="item.icon"
          :name="iconName(item.icon)"
          class="mizu-menu__icon"
          aria-hidden="true"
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
  --mizu-menu-surface: color-mix(
    in srgb,
    var(--mizu-surface) 95%,
    transparent
  );

  --mizu-menu-highlight: color-mix(
    in srgb,
    var(--mizu-menu-color) 18%,
    transparent
  );

  min-width: 200px;
  max-width: min(320px, calc(100vw - 16px));

  padding: 6px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: var(--mizu-menu-surface);

  -webkit-backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    0 12px 32px color-mix(in srgb, var(--mizu-ink) 18%, transparent);

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

.mizu-menu--popup {
  z-index: 2000;
}

/* ==========================================
   Coloured Menus

   A faint colour wash layered over the
   same 95% surface keeps text readable.
   ========================================== */

.mizu-menu:not(.mizu-menu--glass) {
  border-color: color-mix(
    in srgb,
    var(--mizu-menu-color) 40%,
    var(--mizu-glass-border)
  );

  background:
    linear-gradient(
      color-mix(in srgb, var(--mizu-menu-color) 10%, transparent),
      color-mix(in srgb, var(--mizu-menu-color) 10%, transparent)
    ),
    var(--mizu-menu-surface);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    0 12px 32px color-mix(in srgb, var(--mizu-ink) 18%, transparent),
    0 4px 20px color-mix(
      in srgb,
      var(--mizu-menu-color) 18%,
      transparent
    );
}

/* Mizu brand gradient */
.mizu-menu--mizu {
  --mizu-menu-highlight: linear-gradient(
    135deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 22%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 26%, transparent) 55%,
    color-mix(in srgb, var(--mizu-brand-magenta) 20%, transparent)
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-mizu) 45%,
    var(--mizu-glass-border)
  );
}

.mizu-menu.mizu-menu--mizu {
  background:
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--mizu-brand-cyan) 10%, transparent),
      color-mix(in srgb, var(--mizu-brand-violet) 12%, transparent) 55%,
      color-mix(in srgb, var(--mizu-brand-magenta) 8%, transparent)
    ),
    var(--mizu-menu-surface);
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

  transition: background 0.15s ease;
}

.mizu-menu__item:hover:not(:disabled),
.mizu-menu__item--active:not(:disabled) {
  background: var(--mizu-menu-highlight);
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
  flex-shrink: 0;

  font-size: 1rem;
  color: var(--mizu-text-muted);
}

/* Coloured icons; black and white keep the
   text colour so they never disappear */
.mizu-menu:not(.mizu-menu--glass):not(.mizu-menu--black):not(.mizu-menu--white)
.mizu-menu__icon {
  color: var(--mizu-menu-color);
}

.mizu-menu--black .mizu-menu__icon,
.mizu-menu--white .mizu-menu__icon {
  color: var(--mizu-text);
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

.mizu-menu:not(.mizu-menu--glass) .mizu-menu__separator {
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--mizu-menu-color) 35%, var(--mizu-glass-border)) 20%,
    color-mix(in srgb, var(--mizu-menu-color) 35%, var(--mizu-glass-border)) 80%,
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

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-menu__item {
    transition: none;
  }
}
</style>