<template>
  <h1>{{ message }}</h1>
  <!-- v-bind is a directive used to bind a js expression to a html attribute. -->
   <!-- Enables the ability to dynamically set one or more attributes of an html element to a value of a js expression -->
   <!-- One important use case is manipulating an html element's classlist and inline styles-->
  <img v-bind:src="imageUrl" alt="" />
  <br />
  <!-- Since v-bind is so commonly used, it has a shorthand syntax -->
  <img :src="imageUrl" alt="" />
  <br>

  <button @click="changeImg">Change image</button>
  <hr>
  <input type="text" :value="defaultInputText"/>

    <!-- Three ways to use v-bind with css -->
  <hr>
  <!-- 1. Put css class in a variable -->
  <p :class="className">Harry Potter</p>

  <!-- passing js object - values are either true or false -->
  <p :class="{inactive: isInactive, center: isCenter}">Harry Potter</p>

  <!-- put an array into v-bind -->
  <p :class="['active', 'center']">Harry Potter</p>
 
</template>

<script setup>
import { ref } from 'vue';

let message = 'Hello, v-bind!'

// To have Reactivity(Live Modify variables) I need to wrap this variable into ref()
let imageUrl = ref('/public/img/banner_1.jpg')

function changeImg() {
  imageUrl.value = "/public/img/banner_2.jpg"
}
let defaultInputText = "Write something here..."

let className = "active"

let isInactive = ref(false)
let isCenter = ref(false)
</script>

<style scoped>
img {
  max-width: 300px;
}

.active {
  color: green;
}

.inactive {
  color: red;
  text-decoration: line-through;
}

.center {
  text-align: center;
}
</style>
