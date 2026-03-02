<template>
  <h1>{{ message }}</h1>

  <button v-on:click="replaceText('v-on is fun!')">Replace text</button>
  <!-- v-on is used so often there is also a shorthand for v-on. It is the @ -->
  <button @click="replaceText('v-on is fun!')">Replace text</button>
  <hr />
  <p>An input field where the user can ONLY enter numbers:</p>
  <!-- $event is the action that just happened. In this case, the keydown event -->
  <input type="text" @keydown="handleInput($event)" />

  <hr />
  <!-- prevent can stop any event as a shorthand instead of writing a new function -->
  <!-- This action is called an event modifier -->
  <div
    style="width: 100px; height: 100px; background-color: aqua"
    @contextmenu.prevent="console.log('Show a custom context menu instead...')"
  ></div>

  <!-- event propigation - we will trigger both events if they are nested in each other -->
  <!-- This can be stopped with the event.stopPropagation() function call or the .stop cal,l -->
  <!-- <div id="mouseover" @mouseover="fun1">
    <textarea @mouseover.stop="fun2($event)">This is a text area.</textarea>
  </div> -->

  <!-- vue js provides modifers for the most used keys  -->
  <div>
    Press down the "Enter" key will trigger a console log print:
    <input
      type="text"
      @keydown.enter="console.log('You pressed the Enter key.')"
    />
  </div>
  <div>
    Press down the "Arrow Down" key will trigger a console log print:
    <input
      type="text"
      @keydown.down="console.log('You pressed the Arrow Down key.')"
    />
  </div>
  <div>
    Press down the "Space" key will trigger a console log print:
    <input
      type="text"
      @keydown.space="console.log('You pressed the Space key.')"
    />
  </div>
  <div>
    Press down the "b" key will trigger a console log print:
    <input type="text" @keydown.b="console.log('You pressed the B key.')" />
  </div>
  <div>
    Press down the "Ctrl c" will trigger a console log print:
    <input type="text" @keydown.ctrl.c="console.log('You pressed Ctrl c.')" />
  </div>
</template>

<script setup>
import { ref } from "vue";

let message = ref("Hello, v-on!");

function replaceText(msg) {
  message.value = msg;
}

function handleInput(event) {
  console.log(event);
  let keyCode = event.keyCode;
  //check if key pressed is 0-9 - 48 and 57 represents key 0-9
  if (keyCode < 48 || keyCode > 57) {
    //preventDefault is a vanilla js function
    event.preventDefault();
  }
}

function fun1() {
  console.log("mouse over div");
}

function fun2() {
  //event.stopPropagation()
  console.log("mouse over text area");
}
</script>

<style scoped>
#mouseover {
  text-align: right;
  background-color: purple;
  width: 300px;
  height: 300px;
}
</style>
