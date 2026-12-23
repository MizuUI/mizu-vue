import {
  createRouter,
  createWebHistory,
} from 'vue-router'

/* ==========================================
   MizuUI Documentation - Router

   History mode gives every page its own URL.
   On GitHub Pages, scripts/publish-docs-site.mjs
   writes a static copy of each route and a
   404.html fallback for deep links.
   ========================================== */

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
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
      import('../pages/components/button/Button.vue'),
  },

  {
    path: '/components/card',
    name: 'card',
    component: () =>
      import('../pages/components/layout/Card.vue'),
  },

  {
    path: '/components/dialog',
    name: 'dialog',
    component: () =>
      import('../pages/components/overlay/Dialog.vue'),
  },

  {
    path: '/components/confirm-dialog',
    name: 'confirm-dialog',
    component: () =>
      import('../pages/components/overlay/ConfirmDialog.vue'),
  },

  {
    path: '/components/input',
    name: 'input',
    component: () =>
      import('../pages/components/form/Input.vue'),
  },

  {
    path: '/components/textarea',
    name: 'textarea',
    component: () =>
      import('../pages/components/form/Textarea.vue'),
  },

  {
    path: '/components/checkbox',
    name: 'checkbox',
    component: () =>
      import('../pages/components/form/Checkbox.vue'),
  },

  {
    path: '/components/radio',
    name: 'radio',
    component: () =>
      import('../pages/components/form/Radio.vue'),
  },

  {
    path: '/components/select',
    name: 'select',
    component: () =>
      import('../pages/components/form/Select.vue'),
  },

  {
    path: '/components/date-picker',
    name: 'date-picker',
    component: () =>
      import('../pages/components/form/DatePicker.vue'),
  },

  {
    path: '/components/time-picker',
    name: 'time-picker',
    component: () =>
      import('../pages/components/form/TimePicker.vue'),
  },

  {
    path: '/components/toggle-button',
    name: 'toggle-button',
    component: () =>
      import('../pages/components/form/ToggleButton.vue'),
  },

  {
    path: '/components/toggle-switch',
    name: 'toggle-switch',
    component: () =>
      import('../pages/components/form/ToggleSwitch.vue'),
  },

  {
    path: '/components/divider',
    name: 'divider',
    component: () =>
      import('../pages/components/layout/Divider.vue'),
  },

  {
    path: '/components/icon',
    name: 'icon',
    component: () =>
      import('../pages/components/media/Icon.vue'),
  },

  {
    path: '/components/split-button',
    name: 'split-button',
    component: () =>
      import('../pages/components/button/SplitButton.vue'),
  },

  {
    path: '/components/tooltip',
    name: 'tooltip',
    component: () =>
      import('../pages/components/overlay/Tooltip.vue'),
  },

  {
    path: '/components/form-field',
    name: 'form-field',
    component: () =>
      import('../pages/components/form/FormField.vue'),
  },

  {
    path: '/components/tag',
    name: 'tag',
    component: () =>
      import('../pages/components/feedback/Tag.vue'),
  },

  {
    path: '/components/toast',
    name: 'toast',
    component: () =>
      import('../pages/components/feedback/Toast.vue'),
  },

  {
    path: '/components/accordion',
    name: 'accordion',
    component: () =>
      import('../pages/components/layout/Accordion.vue'),
  },

  {
    path: '/components/otp',
    name: 'otp',
    component: () =>
      import('../pages/components/form/OTP.vue'),
  },

  {
    path: '/components/rating',
    name: 'rating',
    component: () =>
      import('../pages/components/form/Rating.vue'),
  },

  {
    path: '/components/spinner',
    name: 'spinner',
    component: () =>
      import('../pages/components/feedback/Spinner.vue'),
  },

  {
    path: '/components/image',
    name: 'image',
    component: () =>
      import('../pages/components/media/Image.vue'),
  },

  {
    path: '/components/image-carousel',
    name: 'image-carousel',
    component: () =>
      import('../pages/components/media/ImageCarousel.vue'),
  },

  {
    path: '/components/skeleton',
    name: 'skeleton',
    component: () =>
      import('../pages/components/feedback/Skeleton.vue'),
  },

  {
    path: '/components/progress-bar',
    name: 'progress-bar',
    component: () =>
      import('../pages/components/feedback/ProgressBar.vue'),
  },

  {
    path: '/components/file-upload',
    name: 'file-upload',
    component: () =>
      import('../pages/components/form/FileUpload.vue'),
  },

  {
    path: '/components/data-table',
    name: 'data-table',
    component: () =>
      import('../pages/components/data/DataTable.vue'),
  },

  {
    path: '/components/data-view',
    name: 'data-view',
    component: () =>
      import('../pages/components/data/DataView.vue'),
  },

  {
    path: '/components/paginator',
    name: 'paginator',
    component: () =>
      import('../pages/components/data/Paginator.vue'),
  },

  {
    path: '/components/list-box',
    name: 'list-box',
    component: () =>
      import('../pages/components/data/ListBox.vue'),
  },

  {
    path: '/components/pick-list',
    name: 'pick-list',
    component: () =>
      import('../pages/components/data/PickList.vue'),
  },

  {
    path: '/components/fieldset',
    name: 'fieldset',
    component: () =>
      import('../pages/components/layout/Fieldset.vue'),
  },

  {
    path: '/components/panel',
    name: 'panel',
    component: () =>
      import('../pages/components/layout/Panel.vue'),
  },

  {
    path: '/components/slider',
    name: 'slider',
    component: () =>
      import('../pages/components/form/Slider.vue'),
  },

  {
    path: '/components/menu',
    name: 'menu',
    component: () =>
      import('../pages/components/menu/Menu.vue'),
  },

  {
    path: '/components/panel-menu',
    name: 'panel-menu',
    component: () =>
      import('../pages/components/menu/PanelMenu.vue'),
  },

  {
    path: '/components/stepper',
    name: 'stepper',
    component: () =>
      import('../pages/components/menu/Stepper.vue'),
  },

  {
    path: '/components/steps',
    name: 'steps',
    component: () =>
      import('../pages/components/menu/Steps.vue'),
  },

  {
    path: '/components/tab-menu',
    name: 'tab-menu',
    component: () =>
      import('../pages/components/menu/TabMenu.vue'),
  },

  {
    path: '/components/avatar',
    name: 'avatar',
    component: () =>
      import('../pages/components/media/Avatar.vue'),
  },

  {
    path: '/components/badge',
    name: 'badge',
    component: () =>
      import('../pages/components/feedback/Badge.vue'),
  },

  {
    path: '/components/message',
    name: 'message',
    component: () =>
      import('../pages/components/feedback/Message.vue'),
  },

  {
    path: '/components/breadcrumb',
    name: 'breadcrumb',
    component: () =>
      import('../pages/components/menu/Breadcrumb.vue'),
  },

  {
    path: '/components/tabs',
    name: 'tabs',
    component: () =>
      import('../pages/components/menu/Tabs.vue'),
  },

  {
    path: '/components/timeline',
    name: 'timeline',
    component: () =>
      import('../pages/components/data/Timeline.vue'),
  },

  {
    path: '/components/popover',
    name: 'popover',
    component: () =>
      import('../pages/components/overlay/Popover.vue'),
  },

  {
    path: '/components/drawer',
    name: 'drawer',
    component: () =>
      import('../pages/components/overlay/Drawer.vue'),
  },

  {
    path: '/components/multi-select',
    name: 'multi-select',
    component: () =>
      import('../pages/components/form/MultiSelect.vue'),
  },

  {
    path: '/components/auto-complete',
    name: 'auto-complete',
    component: () =>
      import('../pages/components/form/AutoComplete.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior(to, from, savedPosition) {
    // Switching doc tabs only changes the query, so keep the scroll position.
    if (to.path === from.path) return false

    return savedPosition || { top: 0 }
  },
})

export default router