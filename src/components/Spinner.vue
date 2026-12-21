<script setup>
import { computed } from 'vue'

/* ==========================================
   MizuUI - Spinner
   ========================================== */

const props = defineProps({
  variant: {
    type: String,
    default: 'ring',
    validator: (value) =>
      ['ring', 'dots', 'pulse', 'orbit'].includes(value),
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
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

  glass: {
    type: Boolean,
    default: false,
  },

  label: {
    type: String,
    default: '',
  },

  speed: {
    type: String,
    default: 'normal',
    validator: (value) =>
      ['slow', 'normal', 'fast'].includes(value),
  },
})

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-spinner',
  `mizu-spinner--${props.variant}`,
  `mizu-spinner--${props.size}`,
  `mizu-spinner--${props.speed}`,
  `mizu-spinner--${props.color}`,
  {
    'mizu-glass': props.glass,
    'mizu-spinner--glass': props.glass,
  },
])
</script>

<template>
  <div
    :class="classes"
    role="status"
    :aria-label="label || 'Loading'"
    aria-live="polite"
  >
    <!-- ======================================
         Animation
         ====================================== -->

    <span
      class="mizu-spinner__visual"
      aria-hidden="true"
    >
      <!-- Ring -->
      <span
        v-if="variant === 'ring'"
        class="mizu-spinner__ring"
      />

      <!-- Dots -->
      <span
        v-else-if="variant === 'dots'"
        class="mizu-spinner__dots"
      >
        <span
          v-for="dot in 3"
          :key="dot"
          class="mizu-spinner__dot"
        />
      </span>

      <!-- Pulse -->
      <span
        v-else-if="variant === 'pulse'"
        class="mizu-spinner__pulse"
      >
        <span class="mizu-spinner__pulse-ring" />
        <span class="mizu-spinner__pulse-core" />
      </span>

      <!-- Orbit -->
      <span
        v-else-if="variant === 'orbit'"
        class="mizu-spinner__orbit"
      >
        <span class="mizu-spinner__orbit-track" />
        <span class="mizu-spinner__orbit-dot" />
        <span class="mizu-spinner__orbit-core" />
      </span>
    </span>

    <!-- Optional Label -->
    <span
      v-if="label"
      class="mizu-spinner__label"
    >
      {{ label }}
    </span>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Spinner
   ========================================== */

.mizu-spinner {
  --mizu-spinner-size: 2rem;
  --mizu-spinner-stroke: 3px;
  --mizu-spinner-duration: 1s;

  --mizu-spinner-color: var(--mizu-mizu);
  --mizu-spinner-gradient: var(--mizu-gradient);

  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  width: fit-content;
  max-width: 100%;

  color: var(--mizu-spinner-color);

  font-family: var(--mizu-font-family);
  vertical-align: middle;
}

/* ==========================================
   Colours

   All colours reference shared MizuUI tokens.
   ========================================== */

.mizu-spinner--mizu {
  --mizu-spinner-color: var(--mizu-mizu);
}

.mizu-spinner--blue {
  --mizu-spinner-color: var(--mizu-blue);
}

.mizu-spinner--green {
  --mizu-spinner-color: var(--mizu-green);
}

.mizu-spinner--red {
  --mizu-spinner-color: var(--mizu-red);
}

.mizu-spinner--amber {
  --mizu-spinner-color: var(--mizu-amber);
}

.mizu-spinner--cyan {
  --mizu-spinner-color: var(--mizu-cyan);
}

.mizu-spinner--purple {
  --mizu-spinner-color: var(--mizu-purple);
}

.mizu-spinner--gray {
  --mizu-spinner-color: var(--mizu-gray);
}

.mizu-spinner--black {
  --mizu-spinner-color: var(--mizu-black);
}

.mizu-spinner--white {
  --mizu-spinner-color: var(--mizu-white);
}

.mizu-spinner--pink {
  --mizu-spinner-color: var(--mizu-pink);
}

/* ==========================================
   Sizes
   ========================================== */

.mizu-spinner--sm {
  --mizu-spinner-size: 1.25rem;
  --mizu-spinner-stroke: 2px;
}

.mizu-spinner--md {
  --mizu-spinner-size: 2rem;
  --mizu-spinner-stroke: 3px;
}

.mizu-spinner--lg {
  --mizu-spinner-size: 3rem;
  --mizu-spinner-stroke: 4px;
}

/* ==========================================
   Animation Speed
   ========================================== */

.mizu-spinner--slow {
  --mizu-spinner-duration: 1.6s;
}

.mizu-spinner--normal {
  --mizu-spinner-duration: 1s;
}

.mizu-spinner--fast {
  --mizu-spinner-duration: 0.65s;
}

/* ==========================================
   Glass

   Reuses MizuUI's shared glass material.
   ========================================== */

.mizu-spinner--glass {
  padding: 1rem 1.25rem;
  border-radius: 1.25rem;
}

.mizu-spinner--glass.mizu-spinner--sm {
  padding: 0.75rem;
  border-radius: 1rem;
}

.mizu-spinner--glass.mizu-spinner--lg {
  padding: 1.5rem 1.75rem;
  border-radius: 1.5rem;
}

/* ==========================================
   Visual Container
   ========================================== */

.mizu-spinner__visual {
  position: relative;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: var(--mizu-spinner-size);
  height: var(--mizu-spinner-size);

  flex-shrink: 0;
}

/* ==========================================
   Ring
   ========================================== */

.mizu-spinner__ring {
  width: 100%;
  height: 100%;

  box-sizing: border-box;

  border:
    var(--mizu-spinner-stroke)
    solid currentColor;

  border-right-color: transparent;
  border-bottom-color: transparent;

  border-radius: 50%;

  animation:
    mizu-spinner-rotate
    var(--mizu-spinner-duration)
    linear infinite;
}

/* ==========================================
   Mizu Gradient Ring
   ========================================== */

.mizu-spinner--mizu .mizu-spinner__ring {
  border: none;

  background: var(--mizu-spinner-gradient);

  -webkit-mask:
    radial-gradient(
      farthest-side,
      transparent calc(
        100% - var(--mizu-spinner-stroke)
      ),
      #000 calc(
        100% - var(--mizu-spinner-stroke) + 1px
      )
    );

  mask:
    radial-gradient(
      farthest-side,
      transparent calc(
        100% - var(--mizu-spinner-stroke)
      ),
      #000 calc(
        100% - var(--mizu-spinner-stroke) + 1px
      )
    );
}

/* ==========================================
   Dots
   ========================================== */

.mizu-spinner__dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.2em;

  width: 100%;
  height: 100%;
}

.mizu-spinner__dot {
  width: 24%;
  aspect-ratio: 1;

  border-radius: 50%;
  background: currentColor;

  animation:
    mizu-spinner-dot
    calc(var(--mizu-spinner-duration) * 1.2)
    ease-in-out infinite;
}

.mizu-spinner__dot:nth-child(2) {
  animation-delay: -0.2s;
}

.mizu-spinner__dot:nth-child(3) {
  animation-delay: -0.4s;
}

/* ==========================================
   Pulse
   ========================================== */

.mizu-spinner__pulse {
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;
}

.mizu-spinner__pulse-ring {
  position: absolute;
  inset: 0;

  border-radius: 50%;
  background: currentColor;

  opacity: 0.25;

  animation:
    mizu-spinner-pulse
    calc(var(--mizu-spinner-duration) * 1.5)
    ease-out infinite;
}

.mizu-spinner__pulse-core {
  width: 45%;
  height: 45%;

  border-radius: 50%;
  background: currentColor;
}

/* ==========================================
   Orbit
   ========================================== */

.mizu-spinner__orbit {
  position: relative;

  display: block;
  width: 100%;
  height: 100%;

  animation:
    mizu-spinner-rotate
    calc(var(--mizu-spinner-duration) * 1.4)
    linear infinite;
}

.mizu-spinner__orbit-track {
  position: absolute;
  inset: 0;

  border: 1px solid currentColor;
  border-radius: 50%;

  opacity: 0.25;
}

.mizu-spinner__orbit-dot {
  position: absolute;
  top: 0;
  left: 50%;

  width: 25%;
  height: 25%;

  border-radius: 50%;
  background: currentColor;

  transform: translate(-50%, -25%);

  box-shadow:
    0 0 8px currentColor;
}

.mizu-spinner__orbit-core {
  position: absolute;
  top: 50%;
  left: 50%;

  width: 20%;
  height: 20%;

  border-radius: 50%;
  background: currentColor;

  transform: translate(-50%, -50%);
}

/* ==========================================
   Mizu Brand Gradient
   ========================================== */

.mizu-spinner--mizu .mizu-spinner__dot,
.mizu-spinner--mizu .mizu-spinner__pulse-core,
.mizu-spinner--mizu .mizu-spinner__orbit-dot,
.mizu-spinner--mizu .mizu-spinner__orbit-core {
  background: var(--mizu-gradient);
}

/* ==========================================
   Label
   ========================================== */

.mizu-spinner__label {
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5;

  color: var(--mizu-text-muted);
  text-align: center;
}

/* ==========================================
   Animation
   ========================================== */

@keyframes mizu-spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

@keyframes mizu-spinner-dot {
  0%,
  60%,
  100% {
    transform: scale(0.65);
    opacity: 0.4;
  }

  30% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes mizu-spinner-pulse {
  0% {
    transform: scale(0.35);
    opacity: 0.45;
  }

  100% {
    transform: scale(1);
    opacity: 0;
  }
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-spinner__ring,
  .mizu-spinner__dot,
  .mizu-spinner__pulse-ring,
  .mizu-spinner__orbit {
    animation: none;
  }

  .mizu-spinner__dot {
    transform: none;
    opacity: 1;
  }

  .mizu-spinner__pulse-ring {
    transform: none;
    opacity: 0.2;
  }
}
</style>