<script setup>
import { computed, ref, watch } from 'vue'
import Dialog from '../Dialog/Dialog.vue'
import Button from '../../button/Button/Button.vue'
import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - ConfirmDialog
   ========================================== */

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: 'Confirm action',
  },

  message: {
    type: String,
    default: '',
  },

  confirmLabel: {
    type: String,
    default: 'Confirm',
  },

  cancelLabel: {
    type: String,
    default: 'Cancel',
  },

  color: {
    type: String,
    default: 'mizu',
    validator: (value) =>
      [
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
      ].includes(value),
  },

  icon: {
    type: String,
    default: '',
  },

  loading: {
    type: Boolean,
    default: false,
  },

  closable: {
    type: Boolean,
    default: true,
  },

  dismissableMask: {
    type: Boolean,
    default: false,
  },

  closeOnConfirm: {
    type: Boolean,
    default: true,
  },

  width: {
    type: String,
    default: '26rem',
  },
})

/* ==========================================
   Events
   ========================================== */

const emit = defineEmits([
  'update:visible',
  'confirm',
  'cancel',
  'show',
  'hide',
])

/* ==========================================
   State
   ========================================== */

const confirming = ref(false)

const isBusy = computed(() =>
  props.loading || confirming.value
)

/* ==========================================
   Visibility
   ========================================== */

function updateVisible(value) {
  if (!value) {
    requestCancel()
  } else {
    emit('update:visible', true)
  }
}

/* ==========================================
   Cancel
   ========================================== */

function requestCancel() {
  if (isBusy.value) {
    return
  }

  emit('cancel')
  emit('update:visible', false)
}

/* ==========================================
   Confirm
   ========================================== */

function requestConfirm() {
  if (isBusy.value) {
    return
  }

  confirming.value = true

  emit('confirm')

  if (props.closeOnConfirm) {
    emit('update:visible', false)
  }

  confirming.value = false
}

/* ==========================================
   Lifecycle
   ========================================== */

watch(
  () => props.visible,
  (visible) => {
    if (!visible) {
      confirming.value = false
    }
  }
)
</script>

<template>
  <Dialog
    :visible="visible"
    :title="title"
    :width="width"
    :closable="closable && !isBusy"
    :dismissable-mask="dismissableMask && !isBusy"
    @update:visible="updateVisible"
    @show="$emit('show')"
    @hide="$emit('hide')"
  >
    <!-- ======================================
         Content
         ====================================== -->

    <div class="mizu-confirm-dialog__body">
      <div
        v-if="icon"
        class="mizu-confirm-dialog__icon"
        :style="{
          '--mizu-confirm-color': `var(--mizu-${color})`,
        }"
        aria-hidden="true"
      >
        <Icon :name="icon" />
      </div>

      <div class="mizu-confirm-dialog__message">
        <slot>
          {{ message }}
        </slot>
      </div>
    </div>

    <!-- ======================================
         Footer
         ====================================== -->

    <template #footer>
      <Button
        :label="cancelLabel"
        color="gray"
        variant="outlined"
        :disabled="isBusy"
        @click="requestCancel"
      />

      <Button
        :label="confirmLabel"
        :color="color"
        :disabled="isBusy"
        @click="requestConfirm"
      />
    </template>
  </Dialog>
</template>

<style scoped>
/* ==========================================
   MizuUI - ConfirmDialog
   ========================================== */

.mizu-confirm-dialog__body {
  display: flex;
  align-items: flex-start;
  gap: 1rem;

  min-width: 0;
}

.mizu-confirm-dialog__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 2.75rem;
  height: 2.75rem;

  border-radius: 0.875rem;

  background: color-mix(
    in srgb,
    var(--mizu-confirm-color) 12%,
    transparent
  );

  color: var(--mizu-confirm-color);

  font-size: 1.25rem;
}

.mizu-confirm-dialog__message {
  flex: 1;
  min-width: 0;

  color: var(--mizu-text);
  font-size: var(--mizu-font-size-md);
  line-height: 1.65;

  overflow-wrap: anywhere;
}

.mizu-confirm-dialog__message:empty {
  display: none;
}

@media (max-width: 480px) {
  .mizu-confirm-dialog__body {
    gap: 0.75rem;
  }

  .mizu-confirm-dialog__icon {
    width: 2.5rem;
    height: 2.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mizu-confirm-dialog__icon {
    transition: none;
  }
}
</style>