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
import Ads from "@/views/Ads.vue";
import Login from "@/views/Login.vue";
import MainLayout from "@/views/MainLayout.vue";
import { isAuthenticated } from "@/apis/auth";

//create a router instance 

//createWebHistory is a vue router func - sets up routing using the browsers history API(pushState, popState, replaceState)
    //allows Vue app to use urls(/about or /blogPosts) without reloading the page - improving navigation

//3 routes need to be made each being a js object - the path routes to the component
    //{path: '/', component: Home} - {path: '/blogPosts', component: BlogPosts} - {path: '/about', component: About}
const router = createRouter({
  // Provide the history implementation to use. We are using the HTML5 history API
  history: createWebHistory(),

  //you can optionally provide scroll behavior functionality - savedPosition is where I was in the prev
  scrollBehavior(to, from, savedPosition) {

    const scrollBehaviorOptions = {
      top: 0,
      behavior: 'smooth',
    }

    //if the route has a meta field with a scrollToElement property, scroll to that element
    if(to.meta.scrollToElement) {
      scrollBehaviorOptions.el = to.meta.scrollToElement
    }

    //if route has scroll behavior options return it, otherwise return scrollBehaviorOptions
    return savedPosition ?? scrollBehaviorOptions
  },

  // Define some routes, each route record should map to a component
  routes: [
    {
      path: '/',
      name: 'mainLayout',
      component: MainLayout,
      redirect: { name: 'home '},
      children: [
        { 
          path: '/home', 
          name: 'home', 
          component: Home, 
          meta: {requiresAuth: false},
        },
        {
          path: '/blogPosts',
          name: 'blogPosts',
          component: BlogPosts,
          meta: {
            enterAnimation: 'animate__animated animate__bounceIn',
            leaveAnimation: 'animate__animated animate__bounceOut'
          },
          redirect: { name: 'blogPostsGreeting' },
          children: [
            { 
              path: '',
              name: 'blogPostsGreeting', 
              component: BlogPostsGreeting,
              meta: {requiresAuth: false},
            },
            { 
              path: '/blogPosts/:id(\\d+)', 
              name: 'post', 
              components: {
                default: Post,
                sidebar: Ads
              },
              meta: {requiresAuth: true, scrollToElement: '.blog-posts-layout'},
            },
          ],
        },
        { 
          path: '/about', 
          name: 'about', 
          component: About,
          meta: {requiresAuth: false},
        },
      ]
    },
    {
      path: 
      '/login', 
      name: 
      'login', component: Login,
      meta: {requiresAuth: false},
    },
    {
      path: '/:pathMatch(.*)*', // Match any path that hasn't been matched by a previous route
      name: 'notFound',
      component: NotFound,
    },
  ],
})

router.beforeEach((to, from) => {
  console.log(from.name, '->', to.name);
  
  if(to.meta.requiresAuth && !isAuthenticated.value) {
    //redirect to login page with prev requested route as a query param
    return { name: 'login', query: { redirect: to.fullPath } } //to.fullPath adds the blogPosts/1, /2, /3 etc to the path
  }
  //return true //allow the nav
  //return false //cancel the nav
})

router.afterEach((to, from) => {
  console.log(`Successfully navigated to: ${to.fullPath}`);
})


//export the defined router instance
export default router