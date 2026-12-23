<script setup>
import { computed, inject } from 'vue'

import Icon from '../../media/Icon/Icon.vue'

/* ==========================================
   MizuUI - PanelMenuList (internal)

   Renders one level of a PanelMenu and
   recurses for nested groups. Each group
   owns a region that animates open and
   closed. State and events are provided
   by the parent PanelMenu.
   ========================================== */

defineOptions({
  name: 'PanelMenuList',
})

/* ==========================================
   Properties
   ========================================== */

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },

  depth: {
    type: Number,
    default: 0,
  },

  path: {
    type: String,
    default: '',
  },
})

/* ==========================================
   Shared PanelMenu Context
   ========================================== */

const menu = inject('mizuPanelMenu')

/* ==========================================
   Entries

   Paths use the original index so keys
   match PanelMenu's active-item lookup.
   Order drives the stagger animation.
   ========================================== */

const entries = computed(() =>
  props.items
    .map((item, index) => ({
      item,
      path: props.path
        ? `${props.path}-${index}`
        : String(index),
    }))
    .filter(({ item }) =>
      item !== null && typeof item === 'object'
    )
    .map((entry, order) => ({
      ...entry,
      key: entry.item.key ?? entry.path,
      order,
    }))
)
</script>

<template>
  <ul
    class="mizu-panelmenu__list"
    :class="{ 'mizu-panelmenu__list--nested': depth > 0 }"
  >
    <li
      v-for="entry in entries"
      :key="entry.key"
      class="mizu-panelmenu__entry"
      :style="{ '--mizu-panelmenu-order': entry.order }"
    >
      <!-- ==================================
           Expandable Group
           ================================== -->

      <template v-if="menu.hasChildren(entry.item)">
        <button
          type="button"
          class="mizu-panelmenu__item mizu-panelmenu__group"
          :class="{
            'mizu-panelmenu__item--expanded':
              menu.isExpanded(entry.key),
          }"
          :style="{ '--mizu-panelmenu-depth': depth }"
          :disabled="menu.isDisabled(entry.item)"
          :aria-expanded="menu.isExpanded(entry.key)"
          :aria-controls="menu.regionId(entry.key)"
          @click="menu.toggleGroup(entry.key, entry.item)"
          @keydown="menu.handleKeydown($event, entry.key, entry.item)"
        >
          <span class="mizu-panelmenu__leading">
            <Icon
              v-if="entry.item.icon"
              :name="menu.iconName(entry.item.icon)"
              class="mizu-panelmenu__icon"
              aria-hidden="true"
            />

            <span class="mizu-panelmenu__label">
              {{ entry.item.label }}
            </span>
          </span>

          <Icon
            name="chevron-down"
            class="mizu-panelmenu__chevron"
            aria-hidden="true"
          />
        </button>

        <!-- Animated region -->
        <div
          :id="menu.regionId(entry.key)"
          class="mizu-panelmenu__region"
          :class="{
            'mizu-panelmenu__region--expanded':
              menu.isExpanded(entry.key),
          }"
          :style="{ '--mizu-panelmenu-depth': depth }"
          :inert="!menu.isExpanded(entry.key) || undefined"
        >
          <div class="mizu-panelmenu__region-inner">
            <PanelMenuList
              :items="entry.item.items"
              :depth="depth + 1"
              :path="entry.path"
            />
          </div>
        </div>
      </template>

      <!-- ==================================
           Navigation Item
           ================================== -->

      <button
        v-else
        type="button"
        class="mizu-panelmenu__item mizu-panelmenu__link"
        :class="{
          'mizu-panelmenu__item--active':
            menu.isActive(entry.key),
        }"
        :style="{ '--mizu-panelmenu-depth': depth }"
        :disabled="menu.isDisabled(entry.item)"
        :aria-current="
          menu.isActive(entry.key) ? 'page' : undefined
        "
        @click="menu.selectItem(entry.key, entry.item, $event)"
      >
        <span
          class="mizu-panelmenu__indicator"
          aria-hidden="true"
        />

        <span class="mizu-panelmenu__leading">
          <Icon
            v-if="entry.item.icon"
            :name="menu.iconName(entry.item.icon)"
            class="mizu-panelmenu__icon"
            aria-hidden="true"
          />

          <span class="mizu-panelmenu__label">
            {{ entry.item.label }}
          </span>
        </span>
      </button>
    </li>
  </ul>
</template>

<style scoped>
/* ==========================================
   MizuUI - PanelMenu Items and Motion
   ========================================== */

/* ==========================================
   List
   ========================================== */

.mizu-panelmenu__list {
  display: flex;
  flex-direction: column;
  gap: var(--mizu-panelmenu-gap);

  margin: 0;
  padding: 0;

  list-style: none;
}

/* Nested spacing lives inside the region
   so it collapses with it */
.mizu-panelmenu__list--nested {
  padding-top: var(--mizu-panelmenu-gap);
}

.mizu-panelmenu__entry {
  min-width: 0;
}

/* ==========================================
   Items
   ========================================== */

.mizu-panelmenu__item {
  position: relative;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  padding: var(--mizu-panelmenu-padding);

  padding-left: calc(
    0.75rem +
    var(--mizu-panelmenu-depth) *
    var(--mizu-panelmenu-indent)
  );

  border: 1px solid transparent;
  border-radius: 0.625rem;

  background: transparent;
  color: var(--mizu-text);

  font-family: inherit;
  font-size: var(--mizu-font-size-md);
  line-height: 1.4;
  text-align: left;

  cursor: pointer;

  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.12s ease;
}

/* Press feedback */
.mizu-panelmenu__item:active:not(:disabled) {
  transform: scale(0.985);
}

/* ==========================================
   Leading Content
   ========================================== */

.mizu-panelmenu__leading {
  display: flex;
  align-items: center;
  gap: 0.75rem;

  min-width: 0;
  flex: 1;

  transition: transform 0.25s var(--mizu-panelmenu-ease);
}

.mizu-panelmenu__label {
  min-width: 0;
  overflow-wrap: anywhere;
}

/* ==========================================
   Icons
   ========================================== */

.mizu-panelmenu__icon {
  flex-shrink: 0;

  font-size: 1.125rem;
  line-height: 1;

  color: var(--mizu-text-muted);

  transition:
    transform 0.35s var(--mizu-panelmenu-spring),
    color 0.2s ease;
}

/* ==========================================
   Groups
   ========================================== */

.mizu-panelmenu__group {
  font-weight: 600;

  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 7%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 12%,
    transparent
  );
}

.mizu-panelmenu__group.mizu-panelmenu__item--expanded {
  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 12%,
    transparent
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 22%,
    transparent
  );
}

.mizu-panelmenu__group .mizu-panelmenu__icon {
  color: var(--mizu-panelmenu-color);
}

/* Icon lifts slightly when its group opens */
.mizu-panelmenu__item--expanded .mizu-panelmenu__icon {
  transform: scale(1.1);
}

/* ==========================================
   Chevron
   ========================================== */

.mizu-panelmenu__chevron {
  flex-shrink: 0;

  font-size: 0.875rem;
  line-height: 1;

  color: var(--mizu-text-muted);

  transition:
    transform 0.4s var(--mizu-panelmenu-spring),
    color 0.2s ease;
}

.mizu-panelmenu__item--expanded .mizu-panelmenu__chevron {
  transform: rotate(180deg);
  color: var(--mizu-panelmenu-color);
}

/* ==========================================
   Hover
   ========================================== */

@media (hover: hover) {
  .mizu-panelmenu__item:hover:not(:disabled) {
    background: color-mix(
      in srgb,
      var(--mizu-panelmenu-color) 9%,
      transparent
    );
  }

  .mizu-panelmenu__group:hover:not(:disabled) {
    background: color-mix(
      in srgb,
      var(--mizu-panelmenu-color) 16%,
      transparent
    );
  }

  /* Links nudge towards their content */
  .mizu-panelmenu__link:hover:not(:disabled)
  .mizu-panelmenu__leading {
    transform: translateX(3px);
  }
}

/* ==========================================
   Active Item
   ========================================== */

.mizu-panelmenu__item--active {
  background: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 15%,
    var(--mizu-panelmenu-active-base)
  );

  border-color: color-mix(
    in srgb,
    var(--mizu-panelmenu-color) 30%,
    transparent
  );

  font-weight: 600;
}

.mizu-panelmenu__item--active .mizu-panelmenu__icon {
  color: var(--mizu-panelmenu-color);
}

/* ==========================================
   Active Indicator

   Sits on the parent group's guide line
   and springs in when the item activates.
   ========================================== */

.mizu-panelmenu__indicator {
  position: absolute;

  top: 22%;
  bottom: 22%;

  left: calc(
    0.75rem +
    (var(--mizu-panelmenu-depth) - 1) *
    var(--mizu-panelmenu-indent) +
    0.5625rem - 1.5px
  );

  width: 3px;

  border-radius: 9999px;

  background: var(--mizu-panelmenu-accent);

  opacity: 0;
  transform: scaleY(0);

  transition:
    transform 0.4s var(--mizu-panelmenu-spring),
    opacity 0.2s ease;
}

.mizu-panelmenu__item--active .mizu-panelmenu__indicator {
  opacity: 1;
  transform: scaleY(1);
}

/* ==========================================
   Region

   Collapses using CSS grid rows, the same
   technique as Fieldset.
   ========================================== */

.mizu-panelmenu__region {
  position: relative;

  display: grid;
  grid-template-rows: 0fr;

  min-width: 0;

  transition:
    grid-template-rows
    calc(var(--mizu-panelmenu-duration) * 0.8)
    var(--mizu-panelmenu-ease);
}

.mizu-panelmenu__region--expanded {
  grid-template-rows: 1fr;

  transition-duration: var(--mizu-panelmenu-duration);
}

.mizu-panelmenu__region-inner {
  min-width: 0;
  min-height: 0;

  overflow: hidden;
}

/* ==========================================
   Guide Line

   Grows down beside an expanded group's
   children, aligned with the group icon.
   ========================================== */

.mizu-panelmenu__region::before {
  content: '';

  position: absolute;

  top: calc(var(--mizu-panelmenu-gap) + 0.35rem);
  bottom: 0.35rem;

  left: calc(
    0.75rem +
    var(--mizu-panelmenu-depth) *
    var(--mizu-panelmenu-indent) +
    0.5625rem - 0.5px
  );

  width: 1px;

  background: linear-gradient(
    to bottom,
    color-mix(in srgb, var(--mizu-panelmenu-color) 50%, transparent),
    color-mix(in srgb, var(--mizu-panelmenu-color) 12%, transparent)
  );

  opacity: 0;
  transform: scaleY(0);
  transform-origin: top;

  pointer-events: none;

  transition:
    transform 0.2s ease,
    opacity 0.15s ease;
}

.mizu-panelmenu__region--expanded::before {
  opacity: 1;
  transform: scaleY(1);

  transition:
    transform 0.5s var(--mizu-panelmenu-ease) 0.05s,
    opacity 0.3s ease 0.05s;
}

/* ==========================================
   Staggered Children

   Opening: children fade and slide in one
   after another. Closing: they fade out
   together, quickly.
   ========================================== */

.mizu-panelmenu__region
> .mizu-panelmenu__region-inner
> .mizu-panelmenu__list
> .mizu-panelmenu__entry {
  opacity: 0;
  transform: translateY(-6px);

  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.mizu-panelmenu__region--expanded
> .mizu-panelmenu__region-inner
> .mizu-panelmenu__list
> .mizu-panelmenu__entry {
  opacity: 1;
  transform: none;

  transition:
    opacity 0.3s ease,
    transform 0.4s var(--mizu-panelmenu-ease);

  transition-delay: calc(
    min(var(--mizu-panelmenu-order), 10) *
    var(--mizu-panelmenu-stagger) +
    40ms
  );
}

/* ==========================================
   Focus

   Inset so the region's clipping never
   cuts the outline off.
   ========================================== */

.mizu-panelmenu__item:focus-visible {
  outline: 2px solid var(--mizu-focus);
  outline-offset: -2px;
}

/* ==========================================
   Disabled
   ========================================== */

.mizu-panelmenu__item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ==========================================
   Reduced Motion
   ========================================== */

@media (prefers-reduced-motion: reduce) {
  .mizu-panelmenu__item,
  .mizu-panelmenu__leading,
  .mizu-panelmenu__icon,
  .mizu-panelmenu__chevron,
  .mizu-panelmenu__indicator,
  .mizu-panelmenu__region,
  .mizu-panelmenu__region::before,
  .mizu-panelmenu__region
  > .mizu-panelmenu__region-inner
  > .mizu-panelmenu__list
  > .mizu-panelmenu__entry {
    transition: none !important;
  }

  .mizu-panelmenu__item:active:not(:disabled) {
    transform: none;
  }
}
</style>