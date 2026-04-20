<template>
    <div>
        <h1>This is the about page!</h1>
    </div>
</template>

<script setup>
import { onBeforeRouteLeave } from 'vue-router';

//This hook is called when we leave the about page
    //Known as an In-Component Guard - useful for stopping page navigation when there are unsafe changes
onBeforeRouteLeave((to, from) => {
    window.alert('Don\'t forget to like us on Facebook!')
})

</script>

<style lang="scss" scoped>

</style>