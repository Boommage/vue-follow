<template>
    <div>
        <h1>Welcome to Vue Router Demo</h1>
        <p>Explore the navigation bar to see routing in action!</p>
        <button @click="handleLogout" v-if="isAuthenticated">Log out</button>
    </div>
</template>

<script setup>
import { isAuthenticated, logout } from '@/apis/auth';
import { useNavStore } from '@/stores/navStore';
import { useRouter } from 'vue-router';

const { updateNavRoutes } = useNavStore()

const router = useRouter()

const handleLogout = () => {
    //remove dynamically added routes if any
    if(router.hasRoute('vipExclusive')) {
        router.removeRoute('vipExclusive')
        updateNavRoutes()
    }
    logout()
}

</script>

<style lang="scss" scoped></style>