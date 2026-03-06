<template>
  <h1>{{ message }}</h1>
  <button @click="sortUsersByAge">Sort Users By Age</button>
  <button @click="hideInactive = !hideInactive">
    {{ toggleButtonName }}
  </button>
  <!-- There is a problem with this line -->
  <!-- We are coupling the computing logic with the UI -->
  <!-- This problem can be resolved via. Computed Properties -->
  <h2>Number of active users (computed property): {{ numOfActiveUsers }}</h2>
  <h2>Number of active users (computed property): {{ numOfActiveUsers }}</h2>
  <h2>Number of active users (computed property): {{ numOfActiveUsers }}</h2>
  <!-- Computed properties are cached based on their reactive dependencies -->
   <!-- A computer property will only re-evaluate when some of its reactive dependencies have changed -->
   <!-- Hence the function call is printed 3 times while the computed property only prints once -->
  <h2>Number of active users (function call): {{ computeNumOfActiveUsers() }}</h2>
  <h2>Number of active users (function call): {{ computeNumOfActiveUsers() }}</h2>
  <h2>Number of active users (function call): {{ computeNumOfActiveUsers() }}</h2>

  
  <table>
    <tr>
      <th>Index</th>
      <th>Id</th>
      <th>Name</th>
      <th>Age</th>
      <th>Operation</th>
    </tr>
    <tr v-for="(user, index) in filteredUsers" :key="user.id">
      <td>{{ index + 1 }}</td>
      <td>{{ user.id }}</td>
      <td :class="{ inactive: !user.isActive }">
        {{ user.name }}
      </td>
      <td>{{ user.age }}</td>
      <td>
        <button @click="user.isActive = !user.isActive">
          {{ user.isActive ? "Deactivate" : "Restore" }}
        </button>
      </td>
    </tr>
  </table>
</template>

<script setup>
//computed props allow you to define a property that is calculated based on other data properties in the vue component
  //if any dependencies change, vue automatically recalculates the computed property and updates the DOM accordingly
//IMPORTANT!! Computed properties should only perform pure computation with no side effects
  //aka DO NOT: Mutate other state, make async requests, or mutate the DOM inside a computed property
import { computed, ref } from "vue";

let message = ref("Hello, Computed Properties!");

const users = ref([
  { id: 1001, name: "John Smith", age: 26, isActive: false },
  { id: 1002, name: "Tom Doe", age: 16, isActive: false },
  { id: 1003, name: "Frankin Wong", age: 18, isActive: true },
]);

let hideInactive = ref(false);

function sortUsersByAge() {
  users.value.sort((a, b) => a.age - b.age);
}

let toggleButtonName = computed(() =>
  hideInactive.value ? "Show All" : "Hide Inactive",
);

//computed method that takes a function as an argument and returns a value - this value is automatically a ref object
//note - users is a ref object. For convince vue unwraps the ref object in mustache notation but not in script.
//Hence we need to use users.value

//A computed property automatically tracks its reactive dependencies
let numOfActiveUsers = computed(() => {
  console.log("computer prop");
  return users.value.filter((user) => user.isActive).length;
});

//the logic of this function call and the computed property above is the exact same
let computeNumOfActiveUsers = () => {
  console.log("function call");

  return users.value.filter((user) => user.isActive).length;
};

//remember that since the value returned from a computed method is a ref, you must use value to get the actual value
console.log(numOfActiveUsers.value);

//this var is too attempt to not modify the original val but declare a new arr
let filteredUsers = computed(() =>
  hideInactive.value
    ? users.value.filter((user) => user.isActive)
    : users.value,
);
</script>

<style scoped>
.inactive {
  color: red;
  text-decoration: line-through;
}
</style>
