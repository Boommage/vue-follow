<template>
  <div class="blog-post">
    <p>
        {{ message }}
    </p>
    <!-- Display the id, title, and content of a blog post. -->
     <h2>{{ id }} - {{ blogPostTitle }}</h2>
     <h4>{{ blogPostContent }}</h4>
     <!-- Custom events are made with the $emit func -->
      <!-- The emit func recieves two params: 1.  -->
       <!-- $emit is only usable in template - not script -->
     <button @click="$emit('delete-blog-post', id)">Delete post</button>

     <!-- If you wanted to use emit as a function --> 
     <button @click="emit('delete-blog-post', id)">Delete post</button>

  </div>
</template>

<script setup>
import { ref } from 'vue';

let message = ref("This is the BlogPost Component.")

const props = defineProps({
    id: Number,
    blogPostTitle: String,
    blogPostContent: String,
})

//if you wanted to use emit as a function instead of $emit then do this
const emit = defineEmits(['delete-blog-post'])
function emitDeletePostEvent(id) {
    emit('delete-blog-post', id)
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