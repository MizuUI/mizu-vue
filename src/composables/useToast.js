import { readonly, ref } from 'vue'

/* ==========================================
   MizuUI - Toast State
   ========================================== */

const toasts = ref([])
const timers = new Map()

let nextId = 0

const validSeverities = [
  'success',
  'info',
  'warn',
  'error',
]

const validColors = [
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
]

const validVariants = [
  'glass',
  'solid',
]

/* ==========================================
   Add Toast
   ========================================== */

function add(options = {}) {
  const {
    severity = 'info',
    summary = '',
    detail = '',
    life = 3000,
    color = null,
    variant = null,
    icon = '',
  } = options

  const toast = {
    id: ++nextId,

    severity: validSeverities.includes(severity)
      ? severity
      : 'info',

    summary: String(summary),
    detail: String(detail),

    life: Math.max(0, Number(life) || 0),

    color: validColors.includes(color)
      ? color
      : null,

    // null = use the Toast component's variant prop
    variant: validVariants.includes(variant)
      ? variant
      : null,

    icon: typeof icon === 'string'
      ? icon.trim()
      : '',
  }

  toasts.value.push(toast)

  if (toast.life > 0) {
    const timer = setTimeout(() => {
      remove(toast.id)
    }, toast.life)

    timers.set(toast.id, timer)
  }

  return toast.id
}

/* ==========================================
   Remove Toast
   ========================================== */

function remove(id) {
  const timer = timers.get(id)

  if (timer) {
    clearTimeout(timer)
    timers.delete(id)
  }

  toasts.value = toasts.value.filter(
    (toast) => toast.id !== id
  )
}

/* ==========================================
   Clear All Toasts
   ========================================== */

function clear() {
  timers.forEach((timer) => {
    clearTimeout(timer)
  })

  timers.clear()
  toasts.value = []
}

/* ==========================================
   Public Composable
   ========================================== */

export function useToast() {
  return {
    toasts: readonly(toasts),
    add,
    remove,
    clear,
  }
}