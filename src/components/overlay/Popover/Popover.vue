<script setup>
/* MizuUI - Popover */

import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  useId,
  watch,
} from 'vue'
import { usePopover } from '../../../composables/usePopover.js'

defineOptions({ name: 'Popover' })

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },

  placement: {
    type: String,
    default: 'bottom-start',
    validator: (value) =>
      ['bottom-start', 'bottom-end'].includes(value),
  },

  closeOnOutside: {
    type: Boolean,
    default: true,
  },

  ariaLabel: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue', 'show', 'hide'])

const {
  isOpen,
  triggerRef,
  panelRef,
  position,
  open,
  close,
} = usePopover()

const panelId = `${useId()}-popover`
const VIEWPORT_PADDING = 8

let anchorEl = null
let outsidePointer = false

/* ==========================================
   Open / Close
   ========================================== */

function show(event) {
  if (isOpen.value) return

  anchorEl = event?.currentTarget || triggerRef.value
  open({ target: anchorEl })
}

function hide() {
  close()
}

function toggle(event) {
  if (isOpen.value) {
    hide()
  } else {
    show(event)
  }
}

/* ==========================================
   Outside Click

   usePopover always closes on an outside
   press, so it is flagged here (capture
   phase) and reversed when not allowed.
   ========================================== */

function flagOutsidePointer(event) {
  const target = event.target

  outsidePointer =
    isOpen.value &&
    !panelRef.value?.contains(target) &&
    !anchorEl?.contains?.(target)
}

onMounted(() => {
  document.addEventListener('pointerdown', flagOutsidePointer, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', flagOutsidePointer, true)
})

/* ==========================================
   State Sync
   ========================================== */

watch(isOpen, async (opened) => {
  if (!opened && outsidePointer && !props.closeOnOutside) {
    outsidePointer = false
    open({ target: anchorEl })
    return
  }

  outsidePointer = false

  if (props.modelValue !== opened) {
    emit('update:modelValue', opened)
  }

  if (opened) {
    emit('show')
    await nextTick()
    panelRef.value?.focus({ preventScroll: true })
    return
  }

  // Return focus to the trigger when it would otherwise be lost
  const active = document.activeElement

  if (
    (active === document.body || panelRef.value?.contains(active)) &&
    anchorEl?.isConnected
  ) {
    const focusable = anchorEl.matches?.(
      'button, a, input, select, textarea, [tabindex]'
    )
      ? anchorEl
      : anchorEl.querySelector?.(
          'button, a, input, select, textarea, [tabindex]'
        )

    focusable?.focus()
  }

  emit('hide')
})

watch(
  () => props.modelValue,
  (value) => {
    if (value) {
      nextTick(() => show())
    } else {
      hide()
    }
  },
  { immediate: true }
)

/* ==========================================
   Position
   ========================================== */

const panelStyle = computed(() => {
  let left = position.value.left

  const panel = panelRef.value

  // End placement aligns the right edges
  if (props.placement === 'bottom-end' && panel && anchorEl) {
    const rect = anchorEl.getBoundingClientRect()

    left = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        rect.right - panel.offsetWidth,
        window.innerWidth - panel.offsetWidth - VIEWPORT_PADDING
      )
    )
  }

  return {
    position: 'fixed',
    top: `${position.value.top}px`,
    left: `${left}px`,
  }
})

const triggerAttrs = computed(() => ({
  'aria-haspopup': 'dialog',
  'aria-expanded': isOpen.value ? 'true' : 'false',
  'aria-controls': isOpen.value ? panelId : undefined,
  onClick: toggle,
}))

defineExpose({
  show,
  hide,
  toggle,
  focus: () => panelRef.value?.focus(),
  isOpen,
})
</script>

<template>
  <span
    v-if="$slots.trigger"
    ref="triggerRef"
    class="mizu-popover__trigger"
  >
    <slot
      name="trigger"
      :open="isOpen"
      :toggle="toggle"
      :attrs="triggerAttrs"
    />
  </span>

  <Teleport to="body">
    <Transition name="mizu-popover">
      <div
        v-if="isOpen"
        :id="panelId"
        ref="panelRef"
        class="mizu-popover mizu-glass"
        :style="panelStyle"
        role="dialog"
        tabindex="-1"
        :aria-label="ariaLabel || undefined"
      >
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ==========================================
   MizuUI - Popover
   ========================================== */

.mizu-popover__trigger {
  display: inline-flex;
}

.mizu-popover {
  z-index: 2000;

  min-width: 12rem;
  max-width: min(24rem, calc(100vw - 16px));
  padding: 1rem;

  border-radius: 0.75rem;

  font-family: var(--mizu-font-family);
  color: var(--mizu-text);
  line-height: 1.5;
}

.mizu-popover:focus {
  outline: none;
}

/* ==========================================
   Animation
   ========================================== */

.mizu-popover-enter-active,
.mizu-popover-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.mizu-popover-enter-from,
.mizu-popover-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-popover-enter-active,
  .mizu-popover-leave-active {
    transition: none;
  }
}
</style>
