<template>
  <h1>Message: {{ message }}</h1>
  <div>
    <ComponentA style="background-color: orange;"></ComponentA>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue'
import ComponentA from './ComponentA.vue';

let message = ref('Hello, Provide/inject!')

//We can pass the message ref directly to Component B without drilling
//By using the provide function

function updateMessage() {
  message.value = "GAMER!!!"
}

//Provide has two arguments: 1. Injection Key(A str code), 2. The value you want to inject
//You can use multiple provide function calls as long as you use a diff key
//provide('msg', message) 

//if you want the child to have the ability to modify the the passed value, pass a func
provide('msg', {message, updateMessage})
</script>

<style scoped></style>