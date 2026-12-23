<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue'

import Icon from '../../media/Icon/Icon.vue'
import { usePopover } from '../../../composables/usePopover.js'

import {
  MATCH_MODES,
  defaultMatchMode,
  isEmpty,
} from './dataTableUtils.js'

/* ==========================================
   MizuUI - ColumnFilter

   Header filter button and glass popover with
   a match mode, a value and Apply / Clear.
   Used internally by DataTable.
   ========================================== */

const props = defineProps({
  // { value, matchMode } or undefined
  modelValue: {
    type: Object,
    default: undefined,
  },

  label: {
    type: String,
    default: '',
  },

  dataType: {
    type: String,
    default: 'text',
  },

  options: {
    type: Array,
    default: () => [],
  },

  defaultMode: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const panelId = useId()

const {
  isOpen,
  triggerRef,
  panelRef,
  position,
  toggle,
  close,
} = usePopover()

/* ==========================================
   Draft state
   ========================================== */

const initialMode = computed(
  () => props.defaultMode || defaultMatchMode(props.dataType)
)

const draftValue = ref('')
const draftMode = ref(initialMode.value)

const modes = computed(
  () => MATCH_MODES[props.dataType] || MATCH_MODES.text
)

const isActive = computed(() => !isEmpty(props.modelValue?.value))

function syncDraft() {
  draftValue.value = props.modelValue?.value ?? ''
  draftMode.value = props.modelValue?.matchMode || initialMode.value
}

watch(isOpen, async (open) => {
  if (!open) return

  syncDraft()

  await nextTick()

  panelRef.value?.querySelector('input, select')?.focus()
})

/* ==========================================
   Actions
   ========================================== */

function apply() {
  const value =
    props.dataType === 'numeric' && draftValue.value !== ''
      ? Number(draftValue.value)
      : draftValue.value

  emit('update:modelValue', {
    value: isEmpty(value) ? null : value,
    matchMode: draftMode.value,
  })

  close(true)
}

function clear() {
  draftValue.value = ''
  draftMode.value = initialMode.value

  emit('update:modelValue', {
    value: null,
    matchMode: initialMode.value,
  })

  close(true)
}

function handleKeydown(event) {
  if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
    event.preventDefault()
    apply()
  }
}
</script>

<template>
  <button
    ref="triggerRef"
    type="button"
    class="mizu-column-filter__trigger"
    :class="{ 'mizu-column-filter__trigger--active': isActive }"
    :aria-label="`Filter ${label}`"
    aria-haspopup="dialog"
    :aria-expanded="isOpen ? 'true' : 'false'"
    :aria-controls="isOpen ? panelId : undefined"
    @click.stop="toggle()"
  >
    <Icon :name="isActive ? 'filter-fill' : 'filter'" size="0.9rem" />
  </button>

  <Teleport to="body">
    <div
      v-if="isOpen"
      :id="panelId"
      ref="panelRef"
      class="mizu-column-filter"
      role="dialog"
      :aria-label="`Filter ${label}`"
      :style="{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }"
      @keydown="handleKeydown"
    >
      <select
        v-if="dataType !== 'select'"
        v-model="draftMode"
        class="mizu-column-filter__control"
        aria-label="Match mode"
      >
        <option
          v-for="mode in modes"
          :key="mode.value"
          :value="mode.value"
        >
          {{ mode.label }}
        </option>
      </select>

      <select
        v-if="dataType === 'select'"
        v-model="draftValue"
        class="mizu-column-filter__control"
        :aria-label="`${label} value`"
      >
        <option value="">Any</option>

        <option
          v-for="option in options"
          :key="option.value ?? option"
          :value="option.value ?? option"
        >
          {{ option.label ?? option }}
        </option>
      </select>

      <input
        v-else
        v-model="draftValue"
        class="mizu-column-filter__control"
        :type="dataType === 'numeric' ? 'number' : 'text'"
        :placeholder="`Filter ${label}`"
        :aria-label="`${label} value`"
        autocomplete="off"
      />

      <div class="mizu-column-filter__actions">
        <button
          type="button"
          class="mizu-column-filter__action"
          @click="clear"
        >
          Clear
        </button>

        <button
          type="button"
          class="mizu-column-filter__action mizu-column-filter__action--primary"
          @click="apply"
        >
          Apply
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* ==========================================
   MizuUI - ColumnFilter
   ========================================== */

.mizu-column-filter__trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 1.6rem;
  height: 1.6rem;
  padding: 0;

  border: 0;
  border-radius: 9999px;

  background: transparent;
  color: var(--mizu-text-muted);
  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.mizu-column-filter__trigger:hover {
  background: color-mix(in srgb, var(--mizu-text) 12%, transparent);
  color: var(--mizu-text);
}

.mizu-column-filter__trigger:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-column-filter__trigger--active {
  background: color-mix(in srgb, var(--mizu-mizu) 28%, transparent);
  color: var(--mizu-text);
}

.mizu-column-filter {
  position: fixed;
  z-index: 2000;

  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  width: 15rem;
  padding: 0.75rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.75rem;

  background: color-mix(in srgb, var(--mizu-surface) 95%, transparent);

  -webkit-backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  backdrop-filter:
    blur(16px)
    saturate(var(--mizu-glass-saturate));

  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--mizu-white) 30%, transparent),
    0 12px 32px color-mix(in srgb, var(--mizu-ink) 18%, transparent);

  font-family: var(--mizu-font-family);
  font-size: var(--mizu-font-size-md);
  color: var(--mizu-text);
}

.mizu-column-filter__control {
  width: 100%;
  height: var(--mizu-control-height-sm);
  padding: 0 0.6rem;
  box-sizing: border-box;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 0.5rem;

  background: color-mix(in srgb, var(--mizu-text) 5%, transparent);
  color: inherit;
  font: inherit;
}

.mizu-column-filter__control:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-column-filter__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.mizu-column-filter__action {
  height: var(--mizu-control-height-sm);
  padding: 0 0.9rem;

  border: 1px solid var(--mizu-glass-border);
  border-radius: 9999px;

  background: color-mix(in srgb, var(--mizu-text) 6%, transparent);
  color: inherit;
  font: inherit;
  cursor: pointer;

  transition: background 0.2s ease;
}

.mizu-column-filter__action:hover {
  background: color-mix(in srgb, var(--mizu-text) 12%, transparent);
}

.mizu-column-filter__action:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: 1px;
}

.mizu-column-filter__action--primary {
  border-color: transparent;
  background: var(--mizu-gradient);
  color: var(--mizu-white);
  font-weight: 600;
}

.mizu-column-filter__action--primary:hover {
  background: var(--mizu-gradient);
  filter: brightness(1.1);
}

@media (prefers-reduced-motion: reduce) {
  .mizu-column-filter__trigger,
  .mizu-column-filter__action {
    transition: none;
  }
}
</style>
