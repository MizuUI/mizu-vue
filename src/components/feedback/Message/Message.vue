<script setup>
import { computed } from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Message

   Inline, persistent banner for feedback that
   stays in the page flow. Use Toast for
   transient messages.
   ========================================== */

defineOptions({
  name: 'Message',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  severity: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'success', 'warn', 'error'].includes(value),
  },

  title: {
    type: String,
    default: '',
  },

  icon: {
    type: [String, Boolean],
    default: undefined,
  },

  closable: {
    type: Boolean,
    default: false,
  },

  visible: {
    type: Boolean,
    default: true,
  },

  variant: {
    type: String,
    default: 'glass',
    validator: (value) => ['glass', 'solid', 'outlined'].includes(value),
  },

  closeLabel: {
    type: String,
    default: 'Close',
  },
})

const emit = defineEmits(['update:visible', 'close'])

/* ==========================================
   Severity
   ========================================== */

const severityColors = {
  info: 'blue',
  success: 'green',
  warn: 'amber',
  error: 'red',
}

const severityIcons = {
  info: 'info-circle',
  success: 'check-circle',
  warn: 'exclamation-triangle',
  error: 'times-circle',
}

const iconName = computed(() => {
  if (props.icon === false) return ''
  return typeof props.icon === 'string' && props.icon
    ? props.icon
    : severityIcons[props.severity]
})

const role = computed(() =>
  props.severity === 'error' || props.severity === 'warn' ? 'alert' : 'status'
)

/* ==========================================
   Styling
   ========================================== */

const classes = computed(() => [
  'mizu-message',
  `mizu-message--${props.variant}`,
  `mizu-message--${props.severity}`,
])

const messageStyle = computed(() => ({
  '--mizu-message-color': `var(--mizu-${severityColors[props.severity]})`,
}))

/* ==========================================
   Events
   ========================================== */

function close() {
  emit('update:visible', false)
  emit('close')
}
</script>

<template>
  <div v-if="visible" :class="classes" :style="messageStyle" :role="role">
    <Icon v-if="iconName" :name="iconName" class="mizu-message__icon" />

    <div class="mizu-message__body">
      <div v-if="title" class="mizu-message__title">{{ title }}</div>

      <div v-if="$slots.default" class="mizu-message__content">
        <slot />
      </div>
    </div>

    <button
      v-if="closable"
      type="button"
      class="mizu-message__close"
      :aria-label="closeLabel"
      @click="close"
    >
      <Icon name="times" />
    </button>
  </div>
</template>

<style scoped>
/* ==========================================
   MizuUI - Message
   ========================================== */

.mizu-message {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  box-sizing: border-box;

  width: 100%;
  padding: 0.75rem 1rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  font-family: var(--mizu-font-family);
  font-size: 0.875rem;
  line-height: 1.5;

  color: var(--mizu-text);
}

.mizu-message__icon {
  margin-top: 0.125rem;
  font-size: 1.125rem;
  color: var(--mizu-message-color);
}

.mizu-message__body {
  flex: 1;
  min-width: 0;
}

.mizu-message__title {
  font-weight: 600;
}

.mizu-message__title + .mizu-message__content {
  margin-top: 0.125rem;
  color: var(--mizu-text-muted);
}

/* ==========================================
   Glass (Default)
   ========================================== */

.mizu-message--glass {
  background:
    linear-gradient(
      color-mix(in srgb, var(--mizu-message-color) 10%, transparent),
      color-mix(in srgb, var(--mizu-message-color) 10%, transparent)
    ),
    var(--mizu-glass-bg);

  border-color: color-mix(
    in srgb,
    var(--mizu-message-color) 35%,
    var(--mizu-glass-border)
  );

  -webkit-backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(var(--mizu-glass-blur))
    saturate(var(--mizu-glass-saturate));

  box-shadow: var(--mizu-glass-shadow);
}

/* ==========================================
   Solid
   ========================================== */

.mizu-message--solid {
  color: var(--mizu-white);
  background: var(--mizu-message-color);
  border-color: transparent;
}

.mizu-message--solid .mizu-message__icon,
.mizu-message--solid .mizu-message__title + .mizu-message__content {
  color: inherit;
}

.mizu-message--solid.mizu-message--warn {
  color: var(--mizu-ink);
}

/* ==========================================
   Outlined
   ========================================== */

.mizu-message--outlined {
  background: transparent;
  border-color: var(--mizu-message-color);
}

/* ==========================================
   Close Button
   ========================================== */

.mizu-message__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 1.5rem;
  height: 1.5rem;
  margin: -0.125rem -0.25rem -0.125rem 0;
  padding: 0;

  border: 0;
  border-radius: 50%;

  font-size: 0.875rem;
  color: inherit;
  background: transparent;
  opacity: 0.7;
  cursor: pointer;

  transition:
    opacity 0.2s ease,
    background-color 0.2s ease;
}

.mizu-message__close:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 14%, transparent);
}

.mizu-message__close:focus-visible {
  opacity: 1;
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .mizu-message__close {
    transition: none;
  }
}
</style>
