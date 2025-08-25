import { createApp } from 'vue';
import router from './router/index.js'; // Import the router
import './style.css'
import App from './App.vue'

createApp(App)
  .use(router) // Use the router
  .mount('#app');
