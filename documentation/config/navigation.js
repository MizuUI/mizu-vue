/* ==========================================
   MizuUI Documentation - Navigation

   Shared navigation configuration for the
   documentation website.

   Uses the MizuUI PanelMenu model format.

   Each item has:
   - key: unique identifier
   - label: visible navigation text
   - icon: optional MizuUI icon
   - to: Vue Router destination
   - items: nested navigation entries

   Routing is handled by the documentation
   application, not PanelMenu.
   ========================================== */

export const navigation = [
  /* ========================================
     Getting Started
     ======================================== */

  {
    key: 'getting-started',
    label: 'Getting Started',
    icon: 'home',
    items: [
      {
        key: 'home',
        label: 'Home',
        to: '/',
      },
      {
        key: 'installation',
        label: 'Installation',
        to: '/getting-started/installation',
      },
    ],
  },

  /* ========================================
     Button
     ======================================== */

  {
    key: 'button',
    label: 'Button',
    icon: 'bolt',
    items: [
      {
        key: 'button-component',
        label: 'Button',
        to: '/components/button',
      },
      {
        key: 'split-button',
        label: 'SplitButton',
        to: '/components/split-button',
      },
    ],
  },

  /* ========================================
     Form
     ======================================== */

  {
    key: 'form',
    label: 'Form',
    icon: 'pencil',
    items: [
      {
        key: 'checkbox',
        label: 'Checkbox',
        to: '/components/checkbox',
      },
      {
        key: 'date-picker',
        label: 'DatePicker',
        to: '/components/date-picker',
      },
      {
        key: 'file-upload',
        label: 'FileUpload',
        to: '/components/file-upload',
      },
      {
        key: 'form-field',
        label: 'FormField',
        to: '/components/form-field',
      },
      {
        key: 'input',
        label: 'Input',
        to: '/components/input',
      },
      {
        key: 'otp',
        label: 'OTP',
        to: '/components/otp',
      },
      {
        key: 'radio',
        label: 'Radio',
        to: '/components/radio',
      },
      {
        key: 'rating',
        label: 'Rating',
        to: '/components/rating',
      },
      {
        key: 'select',
        label: 'Select',
        to: '/components/select',
      },
      {
        key: 'slider',
        label: 'Slider',
        to: '/components/slider',
      },
      {
        key: 'textarea',
        label: 'Textarea',
        to: '/components/textarea',
      },
      {
        key: 'time-picker',
        label: 'TimePicker',
        to: '/components/time-picker',
      },
      {
        key: 'toggle-button',
        label: 'ToggleButton',
        to: '/components/toggle-button',
      },
      {
        key: 'toggle-switch',
        label: 'ToggleSwitch',
        to: '/components/toggle-switch',
      },
    ],
  },

  /* ========================================
     Data
     ======================================== */

  {
    key: 'data',
    label: 'Data',
    icon: 'list',
    items: [
      {
        key: 'data-table',
        label: 'DataTable',
        to: '/components/data-table',
      },
      {
        key: 'data-view',
        label: 'DataView',
        to: '/components/data-view',
      },

      {
        key: 'paginator',
        label: 'Paginator',
        to: '/components/paginator',
      },

      {
        key: 'list-box',
        label: 'ListBox',
        to: '/components/list-box',
      },
      {
        key: 'pick-list',
        label: 'PickList',
        to: '/components/pick-list',
      },
    ],
  },

  /* ========================================
     Overlay
     ======================================== */

  {
    key: 'overlay',
    label: 'Overlay',
    icon: 'window-maximize',
    items: [
      {
        key: 'confirm-dialog',
        label: 'ConfirmDialog',
        to: '/components/confirm-dialog',
      },
      {
        key: 'dialog',
        label: 'Dialog',
        to: '/components/dialog',
      },
      {
        key: 'tooltip',
        label: 'Tooltip',
        to: '/components/tooltip',
      },
    ],
  },

  /* ========================================
     Menu
     ======================================== */

  {
    key: 'menu',
    label: 'Menu',
    icon: 'bars',
    items: [
      {
        key: 'menu-component',
        label: 'Menu',
        to: '/components/menu',
      },
      {
        key: 'panel-menu',
        label: 'PanelMenu',
        to: '/components/panel-menu',
      },
      {
        key: 'stepper',
        label: 'Stepper',
        to: '/components/stepper',
      },
      {
        key: 'steps',
        label: 'Steps',
        to: '/components/steps',
      },
      {
        key: 'tab-menu',
        label: 'TabMenu',
        to: '/components/tab-menu',
      },
    ],
  },

  /* ========================================
     Feedback
     ======================================== */

  {
    key: 'feedback',
    label: 'Feedback',
    icon: 'info-circle',
    items: [
      {
        key: 'progress-bar',
        label: 'ProgressBar',
        to: '/components/progress-bar',
      },
      {
        key: 'skeleton',
        label: 'Skeleton',
        to: '/components/skeleton',
      },
      {
        key: 'spinner',
        label: 'Spinner',
        to: '/components/spinner',
      },
      {
        key: 'tag',
        label: 'Tag',
        to: '/components/tag',
      },
      {
        key: 'toast',
        label: 'Toast',
        to: '/components/toast',
      },
    ],
  },

  /* ========================================
     Icons
     ======================================== */

  {
    key: 'icons',
    label: 'Icons',
    icon: 'star',
    items: [
      {
        key: 'icon',
        label: 'Icon',
        to: '/components/icon',
      },
    ],
  },

  /* ========================================
     Media
     ======================================== */

  {
    key: 'media',
    label: 'Media',
    icon: 'image',
    items: [
      {
        key: 'image',
        label: 'Image',
        to: '/components/image',
      },
      {
        key: 'image-carousel',
        label: 'ImageCarousel',
        to: '/components/image-carousel',
      },
    ],
  },

  /* ========================================
     Layout
     ======================================== */

  {
    key: 'layout',
    label: 'Layout',
    icon: 'th-large',
    items: [
      {
        key: 'accordion',
        label: 'Accordion',
        to: '/components/accordion',
      },
      {
        key: 'card',
        label: 'Card',
        to: '/components/card',
      },
      {
        key: 'divider',
        label: 'Divider',
        to: '/components/divider',
      },
      {
        key: 'fieldset',
        label: 'Fieldset',
        to: '/components/fieldset',
      },
      {
        key: 'panel',
        label: 'Panel',
        to: '/components/panel',
      },
    ],
  },
]

/* ==========================================
   Navigation Helpers
   ========================================== */

/**
 * Find a navigation item by its route.
 *
 * Used to identify the active component
 * when navigating directly to a URL.
 */
export function findNavigationItem(path) {
  for (const group of navigation) {
    const item = group.items?.find(
      (entry) => entry.to === path
    )

    if (item) {
      return item
    }
  }

  return null
}

/**
 * Find the parent group containing a route.
 *
 * Used to automatically expand the correct
 * PanelMenu section.
 */
export function findNavigationGroup(path) {
  return navigation.find((group) =>
    group.items?.some(
      (item) => item.to === path
    )
  ) ?? null
}

/**
 * Find a navigation item by its label.
 *
 * Maintains compatibility with existing
 * documentation pages that emit:
 *
 * emit('navigate', 'Button')
 */
export function findNavigationByLabel(label) {
  for (const group of navigation) {
    const item = group.items?.find(
      (entry) => entry.label === label
    )

    if (item) {
      return item
    }
  }

  return null
}