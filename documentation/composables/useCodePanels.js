import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'

/* ==========================================
   MizuUI - Code Panels

   Adds a collapsed "Show code" panel under every
   example (.docs-preview) and turns stand-alone
   code blocks (<pre>) into the same panel.

   Code comes from an explicit <pre> that follows
   the example, otherwise from the example's own
   markup in the page source, so every page gets
   a snippet without duplicating it by hand.
   ========================================== */

let panelId = 0

const isPanel = (el) => el?.hasAttribute?.('data-docs-code-panel')

// A block is done once a panel follows it (directly or after its hidden <pre>).
function hasPanel(el) {
  const next = el.nextElementSibling

  return isPanel(next) || (next?.hidden && isPanel(next.nextElementSibling))
}

function createPanel(code, { standalone = false } = {}) {
  const id = `docs-code-${++panelId}`

  const panel = document.createElement('div')
  panel.className = 'docs-code-panel'
  panel.dataset.docsCodePanel = ''

  if (standalone) panel.classList.add('docs-code-panel--standalone')

  const bar = document.createElement('div')
  bar.className = 'docs-code-panel__bar'

  const toggle = document.createElement('button')
  toggle.type = 'button'
  toggle.className = 'docs-code-panel__toggle'
  toggle.setAttribute('aria-expanded', 'false')
  toggle.setAttribute('aria-controls', id)

  toggle.innerHTML =
    '<span class="docs-code-panel__glyph" aria-hidden="true">&lt;/&gt;</span>' +
    '<span class="docs-code-panel__label">Show code</span>' +
    '<svg class="docs-code-panel__chevron" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">' +
    '<path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

  const copy = document.createElement('button')
  copy.type = 'button'
  copy.className = 'docs-code-panel__copy'
  copy.textContent = 'Copy'
  copy.tabIndex = -1

  bar.append(toggle, copy)

  const body = document.createElement('div')
  body.className = 'docs-code-panel__body'
  body.id = id
  body.inert = true

  const inner = document.createElement('div')
  inner.className = 'docs-code-panel__inner'

  const pre = document.createElement('pre')
  pre.className = 'docs-code-panel__pre'

  const codeEl = document.createElement('code')
  codeEl.textContent = code

  pre.append(codeEl)
  inner.append(pre)
  body.append(inner)
  panel.append(bar, body)

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true'

    toggle.setAttribute('aria-expanded', String(open))
    toggle.querySelector('.docs-code-panel__label').textContent =
      open ? 'Hide code' : 'Show code'

    panel.classList.toggle('docs-code-panel--open', open)
    body.inert = !open
    copy.tabIndex = open ? 0 : -1
  })

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code)
      copy.textContent = 'Copied'
    } catch {
      copy.textContent = 'Press ⌘C'
    }

    setTimeout(() => {
      copy.textContent = 'Copy'
    }, 1600)
  })

  return panel
}

export function useCodePanels(rootRef, watchSource) {
  let observer = null
  let running = false

  function enhance() {
    const root = rootRef.value

    if (!root || running) return

    running = true

    try {
      const previews = [...root.querySelectorAll('.docs-preview')].filter(
        (el) => !hasPanel(el)
      )

      const blocks = [...root.querySelectorAll('pre')].filter(
        (el) =>
          !el.hidden &&
          !el.closest('[data-docs-code-panel]') &&
          !el.closest('.docs-preview')
      )

      if (!previews.length && !blocks.length) return

      const claimed = new Set()

      previews.forEach((preview) => {
        const next = preview.nextElementSibling
        const explicit = next?.tagName === 'PRE' ? next : null

        let code = ''

        if (explicit) {
          code = explicit.textContent
          explicit.hidden = true
          claimed.add(explicit)
        } else {
          code = preview.dataset.docsSource ?? ''
        }

        if (!code?.trim()) return

        const panel = createPanel(code.trim())
        panel.classList.add('docs-code-panel--attached')

        const anchor = explicit ?? preview
        anchor.after(panel)
      })

      blocks.forEach((block) => {
        if (claimed.has(block)) return

        const code = block.textContent

        if (!code.trim()) return

        block.hidden = true
        block.after(createPanel(code.trim(), { standalone: true }))
      })
    } finally {
      running = false
    }
  }

  function schedule() {
    nextTick(enhance)
  }

  onMounted(() => {
    schedule()

    // Slots re-render when the tab changes or data loads.
    observer = new MutationObserver(schedule)

    if (rootRef.value) {
      observer.observe(rootRef.value, { childList: true, subtree: true })
    }
  })

  watch(watchSource, schedule)

  onBeforeUnmount(() => observer?.disconnect())
}
