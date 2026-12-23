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
  background: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.3);

  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);

  box-shadow:
    0 10px 20px -8px rgba(15, 23, 42, 0.12),
    0 2px 6px rgba(15, 23, 42, 0.06);
}

/* ==========================================
   Dark Glass
   ========================================== */

@media (prefers-color-scheme: dark) {
  .mizu-card.mizu-glass {
    background: rgba(15, 23, 42, 0.4);
    border-color: rgba(255, 255, 255, 0.1);

    box-shadow:
      0 10px 20px -8px rgba(0, 0, 0, 0.3),
      0 2px 6px rgba(0, 0, 0, 0.15);
  }
}

/* ==========================================
   Glass Hover
   ========================================== */

.mizu-card.mizu-glass:hover {
  border-color: rgba(255, 255, 255, 0.4);

  box-shadow:
    0 14px 28px -10px rgba(15, 23, 42, 0.18),
    0 4px 10px rgba(15, 23, 42, 0.08);
}

@media (prefers-color-scheme: dark) {
  .mizu-card.mizu-glass:hover {
    border-color: rgba(255, 255, 255, 0.18);

    box-shadow:
      0 14px 28px -10px rgba(0, 0, 0, 0.4),
      0 4px 10px rgba(0, 0, 0, 0.2);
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