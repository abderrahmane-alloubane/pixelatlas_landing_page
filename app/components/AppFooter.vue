<script setup lang="ts">
// This component has almost no logic — its whole job is the markup below.
// Vue still needs <script setup> if you later want to add data here, e.g.:
// const links = [{ label: 'Contact', to: 'mailto:hello@example.com' }]
// ...and then loop over it with v-for in the #right slot.
</script>

<template>
  <!-- UFooter is another Nuxt UI layout component. :ui overrides its padding/border. -->
  <UFooter
    :ui="{
      container: 'border-t border-default lg:py-8'
    }"
  >
    <!-- #left and #right are slots built into UFooter. Only #left is used here. -->
    <template #left>
      <p class="text-sm text-dimmed">
        <!-- {{ }} prints a JavaScript expression. The year updates itself automatically. -->
        © {{ new Date().getFullYear() }} Alloubane abderrahmane - Bakali mohammed amine / Pixel Atlas
      </p>
    </template>
  </UFooter>
</template>
