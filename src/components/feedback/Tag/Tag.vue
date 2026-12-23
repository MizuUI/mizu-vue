<script setup>
import { computed } from 'vue'

/* ==========================================
   MizuUI - Tag
   ========================================== */

const props = defineProps({
  label: {
    type: String,
    default: '',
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

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-tag',
  `mizu-tag--${props.color}`,
])

const tagStyle = computed(() => ({
  '--mizu-tag-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))
</script>

<template>
  <span
    :class="classes"
    :style="tagStyle"
  >
    <slot>{{ label }}</slot>
  </span>
</template>

<style scoped>
/* ==========================================
   MizuUI - Tag
   ========================================== */

.mizu-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: fit-content;
  max-width: 100%;

  padding: 0.25rem 0.625rem;

  border-radius: 0.375rem;

  font-family: var(--mizu-font-family);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.4;

  white-space: nowrap;

  color: var(--mizu-tag-color);

  background: color-mix(
    in srgb,
    var(--mizu-tag-color) 15%,
    transparent
  );
}

/* ==========================================
   Default Glass
   ========================================== */

.mizu-tag--glass {
  color: var(--mizu-text);

  background: var(--mizu-glass-bg);

  border: 1px solid var(--mizu-glass-border);

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));
}

/* ==========================================
   Coloured Tags
   ========================================== */

.mizu-tag:not(.mizu-tag--glass):not(.mizu-tag--mizu) {
  background: color-mix(
    in srgb,
    var(--mizu-tag-color) 15%,
    transparent
  );

  color: color-mix(
    in srgb,
    var(--mizu-tag-color) 75%,
    var(--mizu-text)
  );
}

/* ==========================================
   Mizu Gradient
   ========================================== */

.mizu-tag--mizu {
  color: var(--mizu-text);

  background: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 18%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 18%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 18%, transparent)
  );
}

/* ==========================================
   Long Text
   ========================================== */

.mizu-tag {
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>