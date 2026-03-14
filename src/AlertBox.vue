<template>
  <div class="alert">
    ERROR:
    <!-- this slot component repersents the template content -->
     <!-- The content inside of the slot element is only displayed if nothing is passed -->
    <slot>Oops! Something went wrong...</slot>
  </div>
</template>

<script setup>

</script>

<style scoped>
.alert {
  background-color: #f0c3c0;
  padding: 15px;
  margin: 10px 0;
  border: 1px solid #e7a9a7;
  border-radius: 4px;
  font-family: Arial, sans-serif;
  font-size: 14px;
}
</style>