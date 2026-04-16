<template>
  <div>
    <Navigation></Navigation>
    <router-view></router-view>
  </div>
</template>

<script setup>
//npm i json-server -g  -  a tool for creating a mock REST API from a simple json file
  //giga cracked to prototype, test, and integrate API functionalities without a fully functioning or real backend
  //you can call it with - npx json-server db.json
import Navigation from '@/components/Navigation.vue';

</script>

<style lang="scss" scoped>
.app {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>