/* ==========================================
   MizuUI - Tooltip Directive
   ========================================== */

const instances = new WeakMap()

let tooltipCounter = 0

const GAP = 8
const VIEWPORT_PADDING = 8

/* ==========================================
   Options
   ========================================== */

function getOptions(binding) {
  const value = binding.value

  if (typeof value === 'string') {
    return {
      value,
      position: 'top',
      delay: 300,
    }
  }

  return {
    value: value?.value ?? '',
    position: value?.position ?? 'top',
    delay: value?.delay ?? 300,
  }
}

/* ==========================================
   Positioning
   ========================================== */

function positionTooltip(el, tooltip, position) {
  const target = el.getBoundingClientRect()
  const popup = tooltip.getBoundingClientRect()

  let top = 0
  let left = 0

  switch (position) {
    case 'bottom':
      top = target.bottom + GAP
      left = target.left + (target.width - popup.width) / 2
      break

    case 'left':
      top = target.top + (target.height - popup.height) / 2
      left = target.left - popup.width - GAP
      break

    case 'right':
      top = target.top + (target.height - popup.height) / 2
      left = target.right + GAP
      break

    default:
      top = target.top - popup.height - GAP
      left = target.left + (target.width - popup.width) / 2
  }

  left = Math.max(
    VIEWPORT_PADDING,
    Math.min(left, window.innerWidth - popup.width - VIEWPORT_PADDING)
  )

  top = Math.max(
    VIEWPORT_PADDING,
    Math.min(top, window.innerHeight - popup.height - VIEWPORT_PADDING)
  )

  tooltip.style.top = `${top}px`
  tooltip.style.left = `${left}px`
}

/* ==========================================
   Lifecycle
   ========================================== */

function createInstance(el, binding) {
  const instance = {
    options: getOptions(binding),
    tooltip: null,
    timer: null,
    visible: false,
  }

  function show() {
    if (!instance.options.value || instance.visible) return

    clearTimeout(instance.timer)

    instance.timer = setTimeout(() => {
      if (instance.visible) return

      const tooltip = document.createElement('div')

      tooltip.id = `mizu-tooltip-${++tooltipCounter}`
      tooltip.className = 'mizu-tooltip'
      tooltip.setAttribute('role', 'tooltip')
      tooltip.textContent = instance.options.value

      document.body.appendChild(tooltip)

      positionTooltip(el, tooltip, instance.options.position)

      instance.previousDescribedby = el.getAttribute('aria-describedby')

      el.setAttribute(
        'aria-describedby',
        [instance.previousDescribedby, tooltip.id].filter(Boolean).join(' ')
      )

      instance.tooltip = tooltip
      instance.visible = true
    }, instance.options.delay)
  }

  function hide() {
    clearTimeout(instance.timer)

    if (instance.tooltip) {
      instance.tooltip.remove()
      instance.tooltip = null

      if (instance.previousDescribedby) {
        el.setAttribute('aria-describedby', instance.previousDescribedby)
      } else {
        el.removeAttribute('aria-describedby')
      }
    }

    instance.visible = false
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      hide()
    }
  }

  function handleScroll() {
    if (instance.visible && instance.tooltip) {
      positionTooltip(el, instance.tooltip, instance.options.position)
    }
  }

  el.addEventListener('mouseenter', show)
  el.addEventListener('mouseleave', hide)
  el.addEventListener('focusin', show)
  el.addEventListener('focusout', hide)
  el.addEventListener('keydown', handleKeydown)

  window.addEventListener('scroll', handleScroll, true)
  window.addEventListener('resize', handleScroll)

  instance.destroy = () => {
    hide()

    el.removeEventListener('mouseenter', show)
    el.removeEventListener('mouseleave', hide)
    el.removeEventListener('focusin', show)
    el.removeEventListener('focusout', hide)
    el.removeEventListener('keydown', handleKeydown)

    window.removeEventListener('scroll', handleScroll, true)
    window.removeEventListener('resize', handleScroll)
  }

  instance.hide = hide

  return instance
}

/* ==========================================
   Vue Directive
   ========================================== */

export default {
  mounted(el, binding) {
    instances.set(el, createInstance(el, binding))
  },

  updated(el, binding) {
    const instance = instances.get(el)

    if (!instance) return

    instance.options = getOptions(binding)

    // Refresh an open tooltip if its value changes
    if (instance.visible) {
      instance.hide()
    }
  },

  unmounted(el) {
    instances.get(el)?.destroy()
    instances.delete(el)
  },
}