/* MizuUI - Body scroll lock

   Reference counted so overlapping overlays share one lock;
   the original body styles are restored when the last releases. */

let lockCount = 0
let previous = null

export function lockScroll() {
  if (typeof document === 'undefined') return

  if (lockCount === 0) {
    const body = document.body
    const scrollbar =
      window.innerWidth - document.documentElement.clientWidth

    previous = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    }

    // Avoid layout shift when the scrollbar disappears
    if (scrollbar > 0) {
      const current = parseFloat(getComputedStyle(body).paddingRight) || 0
      body.style.paddingRight = `${current + scrollbar}px`
    }

    body.style.overflow = 'hidden'
  }

  lockCount++
}

export function unlockScroll() {
  if (lockCount === 0) return

  lockCount--

  if (lockCount === 0 && previous) {
    document.body.style.overflow = previous.overflow
    document.body.style.paddingRight = previous.paddingRight
    previous = null
  }
}
