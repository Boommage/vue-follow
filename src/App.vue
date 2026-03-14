<template>
  <!-- Template Content - Content present inside the element -->
   <!-- By default components do not recieve template content -->
    <!-- Vue slots enables the ability to do this -->
  <AlertBox></AlertBox>
  <AlertBox></AlertBox>
  <AlertBox>
    <h1>The request timed out. Please refresh and try again...</h1>
  </AlertBox>
  <h1>Hello, Slots!</h1>
</template>

<script setup>
import AlertBox from './AlertBox.vue';
</script>

<style lang="scss" scoped>

</style>