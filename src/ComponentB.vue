<template>
    <div style="background-color: lightblue;">
        <h2>
            This is Component B
        </h2>
        {{ messageFromApp }}
        <button @click="updateMessage">Update Message</button>
    </div>
</template>

<script setup>
import { inject } from 'vue';

 

//inject takes one arg - the injection key
//its important to note that we passed as a ref obj not as value
//You should not change the value here - let the parent mutate the state of message
//if you want to change the value here - use a passed function by deconstruction
let {message: messageFromApp, updateMessage } = inject('msg')
</script>

<style scoped></style>