<script setup>
import { Avatar, AvatarGroup } from '@/index.js'

import Documentation from '../../../views/Documentation.vue'

/* ==========================================
   MizuUI Documentation - Avatar
   ========================================== */

const sizes = ['sm', 'md', 'lg', 'xl']

const colors = [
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
]

const statuses = ['online', 'busy', 'away', 'offline']

const people = [
  'Ada Lovelace',
  'Grace Hopper',
  'Alan Turing',
  'Katherine Johnson',
  'Linus Torvalds',
  'Margaret Hamilton',
]

const properties = [
  { name: 'image', type: 'String', default: "''", description: 'Image URL. Falls back to initials or the icon if it fails to load.' },
  { name: 'alt', type: 'String', default: "''", description: 'Accessible name. Defaults to label.' },
  { name: 'label', type: 'String', default: "''", description: 'Text from which up to two initials are derived.' },
  { name: 'icon', type: 'String', default: "''", description: 'MizuUI icon shown when there is no image or label. Defaults to a user icon.' },
  { name: 'size', type: 'String', default: "'md'", description: 'Avatar size: sm, md, lg or xl.' },
  { name: 'shape', type: 'String', default: "'circle'", description: 'Avatar shape: circle or square.' },
  { name: 'color', type: 'String', default: "'glass'", description: 'Glass or one of the MizuUI colours.' },
  { name: 'status', type: 'String', default: "''", description: 'Status dot: online, busy, away or offline.' },
]

const slots = [
  { name: 'default', type: '-', default: 'Initials or icon', description: 'Custom content shown when there is no image.' },
]

const groupProperties = [
  { name: 'max', type: 'Number', default: '0', description: 'Maximum avatars shown before collapsing into +N. 0 shows all.' },
  { name: 'size', type: 'String', default: "'md'", description: 'Size applied to every avatar in the group.' },
]

const groupSlots = [
  { name: 'default', type: 'Avatar[]', default: '-', description: 'The Avatars to stack. Supports v-for.' },
]
</script>

<template>
  <Documentation title="Avatar">
    <template #description>
      <p>
        Avatar represents a person or entity with an
        image, initials or an icon. AvatarGroup stacks
        several avatars with a "+N" overflow.
      </p>
    </template>

    <template #examples>
      <section class="docs-section">
        <h2>Import</h2>

        <pre><code>import { Avatar, AvatarGroup } from '@mizuui/mizu-vue'</code></pre>
      </section>

      <section class="docs-section">
        <h2>Content</h2>

        <p>
          Show an <code>image</code>, initials derived from
          <code>label</code>, or an <code>icon</code>. A
          broken image falls back to initials.
        </p>

        <div class="docs-preview">
          <Avatar image="https://picsum.photos/id/64/128/128" label="Ada Lovelace" />
          <Avatar label="Grace Hopper" />
          <Avatar icon="star" />
          <Avatar />
          <Avatar image="/missing.png" label="Broken Image" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Sizes</h2>

        <div class="docs-preview">
          <Avatar v-for="size in sizes" :key="size" :size="size" label="Alan Turing" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Shape</h2>

        <div class="docs-preview">
          <Avatar label="Circle" shape="circle" />
          <Avatar label="Square" shape="square" />
          <Avatar label="Square" shape="square" size="xl" />
        </div>
      </section>

      <section class="docs-section">
        <h2>Colours</h2>

        <p>Glass is the default. Coloured avatars stay visible at rest.</p>

        <div class="docs-preview">
          <Avatar label="Glass" />
          <Avatar
            v-for="color in colors"
            :key="color"
            :color="color"
            :label="color"
          />
        </div>
      </section>

      <section class="docs-section">
        <h2>Status</h2>

        <div class="docs-preview">
          <Avatar
            v-for="status in statuses"
            :key="status"
            :status="status"
            :label="status"
            size="lg"
          />
          <Avatar status="online" shape="square" label="Square" size="lg" />
        </div>
      </section>

      <section class="docs-section">
        <h2>AvatarGroup</h2>

        <p>
          Avatars overlap. Set <code>max</code> to collapse
          the rest into a "+N" avatar.
        </p>

        <div class="docs-preview docs-preview--stack">
          <AvatarGroup>
            <Avatar v-for="person in people.slice(0, 4)" :key="person" :label="person" />
          </AvatarGroup>

          <AvatarGroup :max="3" size="lg">
            <Avatar v-for="person in people" :key="person" :label="person" />
          </AvatarGroup>

          <AvatarGroup :max="4" size="sm">
            <Avatar v-for="person in people" :key="person" :label="person" color="mizu" />
          </AvatarGroup>
        </div>
      </section>

      <section class="docs-section">
        <h2>Avatar Properties</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="property in properties" :key="property.name">
                <td><code>{{ property.name }}</code></td>
                <td>{{ property.type }}</td>
                <td><code>{{ property.default }}</code></td>
                <td>{{ property.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <h2>Avatar Slots</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="slot in slots" :key="slot.name">
                <td><code>{{ slot.name }}</code></td>
                <td>{{ slot.type }}</td>
                <td>{{ slot.default }}</td>
                <td>{{ slot.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <h2>AvatarGroup Properties</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="property in groupProperties" :key="property.name">
                <td><code>{{ property.name }}</code></td>
                <td>{{ property.type }}</td>
                <td><code>{{ property.default }}</code></td>
                <td>{{ property.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="docs-section">
        <h2>AvatarGroup Slots</h2>

        <div class="docs-table-wrapper">
          <table class="docs-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="slot in groupSlots" :key="slot.name">
                <td><code>{{ slot.name }}</code></td>
                <td>{{ slot.type }}</td>
                <td>{{ slot.default }}</td>
                <td>{{ slot.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <template #accessibility>
      <section class="docs-section">
        <h2>Accessibility</h2>

        <ul class="docs-list">
          <li>
            Avatars with a <code>label</code> or <code>alt</code>
            expose <code>role="img"</code> with that name; the
            visible initials are hidden from assistive technology.
          </li>

          <li>
            Status is announced as text, not conveyed by colour alone.
          </li>

          <li>
            The overflow avatar is named "N more".
          </li>

          <li>
            Avatars are not interactive. Wrap one in a button or
            link when it needs to be activated.
          </li>
        </ul>
      </section>
    </template>
  </Documentation>
</template>
