<template>
    <nav>
        <!-- vue router provides built-in nav links called router-links -->
         <!-- it is actually a bad idea to hardcode router links -->
        <router-link :to="{ name: 'home'}">Home</router-link>
        <router-link :to="{ name: 'blogPosts'}">Blog Posts</router-link>
        <!-- <router-link :to="{ name: 'about'}">About</router-link> -->

        <!-- we can implement router links as a regular link -->
        <a href="#" @click="goToAbout" :class="{'router-link-active': $route.name === 'about'}">
            About
        </a>
         <!-- views are also vue components but they are special "route components" -->
          <!-- router components are rendered in the router-view component -->

        
    </nav>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

function goToAbout() {
    router.push({ name: 'about'})   
}

</script>

<style lang="scss" scoped>
nav {
    display: flex;
    justify-content: center;
    padding: 1.5rem;
    margin: 1rem;
    background-color: #f5f5f5;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    
    a {
        padding: 0.5rem;
    }

    .router-link-active {
        background-color: #007bff;
        color: #fff;
        border-color: #0056b3;
        border-radius: 6px;
        box-shadow: 0 6px 12px rgba(0,0,0,0.2);
        transform: translate(-2px);
    }
}

</style>