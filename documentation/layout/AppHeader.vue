<script setup>
import { version } from '../../package.json'
import { Button } from '@/index.js'

/* ==========================================
   MizuUI Documentation - AppHeader
   ========================================== */

defineProps({
  menuOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle-menu'])

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
  <header class="docs-header">
    <!-- Branding -->
    <div class="docs-brand">
      <div class="docs-logo">
        <img
          :src="`${baseUrl}logo-light.png`"
          alt="MizuUI"
          class="docs-logo-light"
        />

        <img
          :src="`${baseUrl}logo-dark.png`"
          alt="MizuUI"
          class="docs-logo-dark"
        />
      </div>

      <div class="docs-brand-text">
        <h1>MizuUI</h1>
        <p>Vue Component Library</p>
      </div>
    </div>

    <!-- Header Actions -->
    <div class="docs-header-actions">
      <span class="docs-version">
        v{{ version }}
      </span>

      <!-- Mobile Navigation -->
      <Button
        class="docs-menu-button"
        :icon="menuOpen ? 'mi mi-times' : 'mi mi-bars'"
        color="glass"
        variant="glass"
        rounded
        :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
        :aria-expanded="menuOpen"
        aria-controls="docs-mobile-navigation"
        @click="emit('toggle-menu')"
      />
    </div>
  </header>
</template>

<style scoped>
/* ==========================================
   Header
   ========================================== */

.docs-header {
  position: relative;
  z-index: 20;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding: 18px 32px;

  background: var(--mizu-glass-bg);

  border-bottom: 1px solid var(--mizu-border);

  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
}

/* ==========================================
   Subtle Mizu Accent
   ========================================== */

.docs-header::after {
  content: '';

  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;

  height: 2px;

  background: linear-gradient(
    90deg,
    rgba(32, 200, 255, 0.65),
    rgba(139, 77, 255, 0.65) 65%,
    rgba(237, 56, 255, 0.65)
  );

  opacity: 0.65;
  pointer-events: none;
}

/* ==========================================
   Branding
   ========================================== */

.docs-brand {
  display: flex;
  align-items: center;
  gap: 12px;

  min-width: 0;
}

.docs-logo {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;

  flex-shrink: 0;
}

.docs-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.docs-logo-light {
  display: block;
}

.docs-logo-dark {
  display: none;
}

@media (prefers-color-scheme: dark) {
  .docs-logo-light {
    display: none;
  }

  .docs-logo-dark {
    display: block;
  }
}

.docs-brand-text {
  min-width: 0;
}

.docs-brand h1 {
  margin: 0;

  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.025em;

  color: var(--mizu-text);
}

.docs-brand p {
  margin: 2px 0 0;

  font-size: 12px;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Header Actions
   ========================================== */

.docs-header-actions {
  display: flex;
  align-items: center;
  gap: 12px;

  flex-shrink: 0;
}

/* ==========================================
   Version
   ========================================== */

.docs-version {
  display: inline-flex;
  align-items: center;

  padding: 6px 12px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 999px;

  background: var(--mizu-glass-bg);

  color: var(--mizu-text-muted);

  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

/* ==========================================
   Mobile Menu
   ========================================== */

.docs-menu-button {
  display: none;
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 768px) {
  .docs-header {
    padding: 12px 16px;
  }

  .docs-logo {
    width: 38px;
    height: 38px;
  }

  .docs-brand h1 {
    font-size: 18px;
  }

  .docs-brand p {
    font-size: 11px;
  }

  .docs-header-actions {
    gap: 8px;
  }

  .docs-version {
    padding: 5px 9px;
    font-size: 11px;
  }

  .docs-menu-button {
    display: inline-flex;
  }
}

@media (max-width: 380px) {
  .docs-brand p {
    display: none;
  }
}
</style>