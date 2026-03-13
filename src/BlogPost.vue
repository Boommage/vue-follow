<template>
  <div class="blog-post">
    <p>
        {{ message }}
    </p>
    <!-- Display the id, title, and content of a blog post. -->
     <h2>{{ id }} - {{ blogPostTitle }}</h2>
     <div>
        <input type="text" v-model="blogPostTitle">
     </div>
     <h4>{{ blogPostContent }}</h4>
     <div>
        Modify the content: <input type="text" v-model="blogPostContent">
     </div>
     <button @click="$emit('delete-blog-post', id)">Delete post</button>
     <button @click="emit('delete-blog-post', id)">Delete post</button>

  </div>
</template>

<script setup>
import { ref } from 'vue';

let message = ref("This is the BlogPost Component.")

const props = defineProps({
    id: Number
})
//note we removed blogPostContent: String and blogPostTitle: String - 
    // bc they are no longer being used as a prop
//it is now being used as a v-model

//if you wanted to use emit as a function instead of $emit then do this
const emit = defineEmits(['delete-blog-post'])
function emitDeletePostEvent(id) {
    emit('delete-blog-post', id)
}

//this blogPostContent is a ref that enables two way binding within the child and parent 

//if you have multiple v-models then you need to specify the name in the func else leave empty
let blogPostContent = defineModel('blogPostContent')
let blogPostTitle = defineModel('blogPostTitle')
console.log(props.id)
</script>

<style scoped>
.blog-post {
    background-color: aqua;
    padding: 10px;
    margin-bottom: 10px;
}

input {
    width: 100%;
}
</style>