<script setup>
import { computed } from 'vue'

const props = defineProps({
    label: {
        type: String,
        default: '',
    },
    color: {
        type: String,
        default: 'neutral',
        validator: (value) =>
            ['neutral', 'blue', 'green', 'red', 'amber', 'cyan', 'purple', 'gray'].includes(value),
    },
    variant: {
        type: String,
        default: 'glass',
        validator: (value) =>
            ['glass', 'solid', 'outlined', 'text'].includes(value),
    },
    rounded: {
        type: Boolean,
        default: true,
    },
    size: {
        type: String,
        default: 'md',
        validator: (value) => ['sm', 'md', 'lg'].includes(value),
    },
    type: {
        type: String,
        default: 'button',
        validator: (value) => ['button', 'submit', 'reset'].includes(value),
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    block: {
        type: Boolean,
        default: false,
    },
})

const emit = defineEmits(['click'])

const classes = computed(() => [
  'mizu-button',
  `mizu-button--${props.variant}`,
  `mizu-button--${props.size}`,
  {
    'mizu-button--block': props.block,
    'mizu-button--colored': props.color !== 'neutral',
    'mizu-button--rounded': props.rounded,
  },
])

const buttonStyle = computed(() => ({
    '--mizu-button-color':
        props.color === 'neutral'
            ? 'var(--mizu-gray)'
            : `var(--mizu-${props.color})`,
}))

function handleClick(event) {
    if (!props.disabled) {
        emit('click', event)
    }
}
</script>

<template>
    <button :type="type" :disabled="disabled" :class="classes" :style="buttonStyle" @click="handleClick">
        <slot>{{ label }}</slot>
    </button>
</template>

<style scoped>
/* ==========================================
   MizuUI - Button
   ========================================== */

.mizu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    box-sizing: border-box;
    border-radius: 0.5rem;

    font-family: var(--mizu-font-family);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0.01em;

    cursor: pointer;
    user-select: none;

    transition:
        background-color 0.2s ease,
        border-color 0.2s ease,
        box-shadow 0.2s ease,
        transform 0.15s ease;
}

/* ==========================================
   Rounded
   ========================================== */

.mizu-button--rounded {
  border-radius: var(--mizu-radius);
}


/* ==========================================
   Sizes
   ========================================== */

.mizu-button--sm {
    padding: 0.45rem 0.95rem;
    font-size: 0.875rem;
}

.mizu-button--md {
    padding: 0.7rem 1.35rem;
    font-size: 1rem;
}

.mizu-button--lg {
    padding: 0.95rem 1.9rem;
    font-size: 1.125rem;
}

/* ==========================================
   Glass - Default
   ========================================== */

.mizu-button--glass {
    color: var(--mizu-text);

    background: var(--mizu-glass-bg);
    border: 1px solid var(--mizu-glass-border);

    -webkit-backdrop-filter:
        blur(var(--mizu-glass-blur)) saturate(var(--mizu-glass-saturate));

    backdrop-filter:
        blur(var(--mizu-glass-blur)) saturate(var(--mizu-glass-saturate));

    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.25),
        0 2px 6px rgba(0, 0, 0, 0.08);
}

.mizu-button--glass:hover:not(:disabled) {
    background: var(--mizu-glass-bg-hover);
}

/* Coloured glass */

.mizu-button--glass.mizu-button--colored {
    background: color-mix(in srgb,
            var(--mizu-button-color) 15%,
            var(--mizu-glass-bg));

    border-color: color-mix(in srgb,
            var(--mizu-button-color) 35%,
            var(--mizu-glass-border));
}

.mizu-button--glass.mizu-button--colored:hover:not(:disabled) {
    background: color-mix(in srgb,
            var(--mizu-button-color) 25%,
            var(--mizu-glass-bg-hover));
}

/* ==========================================
   Solid
   ========================================== */

.mizu-button--solid {
    color: #ffffff;
    background: var(--mizu-button-color);
    border: 1px solid transparent;
}

.mizu-button--solid:hover:not(:disabled) {
    background: color-mix(in srgb,
            var(--mizu-button-color) 85%,
            black);
}

/* ==========================================
   Outlined
   ========================================== */

.mizu-button--outlined {
    color: var(--mizu-button-color);
    background: transparent;
    border: 1px solid var(--mizu-button-color);
}

.mizu-button--outlined:hover:not(:disabled) {
    background: color-mix(in srgb,
            var(--mizu-button-color) 10%,
            transparent);
}

/* ==========================================
   Text
   ========================================== */

.mizu-button--text {
    color: var(--mizu-button-color);
    background: transparent;
    border: 1px solid transparent;
}

.mizu-button--text:hover:not(:disabled) {
    background: color-mix(in srgb,
            var(--mizu-button-color) 10%,
            transparent);
}

/* ==========================================
   Common Behaviour
   ========================================== */

.mizu-button--block {
    display: flex;
    width: 100%;
}

.mizu-button:active:not(:disabled) {
    transform: scale(0.98);
}

.mizu-button:focus-visible {
    outline: 2px solid var(--mizu-focus);
    outline-offset: 3px;
}

.mizu-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
    .mizu-button {
        transition: none;
    }

    .mizu-button:active {
        transform: none;
    }
}

@supports not (backdrop-filter: blur(1px)) {
    .mizu-button--glass {
        background: var(--mizu-surface);
    }
}
</style>