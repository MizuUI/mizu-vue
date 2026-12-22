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

   Purpose: semantically group related form
   controls. Visually an outlined group with
   the native legend set into the top border.
   No surface, no glass: it sits on whatever
   is behind it, so it nests cleanly inside
   Panels, Cards and Dialogs.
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

  // Natively disables descendant form controls.
  // Controls inside the legend (the toggle)
  // remain usable, per the HTML specification.
  disabled: {
    type: Boolean,
    default: false,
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
  Boolean(
    props.legend ||
    props.icon ||
    slots.legend ||
    props.collapsible
  )
)

/* ==========================================
   Toggle
   ========================================== */

function toggle(event) {
  if (!props.collapsible) return

  const next = !isCollapsed.value

  isCollapsed.value = next

  emit('update:collapsed', next)

  emit('toggle', {
    collapsed: next,
    originalEvent: event,
  })

  emit(next ? 'collapse' : 'expand', event)
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-fieldset',

  `mizu-fieldset--${props.color}`,
  `mizu-fieldset--${props.size}`,

  {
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

         Sits in the top border (native notch).
         When collapsible, the legend content
         is a button so the toggle stays usable
         even when the fieldset is disabled.
         ====================================== -->

    <legend
      v-if="hasLegend"
      class="mizu-fieldset__legend"
    >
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

         Grid-row animation collapses smoothly
         without measuring height. `inert`
         removes hidden controls from the tab
         order and assistive technology.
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

  --mizu-fieldset-border: color-mix(
    in srgb,
    var(--mizu-fieldset-color) 40%,
    var(--mizu-border)
  );

  display: block;

  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  margin: 0;
  padding:
    0
    var(--mizu-fieldset-padding-x)
    var(--mizu-fieldset-padding-y);

  border: 1px solid var(--mizu-fieldset-border);
  border-radius: 0.875rem;

  /* No surface: an outline, not a card */
  background: transparent;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);

  transition:
    border-color 0.2s ease,
    padding 0.25s ease;
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-fieldset--sm {
  --mizu-fieldset-padding-x: 0.875rem;
  --mizu-fieldset-padding-y: 0.75rem;
  --mizu-fieldset-legend-size: var(--mizu-font-size-sm);
  --mizu-fieldset-icon-size: 0.9375rem;
}

.mizu-fieldset--md {
  --mizu-fieldset-padding-x: 1.125rem;
  --mizu-fieldset-padding-y: 1rem;
  --mizu-fieldset-legend-size: var(--mizu-font-size-sm);
  --mizu-fieldset-icon-size: 1rem;
}

.mizu-fieldset--lg {
  --mizu-fieldset-padding-x: 1.375rem;
  --mizu-fieldset-padding-y: 1.25rem;
  --mizu-fieldset-legend-size: var(--mizu-font-size-md);
  --mizu-fieldset-icon-size: 1.125rem;
}

/* ==========================================
   Group Focus

   The group being edited takes the full
   accent colour. This is the Fieldset's
   signature behaviour.
   ========================================== */

.mizu-fieldset:focus-within {
  border-color: var(--mizu-fieldset-color);
}

/* ==========================================
   Legend

   Native legend in the border notch. The
   transparent fieldset background means the
   notch reads cleanly on any surface.
   ========================================== */

.mizu-fieldset__legend {
  max-width: 100%;

  margin: 0 0 0 -0.375rem;
  padding: 0 0.375rem;
}

.mizu-fieldset__static,
.mizu-fieldset__toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  max-width: 100%;
  min-width: 0;

  font-family: inherit;
  font-size: var(--mizu-fieldset-legend-size);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.01em;

  color: var(--mizu-text);
}

.mizu-fieldset__legend-text {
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

   A compact pill inside the legend rather
   than a full-width header bar.
   ========================================== */

.mizu-fieldset__toggle {
  margin: 0 -0.5rem;
  padding: 0.25rem 0.5rem;

  border: none;
  border-radius: 999px;

  background: transparent;

  cursor: pointer;

  transition: background-color 0.15s ease;
}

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

  font-size: calc(var(--mizu-fieldset-icon-size) * 0.85);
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
  padding-top: calc(var(--mizu-fieldset-padding-y) * 0.5);

  line-height: 1.6;

  transition: opacity 0.2s ease;
}

.mizu-fieldset--collapsed .mizu-fieldset__content {
  opacity: 0;
}

/* Collapsed: shrink to a tidy outline */
.mizu-fieldset--collapsed {
  padding-bottom: calc(var(--mizu-fieldset-padding-y) * 0.5);
}

/* ==========================================
   Disabled

   Dashed border signals a locked group.
   Legend and toggle stay readable.
   ========================================== */

.mizu-fieldset--disabled {
  border-style: dashed;
}

.mizu-fieldset--disabled .mizu-fieldset__content {
  opacity: 0.55;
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