/* ==========================================
   MizuUI - Example source capture

   Adds the markup of every <div class="docs-preview">
   to that element as data-docs-source, so each doc
   example can offer a "Show code" panel without the
   snippet being written twice.
   ========================================== */

function dedent(text) {
  const lines = text.replace(/\t/g, '  ').split('\n')

  while (lines.length && !lines[0].trim()) lines.shift()
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop()

  const indent = Math.min(
    ...lines
      .filter((line) => line.trim())
      .map((line) => line.match(/^ */)[0].length)
  )

  return lines.map((line) => line.slice(indent)).join('\n')
}

const escapeAttribute = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/\n/g, '&#10;')

export function docsCodeSources() {
  return {
    name: 'mizu-docs-code-sources',
    enforce: 'pre',

    transform(code, id) {
      const file = id.split('?')[0]

      if (!/[\\/]documentation[\\/]pages[\\/].*\.vue$/.test(file)) return null

      const start = code.indexOf('<template>')

      if (start === -1) return null

      const opener = /<div(\s+)class="(docs-preview[^"]*)"/g
      const edits = []

      let match

      opener.lastIndex = start

      while ((match = opener.exec(code))) {
        const tagEnd = code.indexOf('>', match.index)
        const tag = /<div\b|<\/div>/g

        tag.lastIndex = tagEnd + 1

        let depth = 1
        let token

        while (depth && (token = tag.exec(code))) {
          depth += token[0] === '</div>' ? -1 : 1
        }

        if (!token) break

        const inner = dedent(code.slice(tagEnd + 1, token.index))

        edits.push({
          at: match.index + match[0].length,
          text: ` data-docs-source="${escapeAttribute(inner)}"`,
        })
      }

      if (!edits.length) return null

      let output = code

      for (const { at, text } of edits.reverse()) {
        output = output.slice(0, at) + text + output.slice(at)
      }

      return { code: output, map: null }
    },
  }
}
