<template>
  <!-- Each button contains its own ref data -->
  <!-- <ButtonCounter/>
  <ButtonCounter/> -->

  <!-- You can use kebab-case to make a child component version of the same component -->
   <!-- I hate this tbh -->
  <!-- <button-counter/> -->

  <!-- The browser does not reconize non standard html tags so these components will be just buttons in html -->

   <hr/>
   
   <div style="background-color: orange; padding: 5px;">This is the root component.</div>
   <ComponentA/>
   <ComponentA/>
</template>

<script setup>
import ButtonCounter from './ButtonCounter.vue';
//remember @ is an alias for ./src so this works too
import ComponentA from '@/ComponentA.vue';

</script>

<style scoped>

</style>