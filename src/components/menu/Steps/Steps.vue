<script setup>
import { computed, ref, watch } from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - Steps

   Indicator for the stages of a workflow.

   Steps before the active step are shown as
   complete. By default the indicator is
   read-only; set `readonly` to false to let
   users select a step.

   Content and navigation stay with the
   application, keeping the component
   independent of Vue Router.
   ========================================== */

defineOptions({
  name: 'Steps',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  model: {
    type: Array,
    default: () => [],
  },

  modelValue: {
    type: [String, Number],
    default: null,
  },

  readonly: {
    type: Boolean,
    default: true,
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

  size: {
    type: String,
    default: 'md',
    validator: (value) =>
      ['sm', 'md', 'lg'].includes(value),
  },

  disabled: {
    type: Boolean,
    default: false,
  },

  ariaLabel: {
    type: String,
    default: 'Progress',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:modelValue',
  'step-select',
])

/* ==========================================
   State
   ========================================== */

const internalValue = ref(props.modelValue)

watch(
  () => props.modelValue,
  (value) => {
    internalValue.value = value
  }
)

/* ==========================================
   Model Helpers
   ========================================== */

const items = computed(() =>
  props.model.map((item, index) => ({
    ...item,
    key: item.key ?? index,
    index,
  }))
)

// Falls back to the first step when no value matches
const activeIndex = computed(() => {
  const found = items.value.findIndex((item) =>
    Object.is(item.key, internalValue.value)
  )

  return found < 0 ? 0 : found
})

function isDisabled(item) {
  return props.disabled || Boolean(item.disabled)
}

function isInteractive(item) {
  return !props.readonly && !isDisabled(item)
}

function stateOf(item) {
  if (item.index < activeIndex.value) return 'complete'
  if (item.index === activeIndex.value) return 'active'
  return 'upcoming'
}

/* ==========================================
   Selection
   ========================================== */

function selectItem(item, event) {
  if (!isInteractive(item)) return

  if (!Object.is(internalValue.value, item.key)) {
    internalValue.value = item.key
    emit('update:modelValue', item.key)
  }

  emit('step-select', {
    item,
    key: item.key,
    originalEvent: event,
  })

  if (typeof item.command === 'function') {
    item.command({
      item,
      originalEvent: event,
    })
  }
}

/* ==========================================
   Icons
   ========================================== */

function iconName(icon) {
  return String(icon).trim().replace(/^(mi\s+)?mi-/, '')
}

/* ==========================================
   Appearance
   ========================================== */

const classes = computed(() => [
  'mizu-component',
  'mizu-steps',
  `mizu-steps--${props.size}`,
  `mizu-steps--${props.color}`,
  {
    'mizu-steps--disabled': props.disabled,
  },
])

const styles = computed(() => ({
  '--mizu-steps-color': `var(--mizu-${props.color})`,
}))
</script>

<template>
  <nav
    :class="classes"
    :style="styles"
    :aria-label="ariaLabel"
  >
    <ol class="mizu-steps__list">
      <li
        v-for="item in items"
        :key="item.key"
        class="mizu-steps__step"
        :class="[
          `mizu-steps__step--${stateOf(item)}`,
          {
            'mizu-steps__step--disabled':
              isDisabled(item),
          },
        ]"
      >
        <component
          :is="isInteractive(item) ? 'button' : 'div'"
          class="mizu-steps__link"
          :class="{
            'mizu-steps__link--interactive':
              isInteractive(item),
          }"
          :type="
            isInteractive(item) ? 'button' : undefined
          "
          :aria-current="
            item.index === activeIndex
              ? 'step'
              : undefined
          "
          :aria-disabled="
            isDisabled(item) ? 'true' : undefined
          "
          @click="selectItem(item, $event)"
        >
          <span
            class="mizu-steps__marker"
            aria-hidden="true"
          >
            <Icon
              v-if="stateOf(item) === 'complete'"
              name="check"
            />

            <Icon
              v-else-if="item.icon"
              :name="iconName(item.icon)"
            />

            <template v-else>
              {{ item.index + 1 }}
            </template>
          </span>

          <span class="mizu-steps__label">
            {{ item.label }}
          </span>
        </component>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
/* ==========================================
   MizuUI - Steps
   ========================================== */

.mizu-steps {
  --mizu-steps-color: var(--mizu-mizu);
  --mizu-steps-fill: var(--mizu-steps-color);
  --mizu-steps-line: var(--mizu-steps-color);

  --mizu-steps-marker: 2rem;
  --mizu-steps-font-size: var(--mizu-font-size-md);

  width: 100%;
  min-width: 0;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
}

.mizu-steps--mizu {
  --mizu-steps-fill: var(--mizu-gradient);

  /* Reverse of the marker gradient, so each marker edge meets the same colour on the line */
  --mizu-steps-line: linear-gradient(
    to right,
    var(--mizu-brand-cyan),
    var(--mizu-brand-blue) 32%,
    var(--mizu-brand-violet) 62%,
    var(--mizu-brand-magenta)
  );
}

.mizu-steps--sm {
  --mizu-steps-marker: 1.5rem;
  --mizu-steps-font-size: var(--mizu-font-size-sm);
}

.mizu-steps--lg {
  --mizu-steps-marker: 2.5rem;
  --mizu-steps-font-size: var(--mizu-font-size-lg);
}

/* ==========================================
   List
   ========================================== */

.mizu-steps__list {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* ==========================================
   Step
   ========================================== */

.mizu-steps__step {
  position: relative;

  display: flex;
  flex: 1 1 0;
  justify-content: center;

  min-width: 0;
}

/* Connector to the previous step */
.mizu-steps__step + .mizu-steps__step::before {
  content: '';

  position: absolute;
  top: calc(var(--mizu-steps-marker) / 2 - 1px);
  left: -50%;

  width: 100%;
  height: 2px;

  border-radius: 9999px;

  background: var(--mizu-border);

  transition: background 0.3s ease;
}

/* The line leading into a step is filled once the previous step is complete */
.mizu-steps__step--complete + .mizu-steps__step::before {
  background: var(--mizu-steps-line);
}

/* ==========================================
   Link
   ========================================== */

.mizu-steps__link {
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  max-width: 100%;
  padding: 0 0.5rem;

  border: none;
  border-radius: 0.5rem;

  background: transparent;
  color: inherit;

  font: inherit;
  font-size: var(--mizu-steps-font-size);
  text-align: center;
}

.mizu-steps__link--interactive {
  cursor: pointer;
}

.mizu-steps__link:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 2px;
}

/* ==========================================
   Marker
   ========================================== */

.mizu-steps__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: var(--mizu-steps-marker);
  height: var(--mizu-steps-marker);

  border: 2px solid var(--mizu-border);
  border-radius: 50%;

  background: var(--mizu-glass-bg);
  color: var(--mizu-text-muted);

  -webkit-backdrop-filter: blur(var(--mizu-glass-blur));
  backdrop-filter: blur(var(--mizu-glass-blur));

  font-size: 0.875em;
  font-weight: 600;
  line-height: 1;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.mizu-steps__step--active .mizu-steps__marker {
  border-color: var(--mizu-steps-color);
  color: var(--mizu-steps-color);

  box-shadow: 0 0 0 3px color-mix(
    in srgb,
    var(--mizu-steps-color) 18%,
    transparent
  );
}

.mizu-steps__step--complete .mizu-steps__marker {
  border-color: transparent;
  background: var(--mizu-steps-fill);
  background-origin: border-box;
  color: var(--mizu-white);
}

/* ==========================================
   Label
   ========================================== */

.mizu-steps__label {
  max-width: 100%;

  color: var(--mizu-text-muted);
  font-weight: 500;
  line-height: 1.3;

  overflow-wrap: anywhere;
}

.mizu-steps__step--active .mizu-steps__label {
  color: var(--mizu-steps-color);
  font-weight: 600;
}

.mizu-steps__step--complete .mizu-steps__label {
  color: var(--mizu-text);
}

/* ==========================================
   Hover
   ========================================== */

@media (hover: hover) {
  .mizu-steps__link--interactive:hover
  .mizu-steps__marker {
    border-color: var(--mizu-steps-color);
  }
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-steps__step--disabled {
  opacity: 0.45;
}

.mizu-steps__step--disabled .mizu-steps__link {
  cursor: not-allowed;
}

.mizu-steps--disabled {
  opacity: 0.6;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-steps__marker,
  .mizu-steps__step::before {
    transition: none;
  }
}
</style>
