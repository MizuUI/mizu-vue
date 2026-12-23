<script setup>
defineProps({
  glass: {
    type: Boolean,
    default: true,
  },

  padding: {
    type: Boolean,
    default: true,
  },
})
</script>

<template>
  <div
    class="mizu-component mizu-card"
    :class="{
      'mizu-glass': glass,
      'mizu-card--solid': !glass,
      'mizu-card--padding': padding,
    }"
  >
    <!-- Optional header -->
    <div v-if="$slots.header" class="mizu-card__header">
      <slot name="header" />
    </div>

    <!-- Main content -->
    <div class="mizu-card__content">
      <slot />
    </div>

    <!-- Optional footer -->
    <div
      v-if="$slots.footer"
      class="mizu-card__footer"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Card
   ========================================== */

.mizu-card {
  width: 100%;
  min-width: 0;

  border-radius: 1rem;
  overflow: hidden;

  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
}

/* ==========================================
   Glass Appearance
   ========================================== */

.mizu-card.mizu-glass {
  background: color-mix(in srgb, var(--mizu-white) 40%, transparent);
  border: 1px solid color-mix(in srgb, var(--mizu-white) 30%, transparent);

  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);

  box-shadow:
    0 10px 20px -8px color-mix(in srgb, var(--mizu-ink) 12%, transparent),
    0 2px 6px color-mix(in srgb, var(--mizu-ink) 6%, transparent);
}

/* ==========================================
   Dark Glass
   ========================================== */

@media (prefers-color-scheme: dark) {
  .mizu-card.mizu-glass {
    background: color-mix(in srgb, var(--mizu-ink) 40%, transparent);
    border-color: color-mix(in srgb, var(--mizu-white) 10%, transparent);

    box-shadow:
      0 10px 20px -8px color-mix(in srgb, var(--mizu-shade) 30%, transparent),
      0 2px 6px color-mix(in srgb, var(--mizu-shade) 15%, transparent);
  }
}

/* ==========================================
   Glass Hover
   ========================================== */

.mizu-card.mizu-glass:hover {
  border-color: color-mix(in srgb, var(--mizu-white) 40%, transparent);

  box-shadow:
    0 14px 28px -10px color-mix(in srgb, var(--mizu-ink) 18%, transparent),
    0 4px 10px color-mix(in srgb, var(--mizu-ink) 8%, transparent);
}

@media (prefers-color-scheme: dark) {
  .mizu-card.mizu-glass:hover {
    border-color: color-mix(in srgb, var(--mizu-white) 18%, transparent);

    box-shadow:
      0 14px 28px -10px color-mix(in srgb, var(--mizu-shade) 40%, transparent),
      0 4px 10px color-mix(in srgb, var(--mizu-shade) 20%, transparent);
  }
}

/* ==========================================
   Solid Appearance
   ========================================== */

.mizu-card--solid {
  background: var(--mizu-surface);
  border: 1px solid var(--mizu-border);
}

/* ==========================================
   Padding
   ========================================== */

.mizu-card--padding {
  padding: 1.5rem;
}

/* ==========================================
   Header
   ========================================== */

.mizu-card__header {
  margin-bottom: 1rem;

  font-size: 1.125rem;
  font-weight: 600;
}

/* ==========================================
   Content
   ========================================== */

.mizu-card__content {
  min-width: 0;
}

/* ==========================================
   Footer
   ========================================== */

.mizu-card__footer {
  margin-top: 1.5rem;
  padding-top: 1rem;

  border-top: 1px solid var(--mizu-border);
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-card {
    transition: none;
  }
}
</style>