<template>
  <div>
    <!-- vue utilizes the {{  }}  syntax denoted as mustache notation - whatever is in the syntax is treated as a js expression and vue will insert the result in the DOM at desired location-->
     <!-- This is a fundamental concept used to bind data from script to template. Abstracting away getElementFromId and other direct DOM functions-->
    <h1>{{ message }}</h1>
    <hr>
    <h1>number: {{ num }}</h1>
    <hr>
    <h1> doubleNum(50): {{ doubleNum(50) }}</h1>
    <hr>
    <h1>number * 2 = {{ num * 2 }}</h1>
    <hr>
    <h1>{{ num > 150 ? "number is greater than 150" : "number is less than 150" }}</h1>
    <hr>
    <h1 v-text="num"></h1>
    <hr>
    <h1>{{ harry }}</h1>
    <h1>{{ harry.name }}</h1>
    <hr>
    <h1>{{ hogwartsWizards }}</h1>
    <hr>
    <h1>{{ hogwartsWizards[0] }}</h1>
    <hr>
    <h1>{{ rawHtml }}</h1>
    <hr>
    <h1 v-text="rawHtml"></h1>
    <hr>
    <!-- Never use this on user provided content-->
    <h1 v-html="rawHtml"></h1>
  </div>
</template>

<script setup>
let message = "Hello Vue!"
let num = 350

function doubleNum(num) {
  return num*2
}

let harry = {
  id: 1001,
  name: 'Harry Potter',
  house: 'Gryffindor',
  age: 17, // Age during the final battle of Hogwarts
  wand: {
    core: 'Phoenix feather',
    wood: 'Holly'
  }
}
const hogwartsWizards = [
  {
    id: 1001,
    name: 'Harry Potter',
    house: 'Gryffindor',
    age: 17,
    wand: {
      core: 'Phoenix feather',
      wood: 'Holly'
    }
  },
  {
    id: 1002,
    name: 'Hermione Granger',
    house: 'Gryffindor',
    age: 17,
    wand: {
      core: 'Dragon heartstring',
      wood: 'Vine'
    }
  },
  {
    id: 1003,
    name: 'Ron Weasley',
    house: 'Gryffindor',
    age: 17,
    wand: {
      core: 'Unicorn hair',
      wood: 'Willow'
    }
  },
  {
    id: 1004,
    name: 'Draco Malfoy',
    house: 'Slytherin',
    age: 17,
    wand: {
      core: 'Dragon heartstring',
      wood: 'Hawthorn'
    }
  }
]

let rawHtml = '<span style="color: red">This should be red</span>'
</script>

<style lang="scss" scoped>

</style>