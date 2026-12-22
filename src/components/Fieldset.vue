<script setup>
import {
  computed,
  ref,
  useId,
  useSlots,
  watch,
} from 'vue'

import Icon from './Icon.vue'

/* ==========================================
   MizuUI - Fieldset
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  legend: {
    type: String,
    default: '',
  },

  // Optional icon shown before the legend text
  icon: {
    type: String,
    default: '',
  },

  collapsible: {
    type: Boolean,
    default: false,
  },

  collapsed: {
    type: Boolean,
    default: false,
  },

  // Disables descendant form controls natively.
  // The legend toggle remains usable.
  disabled: {
    type: Boolean,
    default: false,
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) =>
      ['glass', 'solid'].includes(value),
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

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:collapsed',
  'toggle',
  'expand',
  'collapse',
])

/* ==========================================
   State
   ========================================== */

const slots = useSlots()

const uid = useId()
const contentId = `${uid}-content`

// Works with or without v-model:collapsed
const isCollapsed = ref(
  props.collapsible && props.collapsed
)

watch(
  () => [props.collapsed, props.collapsible],
  ([collapsed, collapsible]) => {
    isCollapsed.value = collapsible && collapsed
  }
)

const hasLegend = computed(() =>
  Boolean(props.legend || props.icon || slots.legend)
)

/* ==========================================
   Toggle
   ========================================== */

function toggle(event) {
  if (!props.collapsible) return

  const next = !isCollapsed.value

  isCollapsed.value = next

  emit('update:collapsed', next)
  emit('toggle', { collapsed: next, originalEvent: event })
  emit(next ? 'collapse' : 'expand', event)
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-fieldset',

  `mizu-fieldset--${props.variant}`,
  `mizu-fieldset--${props.color}`,
  `mizu-fieldset--${props.size}`,

  {
    'mizu-glass': props.variant === 'glass',
    'mizu-fieldset--collapsible': props.collapsible,
    'mizu-fieldset--collapsed': isCollapsed.value,
    'mizu-fieldset--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-fieldset-color': `var(--mizu-${props.color})`,
}))
</script>

<template>
  <fieldset
    :class="classes"
    :style="styles"
    :disabled="disabled || undefined"
  >
    <!-- ======================================
         Legend
         ====================================== -->

    <legend
      v-if="hasLegend"
      class="mizu-fieldset__legend"
    >
      <!-- Collapsible: the whole legend is the toggle -->
      <button
        v-if="collapsible"
        type="button"
        class="mizu-fieldset__toggle"
        :aria-expanded="!isCollapsed"
        :aria-controls="contentId"
        @click="toggle"
      >
        <Icon
          v-if="icon"
          :name="icon"
          class="mizu-fieldset__icon"
        />

        <span class="mizu-fieldset__legend-text">
          <slot name="legend">
            {{ legend }}
          </slot>
        </span>

        <Icon
          name="chevron-down"
          class="mizu-fieldset__chevron"
        />
      </button>

      <!-- Static legend -->
      <span
        v-else
        class="mizu-fieldset__static"
      >
        <Icon
          v-if="icon"
          :name="icon"
          class="mizu-fieldset__icon"
        />

        <span class="mizu-fieldset__legend-text">
          <slot name="legend">
            {{ legend }}
          </slot>
        </span>
      </span>
    </legend>

    <!-- ======================================
         Content

         Grid-row animation gives a smooth
         collapse without measuring height.
         `inert` removes hidden content from
         tab order and assistive technology.
         ====================================== -->

    <div
      :id="contentId"
      class="mizu-fieldset__region"
      :inert="isCollapsed || undefined"
    >
      <div class="mizu-fieldset__inner">
        <div class="mizu-fieldset__content">
          <slot />
        </div>
      </div>
    </div>
  </fieldset>
</template>

<style scoped>
/* ==========================================
   MizuUI - Fieldset
   ========================================== */

.mizu-fieldset {
  --mizu-fieldset-color: var(--mizu-mizu);

  display: block;

  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  margin: 0;
  padding: 0;

  border: 1px solid var(--mizu-border);
  border-radius: 1rem;

  background: var(--mizu-glass-bg);

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);

  transition: border-color 0.2s ease;
}

/* ==========================================
   Variants
   ========================================== */

/* ==========================================
   Glass Variant
   ========================================== */

.mizu-fieldset--glass {
  border-color: color-mix(
    in srgb,
    var(--mizu-fieldset-color) 35%,
    var(--mizu-glass-border)
  );

  background: color-mix(
    in srgb,
    var(--mizu-fieldset-color) 12%,
    var(--mizu-glass-bg)
  );
}

/* ==========================================
   Solid Variant
   ========================================== */

.mizu-fieldset--solid {
  border-color: color-mix(
    in srgb,
    var(--mizu-fieldset-color) 35%,
    var(--mizu-border)
  );

  background: color-mix(
    in srgb,
    var(--mizu-fieldset-color) 8%,
    var(--mizu-surface)
  );
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-fieldset--sm {
  --mizu-fieldset-padding-x: 1rem;
  --mizu-fieldset-padding-y: 0.75rem;
  --mizu-fieldset-legend-size: var(--mizu-font-size-sm);
  --mizu-fieldset-icon-size: 1rem;
}

.mizu-fieldset--md {
  --mizu-fieldset-padding-x: 1.25rem;
  --mizu-fieldset-padding-y: 1rem;
  --mizu-fieldset-legend-size: var(--mizu-font-size-md);
  --mizu-fieldset-icon-size: 1.125rem;
}

.mizu-fieldset--lg {
  --mizu-fieldset-padding-x: 1.5rem;
  --mizu-fieldset-padding-y: 1.25rem;
  --mizu-fieldset-legend-size: var(--mizu-font-size-lg);
  --mizu-fieldset-icon-size: 1.25rem;
}

/* ==========================================
   Legend

   Floating the legend makes it a normal
   block header instead of sitting in the
   border notch, which looks broken on glass.
   No divider line beneath it.
   ========================================== */

.mizu-fieldset__legend {
  float: left;

  width: 100%;
  box-sizing: border-box;

  margin: 0;
  padding: var(--mizu-fieldset-padding-y)
    var(--mizu-fieldset-padding-x) 0;
}

/* Clear the floated legend */
.mizu-fieldset__legend + * {
  clear: both;
}

.mizu-fieldset__static,
.mizu-fieldset__toggle {
  display: flex;
  align-items: center;
  gap: 0.625rem;

  width: 100%;
  min-width: 0;

  font-size: var(--mizu-fieldset-legend-size);
  font-weight: 600;
  line-height: 1.4;
  color: var(--mizu-text);
}

.mizu-fieldset__legend-text {
  flex: 1;
  min-width: 0;

  overflow-wrap: anywhere;
  text-align: left;
}

/* ==========================================
   Legend Icon
   ========================================== */

.mizu-fieldset__icon {
  flex-shrink: 0;

  font-size: var(--mizu-fieldset-icon-size);
  line-height: 1;

  color: var(--mizu-fieldset-color);
}

/* ==========================================
   Toggle
   ========================================== */

.mizu-fieldset__toggle {
  box-sizing: border-box;

  margin: calc(var(--mizu-fieldset-padding-y) * -0.5)
    calc(var(--mizu-fieldset-padding-x) * -0.5);
  padding: calc(var(--mizu-fieldset-padding-y) * 0.5)
    calc(var(--mizu-fieldset-padding-x) * 0.5);

  width: calc(100% + var(--mizu-fieldset-padding-x));

  border: none;
  border-radius: 0.625rem;

  background: transparent;

  font-family: inherit;

  cursor: pointer;

  transition: background-color 0.15s ease;
}

/* Neutral hover, matching ListBox */
@media (hover: hover) {
  .mizu-fieldset__toggle:hover {
    background: color-mix(
      in srgb,
      var(--mizu-text) 6%,
      transparent
    );
  }
}

.mizu-fieldset__toggle:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Chevron
   ========================================== */

.mizu-fieldset__chevron {
  flex-shrink: 0;

  font-size: var(--mizu-fieldset-icon-size);
  line-height: 1;

  color: var(--mizu-fieldset-color);

  transition: transform 0.25s ease;
}

.mizu-fieldset--collapsed .mizu-fieldset__chevron {
  transform: rotate(-90deg);
}

/* ==========================================
   Content Region
   ========================================== */

.mizu-fieldset__region {
  display: grid;
  grid-template-rows: 1fr;

  transition: grid-template-rows 0.25s ease;
}

.mizu-fieldset--collapsed .mizu-fieldset__region {
  grid-template-rows: 0fr;
}

.mizu-fieldset__inner {
  min-height: 0;
  overflow: hidden;
}

.mizu-fieldset__content {
  padding: var(--mizu-fieldset-padding-y)
    var(--mizu-fieldset-padding-x);

  line-height: 1.6;

  transition: opacity 0.2s ease;
}

.mizu-fieldset--collapsed .mizu-fieldset__content {
  opacity: 0;
}

/* Collapsed: keep a tidy bottom edge */
.mizu-fieldset--collapsed .mizu-fieldset__legend {
  padding-bottom: var(--mizu-fieldset-padding-y);
}

/* ==========================================
   Collapsible Accent
   ========================================== */

@media (hover: hover) {
  .mizu-fieldset--collapsible:hover {
    border-color: color-mix(
      in srgb,
      var(--mizu-fieldset-color) 35%,
      var(--mizu-glass-border)
    );
  }
}

/* ==========================================
   Disabled

   Content is muted; the legend and toggle
   stay readable and usable.
   ========================================== */

.mizu-fieldset--disabled .mizu-fieldset__content {
  opacity: 0.5;
}

.mizu-fieldset--disabled.mizu-fieldset--collapsed
.mizu-fieldset__content {
  opacity: 0;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-fieldset,
  .mizu-fieldset__toggle,
  .mizu-fieldset__chevron,
  .mizu-fieldset__region,
  .mizu-fieldset__content {
    transition: none;
  }
}
</style>