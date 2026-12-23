import { ref, nextTick, onBeforeUnmount, onMounted } from 'vue'

export function usePopover() {
  const isOpen = ref(false)
  const triggerRef = ref(null)
  const panelRef = ref(null)

  const position = ref({
    top: 0,
    left: 0,
  })

  let anchor = null
  let coordinates = null
  let previousFocus = null

  const GAP = 6
  const VIEWPORT_PADDING = 8

  /* ==========================================
     Positioning
     ========================================== */

  function updatePosition() {
    if (!isOpen.value || !panelRef.value) return

    const panel = panelRef.value

    const panelWidth = panel.offsetWidth
    const panelHeight = panel.offsetHeight

    let top = 0
    let left = 0

    if (coordinates) {
      // ContextMenu: position at pointer coordinates
      top = coordinates.y
      left = coordinates.x
    } else if (anchor) {
      // SplitButton/Menu: position beneath trigger
      const rect = anchor.getBoundingClientRect()

      top = rect.bottom + GAP
      left = rect.left

      // Open upwards when there is insufficient space below
      if (
        top + panelHeight >
        window.innerHeight - VIEWPORT_PADDING
      ) {
        const above = rect.top - panelHeight - GAP

        if (above >= VIEWPORT_PADDING) {
          top = above
        }
      }
    }

    // Keep panel within viewport
    left = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        left,
        window.innerWidth - panelWidth - VIEWPORT_PADDING
      )
    )

    top = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        top,
        window.innerHeight - panelHeight - VIEWPORT_PADDING
      )
    )

    position.value = { top, left }
  }

  /* ==========================================
     Open
     ========================================== */

  async function open(options = {}) {
    const { target = null, x = null, y = null } = options

    anchor = target || triggerRef.value

    coordinates =
      typeof x === 'number' && typeof y === 'number'
        ? { x, y }
        : null

    previousFocus = document.activeElement

    isOpen.value = true

    await nextTick()

    updatePosition()
  }

  /* ==========================================
     Close
     ========================================== */

  function close(restoreFocus = false) {
    if (!isOpen.value) return

    isOpen.value = false

    if (restoreFocus && previousFocus?.isConnected) {
      previousFocus.focus()
    }

    anchor = null
    coordinates = null
  }

  /* ==========================================
     Toggle
     ========================================== */

  function toggle(options = {}) {
    if (isOpen.value) {
      close()
    } else {
      open(options)
    }
  }

  /* ==========================================
     Outside Click
     ========================================== */

  function handlePointerDown(event) {
    if (!isOpen.value) return

    const target = event.target

    if (panelRef.value?.contains(target)) return
    if (triggerRef.value?.contains(target)) return
    if (anchor?.contains?.(target)) return

    close()
  }

  /* ==========================================
     Escape
     ========================================== */

  function handleKeydown(event) {
    if (event.key === 'Escape' && isOpen.value) {
      event.preventDefault()
      close(true)
    }
  }

  /* ==========================================
     Resize / Scroll
     ========================================== */

  function handleViewportChange() {
    if (isOpen.value) {
      updatePosition()
    }
  }

  /* ==========================================
     Event Listeners
     ========================================== */

  onMounted(() => {
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeydown)

    window.addEventListener('resize', handleViewportChange)
    window.addEventListener('scroll', handleViewportChange, true)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', handlePointerDown)
    document.removeEventListener('keydown', handleKeydown)

    window.removeEventListener('resize', handleViewportChange)
    window.removeEventListener('scroll', handleViewportChange, true)
  })

  return {
    isOpen,
    triggerRef,
    panelRef,
    position,
    open,
    close,
    toggle,
    updatePosition,
  }
}