<template>
  <h1>{{ message }}</h1>

  <div class="card">
    <h1>Scenario 1: Watch a "ref(primitive value)"</h1>
    <h2>Number: {{ num }}</h2>
    <button @click="num++">Increment number by 1</button>
  </div>

  <div class="card">
    <h1>Scenario 2: Watch a property in "ref(object)"</h1>
    <h2>Name: {{ wizard1.name }}</h2>
    <h2>Wand: {{ wizard1.wand }}</h2>
    <button @click="wizard1.name = wizard1.name.toUpperCase()">Change name to uppercase</button>
    <button @click="changeWizard1Wand">Change wand</button>
    <button @click="wizard1.wand.core = 'Unicorn hair'">Change wand core</button>
  </div>

  <div class="card">
    <h1>Scenario 3: Watch a "ref(object)"</h1>
    <h2>Name: {{ wizard2.name }}</h2>
    <h2>Wand: {{ wizard2.wand }}</h2>
    <button @click="wizard2.name = wizard2.name.toUpperCase()">
      Change name to upper case
    </button>
    <button @click="wizard2.wand.core = 'Phoenix feather'">
      Change wand core
    </button>
    <button @click="changeWizard">Change wizard</button>
  </div>
</template>

<script setup>
//how is a watcher diff from a computer prop
//A computed property is not allowed for send data to local storage, a watcher is
//fundamentally, a watchers role is to perform expensive operations in response to data changes - they make side effects
import { ref, watch } from 'vue'

let message = ref('Hello, Watchers!')

// Scenario 3: Watch a ref(object)
let wizard2 = ref({
  id: 1003,
  name: 'Ron Weasley',
  house: 'Gryffindor',
  age: 17,
  wand: {
    core: 'Unicorn hair',
    wood: 'Willow'
  }
})

function changeWizard() {
  wizard2.value = {
    id: 1002,
    name: 'Hermione Granger',
    house: 'Gryffindor',
    age: 17,
    wand: {
      core: 'Dragon heartstring',
      wood: 'Vine'
    }
  }
} 

watch(wizard2, (newVal, oldVal) => {
  console.log("Watch a ref(object): wizard2 changes",newVal,oldVal);
  
}, {deep: true})

// Scenario 2: Watch a property in a ref(object)
let wizard1 = ref({
  id: 1001,
  name: 'Harry Potter',
  house: 'Gryffindor',
  age: 17,
  wand: {
    core: 'Phoenix feather',
    wood: 'Holly'
  }
})

function changeWizard1Wand() {
  wizard1.value.wand = {
    core: 'Dragon heartstring',
    wood: 'Vine'
  }
}
//we can not watch wizard1.value.name bc it is not a valid watch src - to fix this, change to a function that returns the val
watch(() => wizard1.value.name, (newVal, oldVal) => {
  console.log("Watch a prop in a ref(object): wizard1 name changes",newVal, oldVal);
})

//this function only gets called when the entire object gets changed not just an element of the object
//it actually is looking at the address of the object - when a new object is made, a new address is made - not the case for internal changes 
//this can be fixed by implementing the option deep: true
watch(() => wizard1.value.wand, (newVal, oldVal) => {
  console.log("Watch a prop in a ref(object): wizard1 wand changes",newVal, oldVal);
  //If we do this however, the print will display the same object and not the changes - reminder b/c the address has not changed
}, {deep: true})

// Scenario 1: Watch a ref(primitive value), this is a common scenario.
let num = ref(1)

//watch method takes two args; 
  // 1. A watch src - can only be a getter effect function, a ref, a reactive object, or an arr of these types
  // 2. A function w/ 2 args(newVal, oldVal) - which are the old and new val of the value on the watch
//by default a watcher is lazy - the function wont be called until the src has changed
let stopWatch = watch(num, (oldVal, newVal) => {
  console.log("Watch a ref(primitive value): number changes", newVal, oldVal)
  //for some reason my program stops at 6 not 5 and idk why...
  if(newVal > 5) {
    stopWatch()
  }
  //by implementing this immediate: true as a third param we make the watcher callback when the page is loaded - eager watcher
}, {immediate: true})


// Scenario 4: Watch an array of ref(primitive value), a property of a ref(object), and a ref(object)
//the first argument is an array that has a ref primitive, a function that returns a prop, and a ref object
watch(
  [num, () => wizard1.value.name, wizard2],
  (newValue, oldValue) => {
    console.log(
      'Watch an array of ref(primitive value), a property of a ref(object), and a ref(object)'
    )
  },
  {
    deep: true
  }
)
</script>

<style scoped>
.card {
  background-color: purple;
  color: white;
  padding: 20px 10px;
  margin-bottom: 10px;
}
</style>
