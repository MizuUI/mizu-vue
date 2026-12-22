<script setup>
import {
  ref,
  shallowRef,
  watch,
  onMounted,
  onUnmounted,
} from 'vue'

import AppSidebar from '../layout/AppSidebar.vue'

import HomeDocs from './Home.vue'
import InstallationDocs from './getting-started/Installation.vue'
import ButtonDocs from './components/Button.vue'
import CardDocs from './components/Card.vue'
import DialogDocs from './components/Dialog.vue'
import ConfirmDialogDocs from './components/ConfirmDialog.vue'
import InputDocs from './components/Input.vue'
import TextareaDocs from './components/Textarea.vue'
import CheckboxDocs from './components/Checkbox.vue'
import RadioDocs from './components/Radio.vue'
import SelectDocs from './components/Select.vue'
import DatePickerDocs from './components/DatePicker.vue'
import TimePickerDocs from './components/TimePicker.vue'
import ToggleButtonDocs from './components/ToggleButton.vue'
import ToggleSwitchDocs from './components/ToggleSwitch.vue'
import DividerDocs from './components/Divider.vue'
import IconDocs from './components/Icon.vue'
import SplitButtonDocs from './components/SplitButton.vue'
import TooltipDocs from './components/Tooltip.vue'
import FormFieldDocs from './components/FormField.vue'
import TagDocs from './components/Tag.vue'
import ToastDocs from './components/Toast.vue'
import AccordianDocs from './components/Accordian.vue'
import OTPDocs from './components/OTP.vue'
import RatingDocs from './components/Rating.vue'
import SpinnerDocs from './components/Spinner.vue'
import ImageDocs from './components/Image.vue'
import ImageCarouselDocs from './components/ImageCarousel.vue'
import SkeletonDocs from './components/Skeleton.vue'
import ProgressBarDocs from './components/ProgressBar.vue'
import FileUploadDocs from './components/FileUpload.vue'
import ListBoxDocs from './components/ListBox.vue'
import PickListDocs from './components/PickList.vue'
import FieldsetDocs from './components/Fieldset.vue'
import PanelDocs from './components/Panel.vue'
import SliderDocs from './components/Slider.vue'

/* ==========================================
   MizuUI Documentation - Navigation
   ========================================== */

const navigation = [
  { label: 'Home', component: HomeDocs },
  { label: 'Installation', component: InstallationDocs },
  { label: 'Button', component: ButtonDocs },
  { label: 'Card', component: CardDocs },
  { label: 'Dialog', component: DialogDocs },
  { label: 'ConfirmDialog', component: ConfirmDialogDocs },
  { label: 'Input', component: InputDocs },
  { label: 'Textarea', component: TextareaDocs },
  { label: 'Checkbox', component: CheckboxDocs },
  { label: 'Radio', component: RadioDocs },
  { label: 'Select', component: SelectDocs },
  { label: 'DatePicker', component: DatePickerDocs },
  { label: 'TimePicker', component: TimePickerDocs },
  { label: 'ToggleButton', component: ToggleButtonDocs },
  { label: 'ToggleSwitch', component: ToggleSwitchDocs },
  { label: 'Divider', component: DividerDocs },
  { label: 'Icon', component: IconDocs },
  { label: 'SplitButton', component: SplitButtonDocs },
  { label: 'ToolTip', component: TooltipDocs },
  { label: 'FormField', component: FormFieldDocs },
  { label: 'Tag', component: TagDocs },
  { label: 'Toast', component: ToastDocs },
  { label: 'Accordian', component: AccordianDocs },
  { label: 'OTP', component: OTPDocs },
  { label: 'Rating', component: RatingDocs },
  { label: 'Spinner', component: SpinnerDocs },
  { label: 'Image', component: ImageDocs },
  { label: 'ImageCarousel', component: ImageCarouselDocs },
  { label: 'Skeleton', component: SkeletonDocs },
  { label: 'ProgressBar', component: ProgressBarDocs },
  { label: 'FileUpload', component: FileUploadDocs },
  { label: 'ListBox', component: ListBoxDocs },
  { label: 'PickList', component: PickListDocs },
  { label: 'Fieldset', component: FieldsetDocs },
  { label: 'Panel', component: PanelDocs },
  { label: 'Slider', component: SliderDocs },
]

/* ==========================================
   Selected Documentation Page
   ========================================== */

const selectedPage = shallowRef(HomeDocs)

/* ==========================================
   Mobile Navigation
   ========================================== */

const isSidebarOpen = ref(false)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar() {
  isSidebarOpen.value = false
}

function navigateTo(label) {
  const item = navigation.find((entry) => entry.label === label)

  if (item) {
    selectPage(item.component)
  }
}

function selectPage(component) {
  selectedPage.value = component
  closeSidebar()

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

/* ==========================================
   Keyboard Dismissal
   ========================================== */

function handleKeydown(event) {
  if (event.key === 'Escape' && isSidebarOpen.value) {
    closeSidebar()
  }
}

/* ==========================================
   Background Scrolling
   ========================================== */

watch(isSidebarOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

/* ==========================================
   Expose Navigation to AppLayout
   ========================================== */

defineExpose({
  isSidebarOpen,
  toggleSidebar,
})
</script>

<template>
  <div class="docs-layout">
    <!-- Mobile Backdrop -->
    <div
      v-if="isSidebarOpen"
      class="docs-sidebar-backdrop"
      aria-hidden="true"
      @click="closeSidebar"
    />

    <!-- Sidebar -->
    <div
      id="docs-mobile-navigation"
      class="docs-sidebar-container"
      :class="{ 'is-open': isSidebarOpen }"
    >
      <AppSidebar
        :navigation="navigation"
        :selected-page="selectedPage"
        @select="selectPage"
      />
    </div>

    <!-- Documentation Content -->
    <main class="docs-content">
      <component
        :is="selectedPage"
        @navigate="navigateTo"
      />
    </main>
  </div>
</template>

<style scoped>
/* ==========================================
   Documentation Layout
   ========================================== */

.docs-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: calc(100vh - 83px);
}

.docs-sidebar-container {
  min-width: 0;
}

.docs-content {
  min-width: 0;
  max-width: 1400px;
  width: 100%;
  padding: 40px;
}

/* ==========================================
   Mobile Backdrop
   ========================================== */

.docs-sidebar-backdrop {
  display: none;
}

/* ==========================================
   Responsive
   ========================================== */

@media (max-width: 768px) {
  .docs-layout {
    display: block;
    min-height: calc(100vh - 65px);
  }

  .docs-sidebar-container {
    position: fixed;
    top: 65px;
    left: 0;
    bottom: 0;

    z-index: 30;

    width: min(280px, 85vw);
    overflow-y: auto;

    background: var(--mizu-surface);
    border-right: 1px solid var(--mizu-border);

    box-shadow: 12px 0 32px rgba(0, 0, 0, 0.12);

    transform: translateX(-100%);
    transition: transform 0.25s ease;
  }

  .docs-sidebar-container.is-open {
    transform: translateX(0);
  }

  .docs-sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 65px 0 0;

    z-index: 25;

    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }

  .docs-content {
    max-width: 100%;
    padding: 24px 20px;
  }
}

@media (max-width: 380px) {
  .docs-content {
    padding: 20px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .docs-sidebar-container {
    transition: none;
  }
}
</style>