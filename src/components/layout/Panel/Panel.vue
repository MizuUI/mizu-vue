<script setup>
import {
  computed,
  ref,
  useId,
  useSlots,
  watch,
} from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Panel

   Purpose: a content surface. Tinted Glass
   or Solid card with a tonal header area,
   header actions and an optional footer.
   No form semantics.
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  header: {
    type: String,
    default: '',
  },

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

  // Prevents toggling and mutes content.
  // Does not disable descendant controls.
  disabled: {
    type: Boolean,
    default: false,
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
const headerId = `${uid}-header`
const contentId = `${uid}-content`

const isCollapsed = ref(
  props.collapsible && props.collapsed
)

watch(
  () => [props.collapsed, props.collapsible],
  ([collapsed, collapsible]) => {
    isCollapsed.value = collapsible && collapsed
  }
)

const hasTitle = computed(() =>
  Boolean(props.header || slots.header)
)

const hasHeader = computed(() =>
  Boolean(
    hasTitle.value ||
    props.icon ||
    slots.actions ||
    props.collapsible
  )
)

/* ==========================================
   Toggle
   ========================================== */

function toggle(event) {
  if (!props.collapsible || props.disabled) {
    return
  }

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
  'mizu-panel',

  `mizu-panel--${props.variant}`,
  `mizu-panel--${props.color}`,
  `mizu-panel--${props.size}`,

  {
    'mizu-glass': props.variant === 'glass',
    'mizu-panel--collapsible': props.collapsible,
    'mizu-panel--collapsed': isCollapsed.value,
    'mizu-panel--disabled': props.disabled,
    'mizu-panel--headerless': !hasHeader.value,
  },
])

const styles = computed(() => ({
  '--mizu-panel-color': `var(--mizu-${props.color})`,
}))
</script>

<template>
  <section
    :class="classes"
    :style="styles"
    :aria-labelledby="hasTitle ? headerId : undefined"
  >
    <!-- ======================================
         Header

         Tonal band: slightly stronger tint
         than the body, no divider line.
         ====================================== -->

    <header
      v-if="hasHeader"
      class="mizu-panel__header"
    >
      <div class="mizu-panel__heading">
        <span
          v-if="icon"
          class="mizu-panel__icon-badge"
          aria-hidden="true"
        >
          <Icon
            :name="icon"
            class="mizu-panel__icon"
          />
        </span>

        <div
          :id="headerId"
          class="mizu-panel__title"
        >
          <slot name="header">
            {{ header }}
          </slot>
        </div>
      </div>

      <div class="mizu-panel__header-end">
        <div
          v-if="$slots.actions"
          class="mizu-panel__actions"
        >
          <slot name="actions" />
        </div>

        <button
          v-if="collapsible"
          type="button"
          class="mizu-panel__toggle"
          :disabled="disabled"
          :aria-expanded="!isCollapsed"
          :aria-controls="contentId"
          :aria-label="
            isCollapsed
              ? 'Expand panel'
              : 'Collapse panel'
          "
          @click="toggle"
        >
          <Icon
            name="chevron-down"
            class="mizu-panel__chevron"
          />
        </button>
      </div>
    </header>

    <!-- ======================================
         Collapsible Region
         ====================================== -->

    <div
      :id="contentId"
      class="mizu-panel__region"
      :inert="isCollapsed || undefined"
    >
      <div class="mizu-panel__inner">
        <div class="mizu-panel__content">
          <slot />
        </div>

        <footer
          v-if="$slots.footer"
          class="mizu-panel__footer"
        >
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================
   MizuUI - Panel
   ========================================== */

.mizu-panel {
  --mizu-panel-color: var(--mizu-mizu);

  display: flex;
  flex-direction: column;

  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  overflow: hidden;

  border: 1px solid var(--mizu-border);
  border-radius: 1.25rem;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);

  transition:
    border-color 0.2s ease,
    background-color 0.3s ease,
    box-shadow 0.3s ease;
}

/* ==========================================
   Variants
   ========================================== */

.mizu-panel--glass {
  border-color: color-mix(
    in srgb,
    var(--mizu-panel-color) 30%,
    var(--mizu-glass-border)
  );

  background-color: color-mix(
    in srgb,
    var(--mizu-panel-color) 10%,
    var(--mizu-glass-bg)
  );
}

/* Panels hold content, so hover only brightens the fill; the shared sheen stays constant */
.mizu-panel.mizu-glass:hover:not(:disabled) {
  background-color: color-mix(
    in srgb,
    var(--mizu-panel-color) 10%,
    var(--mizu-glass-bg-hover)
  );

  box-shadow:
    var(--mizu-glass-shadow),
    0 8px 22px var(--mizu-glass-shadow-color);
}

.mizu-panel--solid {
  border-color: color-mix(
    in srgb,
    var(--mizu-panel-color) 30%,
    var(--mizu-border)
  );

  background: color-mix(
    in srgb,
    var(--mizu-panel-color) 6%,
    var(--mizu-surface)
  );
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-panel--sm {
  --mizu-panel-padding-x: 1rem;
  --mizu-panel-padding-y: 0.75rem;
  --mizu-panel-title-size: var(--mizu-font-size-sm);
  --mizu-panel-icon-size: 0.9375rem;
  --mizu-panel-badge-size: 1.75rem;
}

.mizu-panel--md {
  --mizu-panel-padding-x: 1.25rem;
  --mizu-panel-padding-y: 1rem;
  --mizu-panel-title-size: var(--mizu-font-size-md);
  --mizu-panel-icon-size: 1.0625rem;
  --mizu-panel-badge-size: 2rem;
}

.mizu-panel--lg {
  --mizu-panel-padding-x: 1.5rem;
  --mizu-panel-padding-y: 1.25rem;
  --mizu-panel-title-size: var(--mizu-font-size-lg);
  --mizu-panel-icon-size: 1.25rem;
  --mizu-panel-badge-size: 2.375rem;
}

/* ==========================================
   Header

   Tonal band instead of a divider line.
   ========================================== */

.mizu-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  flex-shrink: 0;

  padding:
    var(--mizu-panel-padding-y)
    var(--mizu-panel-padding-x);

  border: none;

  background: color-mix(
    in srgb,
    var(--mizu-panel-color) 10%,
    transparent
  );
}

.mizu-panel__heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  flex: 1;
  min-width: 0;
}

.mizu-panel__title {
  min-width: 0;

  font-size: var(--mizu-panel-title-size);
  font-weight: 600;
  line-height: 1.4;

  color: var(--mizu-text);

  overflow-wrap: anywhere;
}

/* ==========================================
   Icon Badge

   Icon in a soft tinted tile: a card-style
   identity that Fieldset deliberately lacks.
   ========================================== */

.mizu-panel__icon-badge {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: var(--mizu-panel-badge-size);
  height: var(--mizu-panel-badge-size);

  border-radius: 0.625rem;

  background: color-mix(
    in srgb,
    var(--mizu-panel-color) 18%,
    transparent
  );
}

.mizu-panel__icon {
  font-size: var(--mizu-panel-icon-size);
  line-height: 1;

  color: var(--mizu-panel-color);
}

/* ==========================================
   Header Actions
   ========================================== */

.mizu-panel__header-end {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  flex-shrink: 0;
}

.mizu-panel__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* ==========================================
   Toggle
   ========================================== */

.mizu-panel__toggle {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 2rem;
  height: 2rem;

  padding: 0;

  border: none;
  border-radius: 0.625rem;

  background: transparent;
  color: var(--mizu-panel-color);

  font-size: var(--mizu-panel-icon-size);

  cursor: pointer;

  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

@media (hover: hover) {
  .mizu-panel__toggle:hover:not(:disabled) {
    background: color-mix(
      in srgb,
      var(--mizu-text) 6%,
      transparent
    );
  }
}

.mizu-panel__toggle:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

.mizu-panel__toggle:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.mizu-panel__chevron {
  transition: transform 0.25s ease;
}

.mizu-panel--collapsed .mizu-panel__chevron {
  transform: rotate(-90deg);
}

/* ==========================================
   Collapsible Region
   ========================================== */

.mizu-panel__region {
  display: grid;
  grid-template-rows: 1fr;

  min-height: 0;

  transition: grid-template-rows 0.25s ease;
}

.mizu-panel--collapsed .mizu-panel__region {
  grid-template-rows: 0fr;
}

.mizu-panel__inner {
  min-height: 0;
  overflow: hidden;
}

/* ==========================================
   Content
   ========================================== */

.mizu-panel__content {
  padding:
    var(--mizu-panel-padding-y)
    var(--mizu-panel-padding-x);

  line-height: 1.6;

  transition: opacity 0.2s ease;
}

.mizu-panel--collapsed .mizu-panel__content,
.mizu-panel--collapsed .mizu-panel__footer {
  opacity: 0;
}

/* ==========================================
   Footer

   No divider; sits on the body surface.
   ========================================== */

.mizu-panel__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 0.75rem;

  padding:
    0
    var(--mizu-panel-padding-x)
    var(--mizu-panel-padding-y);

  border: none;

  transition: opacity 0.2s ease;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-panel--disabled .mizu-panel__content,
.mizu-panel--disabled .mizu-panel__footer {
  opacity: 0.5;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-panel,
  .mizu-panel__toggle,
  .mizu-panel__chevron,
  .mizu-panel__region,
  .mizu-panel__content,
  .mizu-panel__footer {
    transition: none;
  }
}
</style>