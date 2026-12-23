<script setup>
import { Button } from '@/index.js'
import pkg from '../../package.json'

const majorVersion = pkg.version.split('.')[0]

/* ==========================================
   MizuUI Documentation - AppHeader

   Sticky glass header with a frosted
   backdrop and major-version badge.
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

defineProps({
  menuOpen: {
    type: Boolean,
    default: false,
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits(['toggle-menu'])

/* ==========================================
   Configuration
   ========================================== */

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
  <header class="docs-header">

    <!-- ======================================
         Branding
         ====================================== -->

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

    <!-- ======================================
         Header Actions
         ====================================== -->

    <div class="docs-header-actions">

      <!-- Major Version -->
      <span
        class="docs-version"
        :aria-label="`MizuUI version ${majorVersion}`"
      >
        v{{ majorVersion }}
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
   MizuUI Documentation - Header
   ========================================== */

.docs-header {
  position: sticky;
  top: 0;
  z-index: 100;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding: 18px 32px;

  /* Frosted glass */
  background: color-mix(
    in srgb,
    var(--mizu-surface) 55%,
    transparent
  );

  border-bottom: 1px solid color-mix(
    in srgb,
    var(--mizu-border) 65%,
    transparent
  );

  -webkit-backdrop-filter:
    blur(24px)
    saturate(160%);

  backdrop-filter:
    blur(24px)
    saturate(160%);

  box-shadow:
    0 8px 32px rgba(15, 23, 42, 0.04);
}

/* ==========================================
   Glass Fade

   A subtle gradient extends below the
   header, softening content as it scrolls
   underneath.

   Pointer events pass through so the
   documentation remains interactive.
   ========================================== */

.docs-header::before {
  content: '';

  position: absolute;
  top: 100%;
  left: 0;
  right: 0;

  height: 28px;

  background: linear-gradient(
    to bottom,
    color-mix(
      in srgb,
      var(--mizu-surface) 18%,
      transparent
    ),
    transparent
  );

  pointer-events: none;
}

/* ==========================================
   Mizu Accent
   ========================================== */

.docs-header::after {
  content: '';

  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;

  height: 2px;

  background: var(--mizu-gradient);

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

/* ==========================================
   Branding Text
   ========================================== */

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
   Version Badge
   ========================================== */

.docs-version {
  display: inline-flex;
  align-items: center;

  padding: 6px 12px;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 999px;

  background: var(--mizu-glass-bg);

  color: var(--mizu-text);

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

  .docs-header::before {
    height: 16px;
  }
}

@media (max-width: 380px) {
  .docs-brand p {
    display: none;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .docs-header {
    scroll-behavior: auto;
  }
}
</style>