<template>
  <div class="blog-post">
    <p>
        {{ message }}
    </p>
    <!-- Display the id, title, and content of a blog post. -->
     <h2>{{ id }} - {{ blogPostTitle }}</h2>
     <h4>{{ blogPostContent }}</h4>
     <button @click="changeBlogPostTitle = 'A diff title'">Change blog post title</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

let message = ref("This is the BlogPost Component.")
//Props are defined here in the child component - expect to be passed by the parent
//Note to self - defineProps looks for single quotes specifically
// const props = defineProps(['id','blogPostTitle','blogPostContent'])

//This is an alternative way to define props
    //I like this syntax a whole lot more... Feels more typescript
const props = defineProps({
    id: Number,
    blogPostTitle: String,
    blogPostContent: String,
})
//you can not directly access the props like - console.log(id) in script - only in template
    //but since defineProps returns a obj of the props passed we can just use the var props

//props are read only show we shouldn't mutate it period
function changeBlogPostTitle() {
    props.blogPostTitle = "A diff title"
}

console.log(props.id)


</script>

<style scoped>
.blog-post {
    background-color: aqua;
    padding: 10px;
    margin-bottom: 10px;
}
</style>