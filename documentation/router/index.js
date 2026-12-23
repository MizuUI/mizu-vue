import {
  createRouter,
  createWebHashHistory,
} from 'vue-router'

/* ==========================================
   MizuUI Documentation - Router

   Hash history supports GitHub Pages without
   requiring server-side route configuration.
   ========================================== */

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/Home.vue'),
  },

  {
    path: '/getting-started/installation',
    name: 'installation',
    component: () =>
      import('../pages/getting-started/Installation.vue'),
  },

  {
    path: '/components/button',
    name: 'button',
    component: () =>
      import('../pages/components/Button.vue'),
  },

  {
    path: '/components/card',
    name: 'card',
    component: () =>
      import('../pages/components/Card.vue'),
  },

  {
    path: '/components/dialog',
    name: 'dialog',
    component: () =>
      import('../pages/components/Dialog.vue'),
  },

  {
    path: '/components/confirm-dialog',
    name: 'confirm-dialog',
    component: () =>
      import('../pages/components/ConfirmDialog.vue'),
  },

  {
    path: '/components/input',
    name: 'input',
    component: () =>
      import('../pages/components/Input.vue'),
  },

  {
    path: '/components/textarea',
    name: 'textarea',
    component: () =>
      import('../pages/components/Textarea.vue'),
  },

  {
    path: '/components/checkbox',
    name: 'checkbox',
    component: () =>
      import('../pages/components/Checkbox.vue'),
  },

  {
    path: '/components/radio',
    name: 'radio',
    component: () =>
      import('../pages/components/Radio.vue'),
  },

  {
    path: '/components/select',
    name: 'select',
    component: () =>
      import('../pages/components/Select.vue'),
  },

  {
    path: '/components/date-picker',
    name: 'date-picker',
    component: () =>
      import('../pages/components/DatePicker.vue'),
  },

  {
    path: '/components/time-picker',
    name: 'time-picker',
    component: () =>
      import('../pages/components/TimePicker.vue'),
  },

  {
    path: '/components/toggle-button',
    name: 'toggle-button',
    component: () =>
      import('../pages/components/ToggleButton.vue'),
  },

  {
    path: '/components/toggle-switch',
    name: 'toggle-switch',
    component: () =>
      import('../pages/components/ToggleSwitch.vue'),
  },

  {
    path: '/components/divider',
    name: 'divider',
    component: () =>
      import('../pages/components/Divider.vue'),
  },

  {
    path: '/components/icon',
    name: 'icon',
    component: () =>
      import('../pages/components/Icon.vue'),
  },

  {
    path: '/components/split-button',
    name: 'split-button',
    component: () =>
      import('../pages/components/SplitButton.vue'),
  },

  {
    path: '/components/tooltip',
    name: 'tooltip',
    component: () =>
      import('../pages/components/Tooltip.vue'),
  },

  {
    path: '/components/form-field',
    name: 'form-field',
    component: () =>
      import('../pages/components/FormField.vue'),
  },

  {
    path: '/components/tag',
    name: 'tag',
    component: () =>
      import('../pages/components/Tag.vue'),
  },

  {
    path: '/components/toast',
    name: 'toast',
    component: () =>
      import('../pages/components/Toast.vue'),
  },

  {
    path: '/components/accordion',
    name: 'accordion',
    component: () =>
      import('../pages/components/Accordion.vue'),
  },

  {
    path: '/components/otp',
    name: 'otp',
    component: () =>
      import('../pages/components/OTP.vue'),
  },

  {
    path: '/components/rating',
    name: 'rating',
    component: () =>
      import('../pages/components/Rating.vue'),
  },

  {
    path: '/components/spinner',
    name: 'spinner',
    component: () =>
      import('../pages/components/Spinner.vue'),
  },

  {
    path: '/components/image',
    name: 'image',
    component: () =>
      import('../pages/components/Image.vue'),
  },

  {
    path: '/components/image-carousel',
    name: 'image-carousel',
    component: () =>
      import('../pages/components/ImageCarousel.vue'),
  },

  {
    path: '/components/skeleton',
    name: 'skeleton',
    component: () =>
      import('../pages/components/Skeleton.vue'),
  },

  {
    path: '/components/progress-bar',
    name: 'progress-bar',
    component: () =>
      import('../pages/components/ProgressBar.vue'),
  },

  {
    path: '/components/file-upload',
    name: 'file-upload',
    component: () =>
      import('../pages/components/FileUpload.vue'),
  },

  {
    path: '/components/list-box',
    name: 'list-box',
    component: () =>
      import('../pages/components/ListBox.vue'),
  },

  {
    path: '/components/pick-list',
    name: 'pick-list',
    component: () =>
      import('../pages/components/PickList.vue'),
  },

  {
    path: '/components/fieldset',
    name: 'fieldset',
    component: () =>
      import('../pages/components/Fieldset.vue'),
  },

  {
    path: '/components/panel',
    name: 'panel',
    component: () =>
      import('../pages/components/Panel.vue'),
  },

  {
    path: '/components/slider',
    name: 'slider',
    component: () =>
      import('../pages/components/Slider.vue'),
  },

  {
    path: '/components/menu',
    name: 'menu',
    component: () =>
      import('../pages/components/Menu.vue'),
  },

  {
    path: '/components/panel-menu',
    name: 'panel-menu',
    component: () =>
      import('../pages/components/PanelMenu.vue'),
  },

  {
    path: '/components/tab-menu',
    name: 'tab-menu',
    component: () =>
      import('../pages/components/TabMenu.vue'),
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior() {
    return { top: 0 }
  },
})

export default router