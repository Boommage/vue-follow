// const { default: About } = require("@/views/About.vue");
// const { default: BlogPosts } = require("@/views/BlogPosts.vue");
// const { default: Home } = require("@/views/Home.vue");
import { createRouter, createWebHistory } from "vue-router"

import Home from "@/views/Home.vue";
import BlogPosts from "@/views/BlogPosts.vue";
import About from "@/views/About.vue";
import Post from "@/views/Post.vue";
import BlogPostsGreeting from "@/views/BlogPostsGreeting.vue";
import NotFound from "@/views/NotFound.vue";

//create a router instance 

//createWebHistory is a vue router func - sets up routing using the browsers history API(pushState, popState, replaceState)
    //allows Vue app to use urls(/about or /blogPosts) without reloading the page - improving navigation

//3 routes need to be made each being a js object - the path routes to the component
    //{path: '/', component: Home} - {path: '/blogPosts', component: BlogPosts} - {path: '/about', component: About}
const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name:'home', component: Home},
        {
            path: '/blogPosts',
            name: 'blogPosts',
            component: BlogPosts,
            redirect: { name: 'blogPostsGreeting' },
            children: [
                {path: '',  name: 'blogPostsGreeting', component: BlogPostsGreeting},
                {path: '/blogPosts/:id(\\d+)', name:'post', component: Post},
            ]
        },
        {path: '/about', name:'about',component: About},
        {
            path: '/:pathMatch(.*)*', //Match any path that hasn't been matched
            name: 'notFound',
            component: NotFound
        },
    ]
})

//export the defined router instance
export default router