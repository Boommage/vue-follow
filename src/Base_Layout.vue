<template>
    <div>
        <header>
            <!-- We want header content here -->
             <!-- Any named slot must have a corresponding v-slot:name in the parent -->
             <slot name="header"></slot>
        </header>
        <main>
            <!-- We want main content here -->

            <!-- Any slot with no name is considered the default slot -->
             <!-- Unamed slots by default actually have the name defualt  so no name = default-->
             <slot name="default"></slot>
        </main>
        <footer>
            <!-- We want footer content here -->
             <slot name="footer"></slot>
        </footer>
    </div>
</template>

<script setup></script>

<style scoped></style>