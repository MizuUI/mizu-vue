<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: [String, Number],
    default: '1em',
  },
  color: {
    type: String,
    default: 'currentColor',
  },
  label: {
    type: String,
    default: '',
  },
})

const icons = import.meta.glob('../../../icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const svg = computed(() => {
  const iconName = props.name
    .trim()
    .replace(/^(mi\s+)?mi-/, '')

  const source = icons[`../../../icons/${iconName}.svg`]

  if (!source) {
    console.warn(`[MizuUI] Icon "${props.name}" not found`)
    return ''
  }

  return source.replace(
    /fill="(black|#000|#000000)"/gi,
    'fill="currentColor"'
  )
})

const iconSize = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : props.size
)
</script>

<template>
  <span
    class="mizu-icon"
    :style="{ width: iconSize, height: iconSize, color: props.color }"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    v-html="svg"
  />
</template>

<style scoped>
.mizu-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  line-height: 1;
  vertical-align: middle;
}

.mizu-icon :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
  fill: currentColor;
}
</style>