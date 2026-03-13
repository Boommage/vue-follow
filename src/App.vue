<template>
  <!-- It is the convention to use kebab case for passing props from parent to child -->
   <!-- I will choose to ignore this convention because I hate kebab case :) -->

   <div style="background-color: orange; padding: 5px;">
    <p>This is the App component.</p>
    <h2>{{ blogPostId }} - {{ blogPostTitle }}</h2>
    <h4>{{ blogPostContent }}</h4>

    <!-- If we just want to pass every prop to a component use v-bind directly -->
      <!-- Note this is only possible with the names being the exact same -->
    <BlogPost v-for="post in posts" :key="post.id" v-bind="post"></BlogPost>

    <button @click="blogPostTitle = 'A diff title'">Change blog post title</button>
    <BlogPost
      :id="blogPostId"
      :blog-post-content="blogPostContent"
      :blog-post-title="blogPostTitle"
    ></BlogPost>
    <BlogPost
      :id="blogPostId"
      :blog-post-content="blogPostContent"
      :blog-post-title="blogPostTitle"
    ></BlogPost>
  </div>
</template>

<script setup>
//All props form a one-way-down binding between the parent property and the child property
  //If the the value of props change in the parent, it affects the child.
    //This is not the case the other way around - child components can not mutate the parents state
import { ref } from 'vue';
import BlogPost from './BlogPost.vue';

let blogPostId = ref(2)

let blogPostTitle = ref("HP and the Cursed Broadway production suspended until April")

let blogPostContent = ref("Adding to the earlier post, the Broadway production of Harry Potter and the Cursded Child has been...")

//The value names in these obj must match the prop names
let posts = ref([
  {
    id: 1,
    blogPostTitle: 'What is a muggle in HP world?',
    blogPostContent: 'A muggle is a person who lacks any sort of magical ability...'
  },
  {
    id: 2,
    blogPostTitle:
      'HP and the Cursed Child Broadway production suspended until April',
    blogPostContent: 'Adding to the earlier post, the Broadway production of Harry Potter and the Cursed Child has been...'
  },
  {
    id: 3,
    blogPostTitle: 'Potter DIY: Make Your Own “Harry Potter Puppet Pal”',
    blogPostContent: 'We all remember those iconic YouTube videos of Harry and the gang and probably couldn’t get “The Mysterious...'
  },
  {
    id: 4,
    blogPostTitle: 'Fan Project Brings Life to “Harry Potter” in Translation',
    blogPostContent: 'It’s no secret that the Harry Potter series is a global phenomenon, having been translated into over 80 languages to date....'
  }
])
</script>

<style scoped>

</style>