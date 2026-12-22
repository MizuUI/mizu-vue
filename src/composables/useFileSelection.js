import { computed, markRaw, onBeforeUnmount, reactive, ref } from 'vue'

/* ==========================================
   MizuUI - useFileSelection

   Selection, validation and image previews
   shared by both FileUpload modes.
   Contains no upload logic.
   ========================================== */

let nextId = 0

// Options may be plain values or getter functions.
const read = (value) =>
  typeof value === 'function' ? value() : value

/* ==========================================
   Helpers
   ========================================== */

export function formatFileSize(bytes) {
  const size = Number(bytes)

  if (!Number.isFinite(size) || size <= 0) return '0 B'

  const units = ['B', 'KB', 'MB', 'GB', 'TB']

  const index = Math.min(
    units.length - 1,
    Math.floor(Math.log(size) / Math.log(1024))
  )

  const value = size / 1024 ** index
  const decimals = index === 0 || value >= 10 ? 0 : 1

  return `${parseFloat(value.toFixed(decimals))} ${units[index]}`
}

function parseAccept(accept) {
  return String(accept || '')
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
}

function matchesAccept(file, rules) {
  if (!rules.length) return true

  const name = file.name.toLowerCase()
  const type = (file.type || '').toLowerCase()

  return rules.some((rule) => {
    if (rule.startsWith('.')) return name.endsWith(rule)
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))

    return type === rule
  })
}

function fileKey(file) {
  return [file.name, file.size, file.lastModified, file.type].join('|')
}

function isImage(file) {
  return /^image\//.test(file.type || '')
}

/* ==========================================
   Composable
   ========================================== */

export function useFileSelection(options = {}) {
  const entries = ref([])
  const messages = ref([])

  const files = computed(() =>
    entries.value.map((entry) => entry.file)
  )

  /* ------------------------------------------
     Entries
     ------------------------------------------ */

  function createEntry(file, showPreview) {
    // File is marked raw so it is never proxied.
    // A proxied File cannot be passed to FormData.
    return reactive({
      id: ++nextId,
      key: fileKey(file),
      file: markRaw(file),
      previewUrl:
        showPreview && isImage(file)
          ? URL.createObjectURL(file)
          : '',
      status: 'pending',
      loaded: 0,
      total: file.size || 0,
      progressReported: false,
      error: '',
    })
  }

  function revoke(entry) {
    if (entry.previewUrl) {
      URL.revokeObjectURL(entry.previewUrl)
      entry.previewUrl = ''
    }
  }

  /* ------------------------------------------
     Validation
     ------------------------------------------ */

  function validate(file, { checkDuplicate }) {
    const rules = parseAccept(read(options.accept))
    const maxSize = Number(read(options.maxFileSize))

    if (!matchesAccept(file, rules)) {
      return `${file.name}: this file type is not accepted.`
    }

    if (maxSize > 0 && file.size > maxSize) {
      return `${file.name}: larger than the ${formatFileSize(maxSize)} limit.`
    }

    if (
      checkDuplicate &&
      entries.value.some((entry) => entry.key === fileKey(file))
    ) {
      return `${file.name} is already selected.`
    }

    return ''
  }

  function reject(rejected, file, reason, report = true) {
    rejected.push({ file: markRaw(file), reason })

    if (report) messages.value.push(reason)
  }

  /* ------------------------------------------
     Add Files
     ------------------------------------------ */

  function addFiles(fileList) {
    const incoming = Array.from(fileList || [])
    const accepted = []
    const rejected = []
    const showPreview = read(options.showPreview) !== false

    messages.value = []

    if (!incoming.length) return { accepted, rejected }

    // Single selection replaces the current file,
    // but only once the new file is known to be valid.
    if (!read(options.multiple)) {
      const [file, ...extra] = incoming

      if (extra.length) {
        messages.value.push('Only one file can be selected.')

        extra.forEach((item) =>
          reject(rejected, item, 'Only one file can be selected.', false)
        )
      }

      const reason = validate(file, { checkDuplicate: false })

      if (reason) {
        reject(rejected, file, reason)
        return { accepted, rejected }
      }

      clear({ keepMessages: true })

      const entry = createEntry(file, showPreview)

      entries.value.push(entry)
      accepted.push(entry)

      return { accepted, rejected }
    }

    const limit = Number(read(options.fileLimit))
    let limitReported = false

    for (const file of incoming) {
      if (limit > 0 && entries.value.length >= limit) {
        const reason =
          `Maximum of ${limit} ${limit === 1 ? 'file' : 'files'} reached.`

        reject(rejected, file, reason, !limitReported)
        limitReported = true
        continue
      }

      const reason = validate(file, { checkDuplicate: true })

      if (reason) {
        reject(rejected, file, reason)
        continue
      }

      const entry = createEntry(file, showPreview)

      entries.value.push(entry)
      accepted.push(entry)
    }

    return { accepted, rejected }
  }

  /* ------------------------------------------
     Remove and Clear
     ------------------------------------------ */

  function removeEntry(id) {
    const index = entries.value.findIndex((entry) => entry.id === id)

    if (index === -1) return null

    const [entry] = entries.value.splice(index, 1)

    revoke(entry)

    return entry
  }

  function clear({ keepMessages = false } = {}) {
    entries.value.forEach(revoke)
    entries.value = []

    if (!keepMessages) messages.value = []
  }

  function clearMessages() {
    messages.value = []
  }

  onBeforeUnmount(() => {
    entries.value.forEach(revoke)
  })

  return {
    entries,
    files,
    messages,
    addFiles,
    removeEntry,
    clear,
    clearMessages,
  }
}