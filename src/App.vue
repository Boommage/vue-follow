<template>
  <div class="card">
    <h2>Message: {{ message }}</h2>
    <h2>Number: {{ number }}</h2>
    <button @click="changeMessageToUpperCase">
      Change message to upper case
    </button>
    <button @click="incrementNumber">Increment number</button>
  </div>
  <div class="card">
    <h2>Name: {{ wizard.name }}</h2>
    <h2>Wand: {{ wizard.wand }}</h2>
    <button @click="changeNameToUpperCase">Change name to upper case</button>
    <button @click="changeWandCore">Change wand core</button>
    <button @click="changeWizard">Change wizard</button>
  </div>
  <div class="card">
    <h2>Array: {{ wizards }}</h2>
    <button @click="wizards.push('Draco')">Add a new wizard</button>
  </div>
</template>

<script setup>
//ref makes it easy to make dynamic websites - changes in the application state are reflected in the UI without explicit DOM manipulation
import { ref } from 'vue'

//ref() takes the arg and returns it wrapped within a ref object with a .value property -  proxy pattern
//aka ref() returns an enhanced version of the og data
let message = ref('Hello, Reactivity!')
let number = ref(1)

function changeMessageToUpperCase() {
  message.value = message.value.toUpperCase()
  console.log(message)
}
function incrementNumber() {
  number.value += 1
  console.log(number)
}

let wizard = ref({
  id: 1001,
  name: "Harry Potter",
  house: "Gryffindor",
  age: 17,
  wand: {
    core: "Pheonix feather",
    wood: "Holy"
  }
})

function changeNameToUpperCase() {
  wizard.value.name = wizard.value.name.toUpperCase()
}

function changeWandCore() {
  wizard.value.wand.core = "Unicorn hair"
}

function changeWizard() {
  wizard.value = {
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

let wizards = ref(['Harry', 'Hermione', 'Ron'])
</script>

<style scoped>
.card {
  background-color: purple;
  color: white;
  padding: 20px 10px;
  margin-bottom: 10px;
}
</style>

