<script setup>
import { computed, ref } from 'vue'
import Button from '../Button/Button.vue'
import Menu from '../../menu/Menu/Menu.vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: '',
  },
  iconPos: {
    type: String,
    default: 'left',
    validator: (value) => ['left', 'right'].includes(value),
  },
  model: {
    type: Array,
    default: () => [],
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
  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid', 'outlined', 'text'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  rounded: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value),
  },
})

const emit = defineEmits(['click', 'item-select'])

const menuRef = ref(null)
const dropdownRef = ref(null)

const menuColor = computed(() =>
  props.color === 'glass' ? 'glass' : props.color
)

// The container paints one continuous surface;
// the inner buttons are transparent.
const classes = computed(() => [
  'mizu-split-button',
  `mizu-split-button--${props.size}`,
  `mizu-split-button--${props.variant}`,
  `mizu-split-button--${props.color}`,
  {
    'mizu-glass': props.variant === 'glass',
    'mizu-split-button--colored': props.color !== 'glass',
    'mizu-split-button--rounded': props.rounded,
    'mizu-split-button--disabled': props.disabled,
  },
])

const splitStyle = computed(() => ({
  '--mizu-split-color':
    props.color === 'glass'
      ? 'var(--mizu-gray)'
      : `var(--mizu-${props.color})`,
}))

function handleMainClick(event) {
  if (props.disabled) return

  emit('click', event)
}

function toggleMenu() {
  if (props.disabled || !props.model.length) return

  // Menu positions itself relative to the dropdown button
  const target = dropdownRef.value?.$el

  menuRef.value?.toggle({ target })
}

function handleItemSelect(item) {
  emit('item-select', item)
}
</script>

<template>
  <div :class="classes" :style="splitStyle">
    <!-- Primary action -->
    <Button
      :label="label"
      :icon="icon"
      :icon-pos="iconPos"
      :color="color"
      :variant="variant"
      :size="size"
      :rounded="false"
      :disabled="disabled"
      :type="type"
      class="mizu-split-button__main"
      @click="handleMainClick"
    />

    <!-- Dropdown trigger -->
    <Button
      ref="dropdownRef"
      icon="mi mi-chevron-down"
      :color="color"
      :variant="variant"
      :size="size"
      :rounded="false"
      :disabled="disabled || !model.length"
      type="button"
      class="mizu-split-button__dropdown"
      aria-label="More actions"
      aria-haspopup="menu"
      @click="toggleMenu"
    />

    <!-- Shared Menu -->
    <Menu
      ref="menuRef"
      :model="model"
      :color="menuColor"
      @item-select="handleItemSelect"
    />
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - SplitButton

   The container paints one continuous surface.
   The inner Buttons are transparent, so there
   is no seam and gradients flow across both halves.
   ========================================== */

.mizu-split-button {
  position: relative;
  display: inline-flex;
  align-items: stretch;
  vertical-align: middle;

  overflow: hidden;
  isolation: isolate;

  border-radius: 0.5rem;
}

/* ==========================================
   Rounded Shape
   ========================================== */

.mizu-split-button--rounded {
  border-radius: var(--mizu-radius);
}

/* ==========================================
   Inner Buttons: transparent halves

   !important is deliberate and contained to
   SplitButton: Button's own variant styles are
   more specific and would otherwise repaint
   each half separately.
   ========================================== */

.mizu-split-button :deep(.mizu-button) {
  background: transparent !important;
  border-color: transparent !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  filter: none !important;
  transform: none !important;

  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}

/* Remove Button's per-half Mizu gradient outline */
.mizu-split-button :deep(.mizu-button)::after {
  display: none;
}

/* Subtle per-half hover */
.mizu-split-button :deep(.mizu-button:hover:not(:disabled)) {
  background: color-mix(
    in srgb,
    currentColor 12%,
    transparent
  ) !important;
}

/* Inset focus ring so overflow: hidden doesn't clip it */
.mizu-split-button :deep(.mizu-button:focus-visible) {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -3px;
}

/* ==========================================
   Glass
   ========================================== */

.mizu-split-button--glass.mizu-split-button--colored {
  --mizu-glass-bg: color-mix(
    in srgb,
    var(--mizu-split-color) 35%,
    transparent
  );

  --mizu-glass-bg-hover: color-mix(
    in srgb,
    var(--mizu-split-color) 45%,
    transparent
  );
}

.mizu-split-button--glass.mizu-split-button--mizu {
  --mizu-glass-bg: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 35%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 35%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 35%, transparent)
  );

  --mizu-glass-bg-hover: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 45%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 45%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 45%, transparent)
  );
}

/* ==========================================
   Solid
   ========================================== */

.mizu-split-button--solid {
  background: var(--mizu-split-color);
}

.mizu-split-button--solid.mizu-split-button--mizu {
  background: var(--mizu-gradient);
  background-origin: border-box;

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--mizu-shade) 12%, transparent),
    0 8px 20px -8px var(--mizu-glow),
    0 1px 2px color-mix(in srgb, var(--mizu-ink) 20%, transparent);
}

/* ==========================================
   Outlined

   Inset shadow rather than a border, so the
   outlined SplitButton is the same height as
   the other variants.
   ========================================== */

.mizu-split-button--outlined {
  box-shadow: inset 0 0 0 1px var(--mizu-split-color);
}

/* Mizu: one continuous gradient outline */
.mizu-split-button--outlined.mizu-split-button--mizu {
  box-shadow: none;
}

.mizu-split-button--outlined.mizu-split-button--mizu::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;

  padding: 1px;
  border-radius: inherit;

  background: var(--mizu-gradient);

  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);

  -webkit-mask-composite: xor;
  mask-composite: exclude;

  pointer-events: none;
}

/* ==========================================
   Text: no surface
   ========================================== */

.mizu-split-button--text {
  background: transparent;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-split-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Avoid double-dimming the inner buttons */
.mizu-split-button--disabled :deep(.mizu-button:disabled) {
  opacity: 1;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-split-button :deep(.mizu-button) {
    transition: none;
  }
}
</style>