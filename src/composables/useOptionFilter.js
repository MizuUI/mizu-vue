import { computed, ref } from 'vue'

/* ==========================================
   MizuUI - useOptionFilter

   Shared option filtering for Select and
   ListBox.

   - Case and accent insensitive
   - contains, startsWith or exact matching
   - Optional custom filter function
   - Highlight segments rendered as text,
     never as HTML

   All options are getter functions so the
   filter reacts to prop changes.
   ========================================== */


/* ==========================================
   Text Folding
   ========================================== */

// "É" becomes "e", so "cafe" matches "Café".
function fold(char) {
  return char
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
}


export function normalizeQuery(value) {
  let result = ''

  for (const char of String(value ?? '')) {
    result += fold(char)
  }

  return result.trim()
}


/*
 * Builds a folded copy of the text plus a map
 * from each folded character back to its
 * position in the original text, so matches
 * can be highlighted in the original label.
 */
function indexText(text) {
  const source = String(text ?? '')

  let normalized = ''
  const map = []
  let offset = 0

  for (const char of source) {
    const folded = fold(char)

    for (let index = 0; index < folded.length; index += 1) {
      normalized += folded[index]
      map.push(offset)
    }

    offset += char.length
  }

  // Sentinel for matches ending at the last character
  map.push(offset)

  return { source, normalized, map }
}


/* ==========================================
   Matching
   ========================================== */

function findMatch(normalizedText, query, mode) {
  switch (mode) {
    case 'startsWith':
      return normalizedText.startsWith(query) ? 0 : -1

    case 'exact':
      return normalizedText.trim() === query
        ? normalizedText.indexOf(query)
        : -1

    default:
      return normalizedText.indexOf(query)
  }
}


/* ==========================================
   Composable
   ========================================== */

export function useOptionFilter({
  items,
  getText,
  mode = () => 'contains',
  minLength = () => 1,
  filterFunction = () => null,
  enabled = () => true,
}) {
  const query = ref('')

  const normalized = computed(() =>
    normalizeQuery(query.value)
  )

  const isFiltering = computed(() => {
    const minimum = Math.max(1, Number(minLength()) || 1)

    return enabled() && normalized.value.length >= minimum
  })

  const results = computed(() => {
    const list = items() || []

    if (!isFiltering.value) return list

    const custom = filterFunction()

    if (typeof custom === 'function') {
      return list.filter((item) => custom(item, query.value))
    }

    const currentMode = mode()

    return list.filter((item) =>
      getText(item).some(
        (text) =>
          findMatch(
            indexText(text).normalized,
            normalized.value,
            currentMode
          ) >= 0
      )
    )
  })


  /*
   * Returns [{ text, match }] segments so the
   * template can wrap the match in <mark>
   * without using v-html.
   */
  function highlight(text) {
    const source = String(text ?? '')

    if (
      !isFiltering.value ||
      typeof filterFunction() === 'function'
    ) {
      return [{ text: source, match: false }]
    }

    const { normalized: folded, map } = indexText(source)

    const at = findMatch(folded, normalized.value, mode())

    if (at < 0) {
      return [{ text: source, match: false }]
    }

    const start = map[at]
    const end = map[at + normalized.value.length]

    return [
      { text: source.slice(0, start), match: false },
      { text: source.slice(start, end), match: true },
      { text: source.slice(end), match: false },
    ].filter((segment) => segment.text)
  }


  function clear() {
    query.value = ''
  }

  return {
    query,
    isFiltering,
    results,
    highlight,
    clear,
  }
}