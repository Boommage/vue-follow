<template>
  <h1>{{ message }}</h1>
  <div class="card">
    <h2 ref="title">This is the App component.</h2>
    <h2>Number: {{ number }}</h2>
    <button @click="number++">Increment number by one</button>
    <button @click="isShow = !isShow">Toggle component1</button>
    <Component1 v-if="isShow"></Component1>
  </div>
</template>

<script setup>
//vue life cycle hooks allow us to execute code at specific points in the a components life
//onMounted, onUpdated, and onUnmounted - the most common 
//onMounted - useful for fetching data from remote API's
//onUpdated - useful for accessing or manipulating the DOM after it has been updated - focusing elements, perform animations, measure performance, etc.
//onUnmounted - useful for cleaning up things - releasing resources like DOM event listeners, server connections, and or timers


//a parent is the last component of its child's components get mounted
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
  watch
} from 'vue'

import Component1 from './Component1.vue'

let message = ref('Hello, Lifecycle Hooks!')

let number = ref(1)
let title = ref(null)

let isShow = ref(true)

console.log("App component is setup");

//when this component enters before mount state, evoke the callback func
onBeforeMount(() => {
  console.log("App component is before mount.");
  console.log(number.value)
  console.log(title.value)
})

onMounted(() => {
  console.log("App component is mounted");
  console.log(title.value);
})
//ONLY updating the DOM tree will trigger the onBeforeUpdate and onUpdate

//onBeforeUpdate is really useful for saving scroll positions and performing measurements
onBeforeUpdate(() => {
  console.log('App component is before update.')
})

//call after a component has updated its DOM tree
//a parent component's updated hook is called after that of its child components
onUpdated(() => {
  console.log('App component is updated.')
})
onBeforeUnmount(() => {
  console.log('App component is before unmount.')
})
onUnmounted(() => {
  console.log('App component is unmounted.')
})
//watchers are called before either of the update functions - onBeforeUpdate and onUpdate
//this is because the data is changed before the DOM is changed
watch(number, () => {
  console.log("Number changes");
  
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
