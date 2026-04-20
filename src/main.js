import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import "./assets/main.scss"
import "animate.css"

//creates a new vue app instance and mount it on the div element with id = app in the index.html file
//before we call mount, call "use(router)" - 
createApp(App).use(router).mount('#app')
