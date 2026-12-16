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
    <div v-if="$slots.footer" class="mizu-card__footer">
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
}

/* Solid appearance */
.mizu-card--solid {
  background: var(--mizu-surface);
  border: 1px solid var(--mizu-border);
}

/* Padding */
.mizu-card--padding {
  padding: 1.5rem;
}

/* Header */
.mizu-card__header {
  margin-bottom: 1rem;
  font-size: 1.125rem;
  font-weight: 600;
}

/* Content */
.mizu-card__content {
  min-width: 0;
}

/* Footer */
.mizu-card__footer {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--mizu-border);
}

/* Smooth glass hover transition */
.mizu-card.mizu-glass {
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
}
</style>