<script>
/* Module scope: referenced by defineProps() validators */
const COLORS = [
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
]

const VARIANTS = ['glass', 'solid']
</script>

<script setup>
import {
  computed,
  inject,
  ref,
  useId,
  watch,
} from 'vue'
import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Accordion Panel

   Use inside Accordion. Also works standalone
   as a simple collapsible (local open state).
   ========================================== */

const props = defineProps({
  value: {
    type: [String, Number],
    required: true,
  },

  title: {
    type: String,
    default: '',
  },

  icon: {
    type: String,
    default: '',
  },

  // Overrides the Accordion colour when set
  color: {
    type: String,
    default: null,
    validator: (value) =>
      value === null || COLORS.includes(value),
  },

  // Overrides the Accordion variant when set
  variant: {
    type: String,
    default: null,
    validator: (value) =>
      value === null || VARIANTS.includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },
})

const group = inject('mizu-accordion', null)

const triggerRef = ref(null)
const localOpen = ref(false)

const id = useId()
const triggerId = `${id}-header`
const regionId = `${id}-content`

/* ==========================================
   State
   ========================================== */

const isOpen = computed(() =>
  group ? group.isOpen(props.value) : localOpen.value
)

const isDisabled = computed(
  () => props.disabled || Boolean(group?.disabled.value)
)

const resolvedColor = computed(
  () => props.color || group?.color.value || 'glass'
)

const resolvedVariant = computed(
  () => props.variant || group?.variant.value || 'glass'
)

const isGlass = computed(
  () => resolvedVariant.value === 'glass'
)

const headingLevel = computed(
  () => group?.headingLevel.value ?? 3
)

function toggle() {
  if (isDisabled.value) return

  if (group) {
    group.toggle(props.value)
  } else {
    localOpen.value = !localOpen.value
  }
}

/* ==========================================
   Settled State

   Content is clipped while animating, then
   allowed to overflow once fully open, so
   focus rings and popups are not cut off.
   ========================================== */

function prefersReducedMotion() {
  return window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches
}

const isSettled = ref(isOpen.value)

watch(isOpen, (open) => {
  isSettled.value = false

  if (open && prefersReducedMotion()) {
    isSettled.value = true
  }
})

function handleTransitionEnd(event) {
  if (
    event.target === event.currentTarget &&
    event.propertyName === 'grid-template-rows'
  ) {
    isSettled.value = isOpen.value
  }
}

/* ==========================================
   Appearance

   Panel-local variables, derived from tokens:

   --mizu-accordion-accent  colour for tints and badge
   --mizu-accordion-fg      icon / chevron colour (glass)
   --mizu-accordion-tint    wash / solid fill
                            (colour or gradient)
   --mizu-accordion-glow    open-state glow
   --mizu-accordion-ring    optional inner rim (glass)
   --mizu-accordion-line    header / content separator
   ========================================== */

const panelClasses = computed(() => [
  'mizu-accordion-panel',
  `mizu-accordion-panel--color-${resolvedColor.value}`,
  {
    'mizu-glass': isGlass.value,
    'mizu-accordion-panel--solid': !isGlass.value,
    'mizu-accordion-panel--open': isOpen.value,
    'mizu-accordion-panel--settled':
      isOpen.value && isSettled.value,
    'mizu-accordion-panel--disabled': isDisabled.value,
  },
])

const panelStyle = computed(() => {
  const color = resolvedColor.value

  if (color === 'glass') {
    return {
      '--mizu-accordion-accent': 'var(--mizu-text-muted)',
      '--mizu-accordion-fg': 'var(--mizu-text)',
      '--mizu-accordion-tint': 'var(--mizu-text-muted)',
      '--mizu-accordion-glow':
        'color-mix(in srgb, var(--mizu-text-muted) 25%, transparent)',
      '--mizu-accordion-ring':
        'color-mix(in srgb, var(--mizu-text) 8%, transparent)',
    }
  }

  if (color === 'mizu') {
    return {
      '--mizu-accordion-accent': 'var(--mizu-mizu)',
      '--mizu-accordion-fg': 'var(--mizu-mizu)',
      '--mizu-accordion-tint': 'var(--mizu-gradient)',
      '--mizu-accordion-glow': 'var(--mizu-glow)',
      '--mizu-accordion-line': 'var(--mizu-gradient)',
    }
  }

  const token = `var(--mizu-${color})`

  // Black and white icons would vanish in one mode
  const fg =
    color === 'black' || color === 'white'
      ? 'var(--mizu-text)'
      : token

  return {
    '--mizu-accordion-accent': token,
    '--mizu-accordion-fg': fg,
    '--mizu-accordion-tint': token,
    '--mizu-accordion-glow':
      `color-mix(in srgb, ${token} 30%, transparent)`,
    '--mizu-accordion-line':
      `color-mix(in srgb, ${token} 35%, transparent)`,
  }
})

/* ==========================================
   Public API
   ========================================== */

function focus() {
  triggerRef.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <div
    :class="panelClasses"
    :style="panelStyle"
  >
    <!-- Header -->
    <div
      class="mizu-accordion-panel__heading"
      role="heading"
      :aria-level="headingLevel"
    >
      <button
        :id="triggerId"
        ref="triggerRef"
        type="button"
        class="mizu-accordion-panel__trigger"
        :aria-expanded="String(isOpen)"
        :aria-controls="regionId"
        :disabled="isDisabled"
        @click="toggle"
      >
        <span
          v-if="icon"
          class="mizu-accordion-panel__icon"
          aria-hidden="true"
        >
          <Icon :name="icon" />
        </span>

        <span class="mizu-accordion-panel__title">
          <slot
            name="header"
            :open="isOpen"
          >
            {{ title }}
          </slot>
        </span>

        <span
          class="mizu-accordion-panel__chevron"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.25"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
    </div>

    <!-- Content -->
    <div
      :id="regionId"
      class="mizu-accordion-panel__region"
      role="region"
      :aria-labelledby="triggerId"
      :inert="isOpen ? undefined : ''"
      @transitionend="handleTransitionEnd"
    >
      <div class="mizu-accordion-panel__clip">
        <div class="mizu-accordion-panel__content">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Accordion Panel

   Glass variant: base material from glass.css.
   Solid variant: opaque surface, coloured header.
   No overflow: hidden - it clips the shared
   glass edge (::after) and focus rings.
   ========================================== */

.mizu-accordion-panel {
  position: relative;

  border-radius: 1rem;

  color: var(--mizu-text);
  font-family: var(--mizu-font-family);
}

/* Lift a fully open panel so popups inside it
   are not covered by the next panel */
.mizu-accordion-panel--settled {
  z-index: 1;
}

.mizu-accordion-panel--disabled {
  opacity: 0.55;
}

/* ==========================================
   Glass Variant - Surface

   The panel holds content, so it should not
   brighten when the pointer is over it.
   Header hover is handled on the trigger.
   ========================================== */

.mizu-accordion-panel.mizu-glass,
.mizu-accordion-panel.mizu-glass:hover {
  background:
    var(--mizu-glass-highlight),
    var(--mizu-glass-fill);

  box-shadow:
    var(--mizu-glass-shadow),
    inset 0 0 0 1px var(--mizu-accordion-ring, transparent),
    0 6px 18px var(--mizu-glass-shadow-color);
}

.mizu-accordion-panel--open.mizu-glass,
.mizu-accordion-panel--open.mizu-glass:hover {
  box-shadow:
    var(--mizu-glass-shadow),
    inset 0 0 0 1px var(--mizu-accordion-ring, transparent),
    0 10px 28px var(--mizu-glass-shadow-color),
    0 4px 20px var(--mizu-accordion-glow);
}

/* ==========================================
   Glass Variant - Colour Wash

   Strongest at the header, fading down the
   panel. ::after is reserved for the shared
   glass edge.
   ========================================== */

.mizu-accordion-panel.mizu-glass::before {
  content: '';

  position: absolute;
  inset: 0;
  z-index: -1;

  border-radius: inherit;

  background: var(--mizu-accordion-tint, none);
  opacity: 0.16;

  -webkit-mask-image: linear-gradient(
    170deg,
    #000 0%,
    color-mix(in srgb, var(--mizu-shade) 35%, transparent) 45%,
    color-mix(in srgb, var(--mizu-shade) 10%, transparent) 100%
  );

  mask-image: linear-gradient(
    170deg,
    #000 0%,
    color-mix(in srgb, var(--mizu-shade) 35%, transparent) 45%,
    color-mix(in srgb, var(--mizu-shade) 10%, transparent) 100%
  );

  pointer-events: none;

  transition: opacity 0.25s ease;
}

.mizu-accordion-panel--open.mizu-glass::before {
  opacity: 0.22;
}

/* ==========================================
   Header
   ========================================== */

.mizu-accordion-panel__heading {
  margin: 0;
  border-radius: inherit;
}

.mizu-accordion-panel__trigger {
  --mizu-accordion-hover: color-mix(
    in srgb,
    var(--mizu-accordion-accent) 8%,
    transparent
  );

  display: flex;
  align-items: center;
  gap: 0.75rem;

  width: 100%;
  min-height: var(--mizu-control-height-lg);

  padding: 0.85rem 1rem 0.85rem 1.25rem;

  border: 0;
  border-radius: inherit;

  background: transparent;
  color: inherit;

  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.4;
  text-align: left;

  cursor: pointer;

  transition:
    background 0.2s ease,
    border-radius 0.2s ease;
}

.mizu-accordion-panel__trigger:hover:not(:disabled) {
  background: var(--mizu-accordion-hover);
}

.mizu-accordion-panel__trigger:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}

.mizu-accordion-panel__trigger:disabled {
  cursor: not-allowed;
}

.mizu-accordion-panel--open .mizu-accordion-panel__trigger {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}

/* ==========================================
   Leading Icon
   ========================================== */

.mizu-accordion-panel__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  color: var(--mizu-accordion-fg);
  font-size: 1.1rem;
}

/* ==========================================
   Title
   ========================================== */

.mizu-accordion-panel__title {
  flex: 1;
  min-width: 0;

  overflow-wrap: anywhere;
}

/* ==========================================
   Chevron Badge

   The badge stays still; only the arrow
   rotates, so the top light catch is kept.
   ========================================== */

.mizu-accordion-panel__chevron {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 1.75rem;
  height: 1.75rem;

  border-radius: 50%;

  background: color-mix(
    in srgb,
    var(--mizu-accordion-accent) 16%,
    var(--mizu-glass-bg)
  );

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 35%, transparent),
    inset 0 0 0 1px var(--mizu-glass-border),
    0 0 12px var(--mizu-accordion-glow);

  color: var(--mizu-accordion-fg);
}

.mizu-accordion-panel__chevron svg {
  width: 14px;
  height: 14px;

  transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-accordion-panel--open .mizu-accordion-panel__chevron svg {
  transform: rotate(180deg);
}

/* ==========================================
   Content Region

   Animates open and closed by transitioning
   the grid row from 0fr to 1fr.
   ========================================== */

.mizu-accordion-panel__region {
  display: grid;
  grid-template-rows: 0fr;

  transition: grid-template-rows 0.28s cubic-bezier(0.2, 0.9, 0.3, 1);
}

.mizu-accordion-panel--open .mizu-accordion-panel__region {
  grid-template-rows: 1fr;
}

.mizu-accordion-panel__clip {
  min-height: 0;
  overflow: hidden;
}

.mizu-accordion-panel--settled .mizu-accordion-panel__clip {
  overflow: visible;
}

.mizu-accordion-panel__content {
  position: relative;

  padding: 1rem 1.25rem 1.15rem;

  font-size: 0.9rem;
  line-height: 1.6;
}

/* Separator between header and content */
.mizu-accordion-panel__content::before {
  content: '';

  position: absolute;
  top: 0;
  left: 1.25rem;
  right: 1.25rem;

  height: 1px;

  background: var(--mizu-accordion-line);
  box-shadow: 0 1px 0 var(--mizu-accordion-line-shadow, transparent);
}

/* ==========================================
   Solid Variant

   Opaque surface with a filled header,
   matching the solid Button.
   ========================================== */

.mizu-accordion-panel--solid {
  --mizu-accordion-solid-bg: var(--mizu-accordion-tint);
  --mizu-accordion-solid-fg: var(--mizu-white);
  --mizu-accordion-solid-hover:
    linear-gradient(color-mix(in srgb, var(--mizu-shade) 12%, transparent), color-mix(in srgb, var(--mizu-shade) 12%, transparent)),
    var(--mizu-accordion-solid-bg);

  background: var(--mizu-surface);

  box-shadow:
    inset 0 0 0 1px var(--mizu-border),
    0 1px 2px color-mix(in srgb, var(--mizu-ink) 8%, transparent),
    0 6px 18px var(--mizu-glass-shadow-color);

  transition: box-shadow 0.25s ease;
}

.mizu-accordion-panel--solid.mizu-accordion-panel--open {
  box-shadow:
    inset 0 0 0 1px var(--mizu-border),
    0 10px 28px var(--mizu-glass-shadow-color),
    0 4px 20px var(--mizu-accordion-glow);
}

/* White needs dark text, as on Button */
.mizu-accordion-panel--solid.mizu-accordion-panel--color-white {
  --mizu-accordion-solid-fg: var(--mizu-black);
}

/* Neutral solid: a plain surface header */
.mizu-accordion-panel--solid.mizu-accordion-panel--color-glass {
  --mizu-accordion-solid-bg: var(--mizu-surface);
  --mizu-accordion-solid-fg: var(--mizu-text);
  --mizu-accordion-solid-hover: color-mix(
    in srgb,
    var(--mizu-text) 5%,
    var(--mizu-surface)
  );
}

/* Header fill - hover darkens with an overlay,
   which works for colours and the gradient */
.mizu-accordion-panel--solid .mizu-accordion-panel__trigger {
  background: var(--mizu-accordion-solid-bg);
  color: var(--mizu-accordion-solid-fg);
}

.mizu-accordion-panel--solid .mizu-accordion-panel__trigger:hover:not(:disabled) {
  background: var(--mizu-accordion-solid-hover);
}

/* Focus ring outside, so it shows on coloured fills */
.mizu-accordion-panel--solid .mizu-accordion-panel__trigger:focus-visible {
  outline-offset: 2px;
}

/* Mizu gradient header, matching solid Mizu Button */
.mizu-accordion-panel--solid.mizu-accordion-panel--color-mizu .mizu-accordion-panel__trigger {
  text-shadow: 0 1px 1px color-mix(in srgb, var(--mizu-shade) 15%, transparent);
}

/* Icon and chevron follow the header text */
.mizu-accordion-panel--solid .mizu-accordion-panel__icon,
.mizu-accordion-panel--solid .mizu-accordion-panel__chevron {
  color: var(--mizu-accordion-solid-fg);
}

/* Chevron: a white glass bead over the colour */
.mizu-accordion-panel--solid .mizu-accordion-panel__chevron {
  background: color-mix(in srgb, var(--mizu-white) 20%, transparent);

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 35%, transparent),
    inset 0 0 0 1px color-mix(in srgb, var(--mizu-white) 30%, transparent);
}

/* Light headers need a darker bead */
.mizu-accordion-panel--solid.mizu-accordion-panel--color-white .mizu-accordion-panel__chevron,
.mizu-accordion-panel--solid.mizu-accordion-panel--color-glass .mizu-accordion-panel__chevron {
  background: color-mix(in srgb, var(--mizu-text) 8%, transparent);

  box-shadow: inset 0 0 0 1px var(--mizu-border);
}

/* The coloured header already separates content */
.mizu-accordion-panel--solid .mizu-accordion-panel__content::before {
  display: none;
}

/* Except on light headers, which need a line */
.mizu-accordion-panel--solid.mizu-accordion-panel--color-white .mizu-accordion-panel__content::before,
.mizu-accordion-panel--solid.mizu-accordion-panel--color-glass .mizu-accordion-panel__content::before {
  display: block;

  left: 0;
  right: 0;

  background: var(--mizu-border);
  box-shadow: none;
}

/* ==========================================
   Dark Mode
   ========================================== */

@media (prefers-color-scheme: dark) {
  .mizu-accordion-panel.mizu-glass::before {
    opacity: 0.22;
  }

  .mizu-accordion-panel--open.mizu-glass::before {
    opacity: 0.3;
  }

  .mizu-accordion-panel__chevron {
    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 12%, transparent),
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 14px var(--mizu-accordion-glow);
  }
}

/* ==========================================
   Neutral Glass

   Placed after Dark Mode; extra classes so it
   wins in both colour schemes.
   ========================================== */

.mizu-accordion-panel.mizu-glass.mizu-accordion-panel--color-glass::before {
  opacity: 0.08;
}

.mizu-accordion-panel.mizu-glass.mizu-accordion-panel--color-glass.mizu-accordion-panel--open::before {
  opacity: 0.12;
}

/* Hover: a brighter pane of glass, not grey */
.mizu-glass.mizu-accordion-panel--color-glass .mizu-accordion-panel__trigger {
  --mizu-accordion-hover: color-mix(in srgb, var(--mizu-white) 22%, transparent);
}

/* Separator: a lit line with a faint shadow,
   matching the glass Divider */
.mizu-glass.mizu-accordion-panel--color-glass {
  --mizu-accordion-line: color-mix(in srgb, var(--mizu-white) 90%, transparent);
  --mizu-accordion-line-shadow: color-mix(in srgb, var(--mizu-ink) 8%, transparent);
}

/* Chevron: a frosted bead, matching Toast */
.mizu-glass.mizu-accordion-panel--color-glass .mizu-accordion-panel__chevron {
  background:
    radial-gradient(
      120% 90% at 50% 0%,
      color-mix(in srgb, var(--mizu-white) 85%, transparent) 0%,
      color-mix(in srgb, var(--mizu-white) 35%, transparent) 55%,
      color-mix(in srgb, var(--mizu-white) 50%, transparent) 100%
    );

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 90%, transparent),
    inset 0 -1px 2px color-mix(in srgb, var(--mizu-white) 40%, transparent),
    inset 0 0 0 1px var(--mizu-accordion-ring),
    0 0 12px color-mix(in srgb, var(--mizu-white) 55%, transparent);
}

@media (prefers-color-scheme: dark) {
  .mizu-glass.mizu-accordion-panel--color-glass .mizu-accordion-panel__trigger {
    --mizu-accordion-hover: color-mix(in srgb, var(--mizu-white) 6%, transparent);
  }

  .mizu-glass.mizu-accordion-panel--color-glass {
    --mizu-accordion-line: color-mix(in srgb, var(--mizu-white) 35%, transparent);
    --mizu-accordion-line-shadow: color-mix(in srgb, var(--mizu-shade) 35%, transparent);
  }

  .mizu-glass.mizu-accordion-panel--color-glass .mizu-accordion-panel__chevron {
    background:
      radial-gradient(
        120% 90% at 50% 0%,
        color-mix(in srgb, var(--mizu-white) 30%, transparent) 0%,
        color-mix(in srgb, var(--mizu-white) 10%, transparent) 55%,
        color-mix(in srgb, var(--mizu-white) 18%, transparent) 100%
      );

    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
      inset 0 0 0 1px var(--mizu-glass-border),
      0 0 14px color-mix(in srgb, var(--mizu-white) 12%, transparent);
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-accordion-panel--solid,
  .mizu-accordion-panel.mizu-glass::before,
  .mizu-accordion-panel__trigger,
  .mizu-accordion-panel__chevron svg,
  .mizu-accordion-panel__region {
    transition: none;
  }
}

/* ==========================================
   Browser Fallback
   ========================================== */

@supports not (
  (backdrop-filter: blur(1px)) or
  (-webkit-backdrop-filter: blur(1px))
) {
  .mizu-accordion-panel.mizu-glass,
  .mizu-accordion-panel.mizu-glass:hover {
    background: var(--mizu-surface);
  }
}
</style>