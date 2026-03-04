<template>
  <h1>{{ message }}</h1>
  <button @click="sortUsersByAge">Sort users by age</button>
  <button @click="hideInactiveUsers">Hide Inactive Users</button>
  <button @click="showFirstTwoUsers">Show First Two Users</button>
  <ul>
    <li v-for="(user, index) in users" :key="user.id">
      {{ index }} - {{ user.id }} - {{ user.name }} - {{ user.age }} -
      {{ user.isActive }}
    </li>
  </ul>
</template>

<script setup>
//there are two types of array methods - Mutation and Non-mutating
/*Mutation Methods
  push(), pop(), shift(), unshift(), splice(), sort(), and reverse()
*/
/*Non-Mutation Methods
  filter(), concat(), slice()
*/
//IMPORTANT!!! - vue does not re-render the entire list when replacing arr with non-mutation methods
//By replacing the old arr with the new arr will by proxy lose the old arr.
import { ref } from 'vue'

let message = ref('Hello, Array Change Detection!')

const users = ref([
  { id: 1001, name: 'John Smith', age: 26, isActive: false },
  { id: 1002, name: 'Tom Doe', age: 16, isActive: false },
  { id: 1003, name: 'Frankin Wong', age: 18, isActive: true }
])

function sortUsersByAge() {
  users.value.sort((a, b) => a.age - b.age)
}

function hideInactiveUsers() {
  //the filter method is non-mutating
    //it is not changing the original arr but is returning a new arr
    //but when we do this we will lose the original arr
   users.value = users.value.filter((user) => user.isActive)
}

//filter, concat, and slice and non-mutating
function showFirstTwoUsers() {
  users.value = users.value.slice(0,2)
}

</script>

<style scoped>
.inactive {
  color: red;
  text-decoration: line-through;
}
</style>