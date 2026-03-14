<template>
    <ul>
        <li v-for="student in list" :key="student.id">
            <!-- This attribute can be anything - these are called slot -->
            <slot :stu="student">
                {{ student.name }}
            </slot>
        </li>
    </ul>
</template>

<script setup>
defineProps(['list']) 
</script>

<style scoped>

</style>