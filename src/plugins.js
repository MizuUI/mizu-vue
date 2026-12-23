import * as MizuUI from './index.js'

/* ==========================================
   MizuUI - Vue Plugin

   Registers every exported MizuUI component and
   the v-tooltip directive in one call.

   Applications can supply their own prop defaults
   without maintaining component lists.
   ========================================== */

export * from './index.js'

const excludedExports = new Set(['default', 'Tooltip', 'useToast'])

/* ==========================================
   Apply Defaults
   ========================================== */

// Overrides prop defaults on a copy of the component, so refs, exposed
// methods and identity checks (for example DataTable and Column) keep working.
function withDefaults(component, defaults) {
  const props = component.props

  if (!props || Array.isArray(props)) return component

  const overridden = { ...props }
  let changed = false

  for (const [key, value] of Object.entries(defaults)) {
    if (!(key in props)) continue

    const definition = props[key]

    // A null default means the prop inherits from a parent (AccordionPanel).
    if (definition && definition.default === null) continue

    overridden[key] =
      definition && typeof definition === 'object' && !Array.isArray(definition)
        ? { ...definition, default: value }
        : { type: definition, default: value }

    changed = true
  }

  return changed ? { ...component, props: overridden } : component
}

/* ==========================================
   Plugin Factory
   ========================================== */

export function createMizuUI(options = {}) {
  const { color, defaults = {} } = options

  return {
    install(app) {
      for (const [name, component] of Object.entries(MizuUI)) {
        if (excludedExports.has(name)) continue
        if (!component || typeof component !== 'object') continue

        const componentDefaults = {
          ...(color ? { color } : {}),
          ...defaults[name],
        }

        app.component(name, withDefaults(component, componentDefaults))
      }

      if (MizuUI.Tooltip) {
        app.directive('tooltip', MizuUI.Tooltip)
      }
    },
  }
}
