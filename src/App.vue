<template>
  <Base_Layout>
    <!-- v-slot has the shorthand, # -->
    <template #header>
      <h1>Here might be a page title</h1>
    </template>

      <p>A paragraph of the main content</p>
      <p>Another one</p>

    <template v-slot:footer>
      <p>Here is some contact info</p>
    </template>
  </Base_Layout>
</template>

<script setup>
import Base_Layout from './Base_Layout.vue';
</script>

<style scoped>

</style>