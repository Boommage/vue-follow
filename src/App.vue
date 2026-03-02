<template>
  <h1>{{ message }}</h1>
  <p>
    What has keys but can't open locks, space but no room, and you can enter but
    can't go outside? What am I?
  </p>

  <!-- Computed properties also improves this...  -->
  <button style="width: 200px" @click="showAnswer = !showAnswer">
    {{ !showAnswer ? 'Show me the answer!' : 'Hide the answer!' }}
  </button>

  <!-- real conditional rendering - v-if is also lazy -->
   <!-- v-if has higher toggle costs - due to constantly being destroyed and created - use if not changing often-->
  <div v-if="showAnswer">A keyboard.</div>

  <!-- element is always rendered in the DOM tree -->
   <!-- v-show has higher initial render costs - use if toggling very often-->
  <div v-show="showAnswer">A keyboard.</div>

  <!-- Rendering only one text based on a condition -->
  <!-- <div v-if="Math.random() > 0.5">Now you see me</div>
  <div v-else>Now you don't</div> -->
</template>

<script setup>
import { ref } from 'vue'

let message = ref('Hello, v-if!')

let showAnswer = ref(false)
</script>

<style scoped></style>