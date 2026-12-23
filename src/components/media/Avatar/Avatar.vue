<script setup>
import { computed, ref, watch } from 'vue'

import Icon from '../Icon/Icon.vue'

/* ==========================================
   MizuUI - Avatar

   Represents a person or entity with an image,
   initials or an icon. Falls back from image to
   initials to icon to a default user icon.
   ========================================== */

defineOptions({
  name: 'Avatar',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  image: {
    type: String,
    default: '',
  },

  alt: {
    type: String,
    default: '',
  },

  label: {
    type: String,
    default: '',
  },

  icon: {
    type: String,
    default: '',
  },

  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value),
  },

  shape: {
    type: String,
    default: 'circle',
    validator: (value) => ['circle', 'square'].includes(value),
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

  status: {
    type: String,
    default: '',
    validator: (value) =>
      ['', 'online', 'busy', 'away', 'offline'].includes(value),
  },
})

/* ==========================================
   Image Fallback
   ========================================== */

const imageFailed = ref(false)

watch(
  () => props.image,
  () => {
    imageFailed.value = false
  }
)

const showImage = computed(() => props.image && !imageFailed.value)

/* ==========================================
   Initials
   ========================================== */

const initials = computed(() => {
  const words = props.label.trim().split(/\s+/).filter(Boolean)

  if (!words.length) return ''

  const text =
    words.length === 1
      ? words[0].slice(0, 2)
      : words[0][0] + words[words.length - 1][0]

  return text.toUpperCase()
})

/* ==========================================
   Styling
   ========================================== */

const sizeMap = { sm: 28, md: 36, lg: 48, xl: 64 }

const classes = computed(() => [
  'mizu-avatar',
  `mizu-avatar--${props.size}`,
  `mizu-avatar--${props.shape}`,
  `mizu-avatar--${props.color}`,
])

const avatarStyle = computed(() => ({
  '--mizu-avatar-size': `${sizeMap[props.size] ?? sizeMap.md}px`,
  '--mizu-avatar-color':
    props.color === 'glass'
      ? 'var(--mizu-text)'
      : `var(--mizu-${props.color})`,
}))

const accessibleName = computed(() => props.alt || props.label)

const statusText = computed(
  () => props.status.charAt(0).toUpperCase() + props.status.slice(1)
)
</script>

<template>
  <span
    :class="classes"
    :style="avatarStyle"
    :role="accessibleName ? 'img' : undefined"
    :aria-label="accessibleName || undefined"
  >
    <span class="mizu-avatar__surface">
      <img
        v-if="showImage"
        class="mizu-avatar__image"
        :src="image"
        alt=""
        @error="imageFailed = true"
      />

      <span v-else class="mizu-avatar__content" aria-hidden="true">
        <slot>
          <template v-if="initials">{{ initials }}</template>
          <Icon v-else :name="icon || 'user'" size="1.1em" />
        </slot>
      </span>
    </span>

    <span
      v-if="status"
      :class="['mizu-avatar__status', `mizu-avatar__status--${status}`]"
    >
      <span class="mizu-avatar__sr">{{ statusText }}</span>
    </span>
  </span>
</template>

<style scoped>
/* ==========================================
   MizuUI - Avatar
   ========================================== */

.mizu-avatar {
  position: relative;

  display: inline-flex;
  flex-shrink: 0;
  vertical-align: middle;

  width: var(--mizu-avatar-size);
  height: var(--mizu-avatar-size);

  font-family: var(--mizu-font-family);
  font-weight: 600;
  line-height: 1;
}

.mizu-avatar--sm { font-size: 0.6875rem; }
.mizu-avatar--md { font-size: 0.8125rem; }
.mizu-avatar--lg { font-size: 1.0625rem; }
.mizu-avatar--xl { font-size: 1.375rem; }

/* ==========================================
   Surface (Default Glass)
   ========================================== */

.mizu-avatar__surface {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 100%;
  overflow: hidden;

  border-radius: var(--mizu-radius);
  border: 1px solid var(--mizu-glass-border);

  color: var(--mizu-text);
  background: var(--mizu-glass-bg);

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow: var(--mizu-glass-shadow);
}

.mizu-avatar--square .mizu-avatar__surface {
  border-radius: 0.5rem;
}

.mizu-avatar--xl.mizu-avatar--square .mizu-avatar__surface {
  border-radius: 0.75rem;
}

/* ==========================================
   Coloured Avatars
   ========================================== */

.mizu-avatar:not(.mizu-avatar--glass):not(.mizu-avatar--mizu) .mizu-avatar__surface {
  color: color-mix(in srgb, var(--mizu-avatar-color) 75%, var(--mizu-text));

  background: color-mix(in srgb, var(--mizu-avatar-color) 15%, transparent);

  border-color: color-mix(in srgb, var(--mizu-avatar-color) 30%, transparent);
}

/* ==========================================
   Mizu Gradient
   ========================================== */

.mizu-avatar--mizu .mizu-avatar__surface {
  background: linear-gradient(
    273deg,
    color-mix(in srgb, var(--mizu-brand-cyan) 18%, transparent),
    color-mix(in srgb, var(--mizu-brand-violet) 18%, transparent) 62%,
    color-mix(in srgb, var(--mizu-brand-magenta) 18%, transparent)
  );
}

/* ==========================================
   Content
   ========================================== */

.mizu-avatar__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mizu-avatar__content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ==========================================
   Status
   ========================================== */

.mizu-avatar__status {
  position: absolute;
  right: 0;
  bottom: 0;

  width: max(25%, 8px);
  height: max(25%, 8px);

  border-radius: 50%;
  border: 2px solid var(--mizu-surface);

  background: var(--mizu-gray);
}

.mizu-avatar--square .mizu-avatar__status {
  right: -3px;
  bottom: -3px;
}

.mizu-avatar__status--online { background: var(--mizu-green); }
.mizu-avatar__status--busy { background: var(--mizu-red); }
.mizu-avatar__status--away { background: var(--mizu-amber); }
.mizu-avatar__status--offline { background: var(--mizu-gray); }

.mizu-avatar__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
