<script setup>
import { computed, useSlots } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  orientation: {
    type: String,
    default: 'horizontal',
    validator: (value) => ['horizontal', 'vertical'].includes(value),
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
})

const slots = useSlots()

const isVertical = computed(() => props.orientation === 'vertical')

// Labels are only supported on horizontal dividers
const hasLabel = computed(
  () => !isVertical.value && Boolean(props.label || slots.default)
)

const classes = computed(() => [
  'mizu-divider',
  `mizu-divider--${props.orientation}`,
  `mizu-divider--${props.color}`,
])

const dividerStyle = computed(() => ({
  '--mizu-divider-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))
</script>

<template>
  <!-- Labelled divider -->
  <div
    v-if="hasLabel"
    role="separator"
    :class="[classes, 'mizu-divider--labelled']"
    :style="dividerStyle"
  >
    <span class="mizu-divider__line" aria-hidden="true" />

    <span class="mizu-divider__label">
      <slot>{{ label }}</slot>
    </span>

    <span class="mizu-divider__line" aria-hidden="true" />
  </div>

  <!-- Plain divider: native hr -->
  <hr
    v-else
    :class="[classes, 'mizu-divider__line']"
    :style="dividerStyle"
    :aria-orientation="isVertical ? 'vertical' : undefined"
  />
</template>

<style scoped>
/* ==========================================
   MizuUI - Divider
   ========================================== */

/* Colour tokens */
.mizu-divider {
  --mizu-divider-line: color-mix(
    in srgb,
    var(--mizu-divider-color) 70%,
    transparent
  );

  --mizu-divider-glow: color-mix(
    in srgb,
    var(--mizu-divider-color) 45%,
    transparent
  );

  --mizu-divider-highlight: transparent;
}

/* Glass: a sliver of lit glass - a bright translucent
   line with a soft white bloom, and a faint slate shadow
   beneath for definition on light backgrounds.
   Matches the glass accent bar and icon badge in Toast. */
.mizu-divider--glass {
  --mizu-divider-line: color-mix(in srgb, var(--mizu-white) 90%, transparent);
  --mizu-divider-highlight: color-mix(in srgb, var(--mizu-ink) 8%, transparent);
  --mizu-divider-glow: color-mix(in srgb, var(--mizu-white) 55%, transparent);
}

@media (prefers-color-scheme: dark) {
  .mizu-divider--glass {
    --mizu-divider-line: color-mix(in srgb, var(--mizu-white) 35%, transparent);
    --mizu-divider-highlight: color-mix(in srgb, var(--mizu-shade) 35%, transparent);
    --mizu-divider-glow: color-mix(in srgb, var(--mizu-white) 12%, transparent);
  }
}

/* ==========================================
   Line Base
   ========================================== */

.mizu-divider__line {
  position: relative;
  display: block;
  flex-shrink: 0;

  box-sizing: border-box;
  margin: 0;
  padding: 0;

  border: 0;
  background: transparent;
  overflow: visible;
}

/* ==========================================
   Horizontal
   ========================================== */

.mizu-divider--horizontal.mizu-divider__line,
.mizu-divider--horizontal .mizu-divider__line {
  width: 100%;
  height: 16px;

  /* Feathered ends */
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 18%,
    #000 82%,
    transparent
  );

  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 18%,
    #000 82%,
    transparent
  );
}

.mizu-divider--horizontal.mizu-divider__line {
  margin: 0.75rem 0;
}

/* The crisp line */
.mizu-divider--horizontal.mizu-divider__line::before,
.mizu-divider--horizontal .mizu-divider__line::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;

  height: 1px;
  transform: translateY(-50%);

  background: var(--mizu-divider-line);
  box-shadow: 0 1px 0 var(--mizu-divider-highlight);
}

/* The feathered glow above and below */
.mizu-divider--horizontal.mizu-divider__line::after,
.mizu-divider--horizontal .mizu-divider__line::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;

  height: 6px;
  transform: translateY(-50%);

  background: var(--mizu-divider-glow);
  filter: blur(3px);

  pointer-events: none;
}

/* ==========================================
   Labelled
   ========================================== */

.mizu-divider--labelled {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  width: 100%;
  margin: 0.75rem 0;
}

.mizu-divider--labelled .mizu-divider__line {
  flex: 1;
  width: auto;
}

.mizu-divider__label {
  flex-shrink: 0;

  font-family: var(--mizu-font-family);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;

  color: var(--mizu-text-muted);
}

.mizu-divider--labelled:not(.mizu-divider--glass) .mizu-divider__label {
  color: var(--mizu-divider-color);
}

.mizu-divider--mizu .mizu-divider__label {
  background: var(--mizu-gradient);
  background-clip: text;
  -webkit-background-clip: text;

  color: transparent;
  -webkit-text-fill-color: transparent;
}

/* ==========================================
   Vertical
   ========================================== */

.mizu-divider--vertical.mizu-divider__line {
  display: inline-block;
  align-self: stretch;

  width: 16px;
  height: auto;
  min-height: 1.5em;
  margin: 0 0.5rem;

  vertical-align: middle;

  /* Feathered ends */
  -webkit-mask-image: linear-gradient(
    180deg,
    transparent,
    #000 18%,
    #000 82%,
    transparent
  );

  mask-image: linear-gradient(
    180deg,
    transparent,
    #000 18%,
    #000 82%,
    transparent
  );
}

.mizu-divider--vertical.mizu-divider__line::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;

  width: 1px;
  transform: translateX(-50%);

  background: var(--mizu-divider-line);
  box-shadow: 1px 0 0 var(--mizu-divider-highlight);
}

.mizu-divider--vertical.mizu-divider__line::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;

  width: 6px;
  transform: translateX(-50%);

  background: var(--mizu-divider-glow);
  filter: blur(3px);

  pointer-events: none;
}

/* ==========================================
   Mizu Gradient (horizontal)
   ========================================== */

.mizu-divider--horizontal.mizu-divider--mizu.mizu-divider__line::before,
.mizu-divider--horizontal.mizu-divider--mizu .mizu-divider__line::before {
  background: var(--mizu-gradient);
}

.mizu-divider--horizontal.mizu-divider--mizu.mizu-divider__line::after,
.mizu-divider--horizontal.mizu-divider--mizu .mizu-divider__line::after {
  background: var(--mizu-gradient);
  opacity: 0.45;
}

/* Vertical Mizu uses the solid brand colour */
.mizu-divider--vertical.mizu-divider--mizu {
  --mizu-divider-color: var(--mizu-mizu);
}
</style>