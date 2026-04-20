<template>
    <div class="blog-posts-layout">
        <aside class="blog-post-list">
            <BlogPostList></BlogPostList>
        </aside>
        <main class="blog-post-content-with-sidebar">
            <!-- This is the default router view -->
            <router-view class="blog-post-content" name="default" v-slot="{ Component, route }">
                <transition 
                    mode="out-in" 
                    enter-active-class="animate__animated animate__fadeIn animate__rotateInDownLeft animate__faster"
                    leave-active-class="animate__animated animate__fadeOut animate__rotateOutUpRight animate__faster"
                >
                    <component :is="Component" :key="route.path"/>
                </transition>
            </router-view>
            <!-- This is the named router view -->
            <router-view class="blog-post-content " name="sidebar"></router-view>
        </main>
    </div>
</template>

<script setup>
import BlogPostList from '@/components/BlogPostList.vue';


</script>

<style lang="scss" scoped>
.blog-posts-layout {
    display: flex;
    width: 100%;
    gap: 1rem;

    .blog-post-list {
        flex: 0 0 25%;
    }
    .blog-post-content {
        flex: 0 0 75%;
    }
    .blog-post-content-with-sidebar {
        display: flex;
        flex: 0 0 75%;

        .blog-post-content {
            flex: 1; //take up the remaining space
        }
    }
}
</style>