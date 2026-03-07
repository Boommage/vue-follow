<template>
  <div class="card">
    <!-- ref names can be anything but they must be unique -->
    <h1 ref="title">Hello, Template Refs!</h1>
    <input type="text" ref="input"/>
    <br>
    <button @click="printDomElements">
      Print DOM elements in console log
    </button>
    <button @click="changeTitle">Change title</button>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

//these names must match the names of the ref's used above in html
let title = ref()
let input = ref()

function printDomElements() {
  console.log(title.value);
  console.log(input.value);
}

function changeTitle() {
  title.value.innerText = "Hello world!"
}

//when something gets mounted, the callback function is run
onMounted(() => {
  input.value.focus()
})
</script>

<style scoped>
.card {
  background-color: purple;
  color: white;
  padding: 20px 10px;
  margin-bottom: 10px;
}
</style>