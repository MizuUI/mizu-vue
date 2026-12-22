import { ref } from 'vue'

/* ==========================================
   MizuUI - useFileDrop

   Drag-and-drop state for file drop zones.

   A depth counter prevents highlight flicker
   when dragging over child elements.
   ========================================== */

const read = (value) =>
  typeof value === 'function' ? value() : value

function hasFiles(event) {
  return Array.from(event.dataTransfer?.types || []).includes('Files')
}

export function useFileDrop({ disabled, onDrop }) {
  const isDragging = ref(false)
  let depth = 0

  function reset() {
    depth = 0
    isDragging.value = false
  }

  function onDragEnter(event) {
    if (!hasFiles(event)) return

    event.preventDefault()

    if (read(disabled)) return

    depth += 1
    isDragging.value = true
  }

  function onDragOver(event) {
    if (!hasFiles(event)) return

    // Always prevent default so the browser
    // never opens a dropped file in the tab.
    event.preventDefault()

    event.dataTransfer.dropEffect = read(disabled) ? 'none' : 'copy'
  }

  function onDragLeave(event) {
    if (!hasFiles(event) || read(disabled)) return

    depth = Math.max(0, depth - 1)

    if (depth === 0) isDragging.value = false
  }

  function onDropEvent(event) {
    if (!hasFiles(event)) return

    event.preventDefault()
    reset()

    if (read(disabled)) return

    onDrop(event.dataTransfer.files)
  }

  return {
    isDragging,
    resetDrag: reset,
    dropHandlers: {
      dragenter: onDragEnter,
      dragover: onDragOver,
      dragleave: onDragLeave,
      drop: onDropEvent,
    },
  }
}