import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

//creates a new vue app instance and mount it on the div element with id = app in the index.html file
createApp(App).use(ElementPlus).mount('#app')
