import { createRouter, createWebHistory } from 'vue-router';
import AboutUs from '../components/AboutUs.vue';
import ProductSection from '../components/ProductSection.vue';
import DownloadSection from '../components/DownloadSection.vue';
import UpdateLog from '../components/UpdateLog.vue';
import Feedback from '../components/Feedback.vue';
import ContactSection from '../components/ContactSection.vue';

const routes = [
  { path: '/about', component: AboutUs },
  { path: '/product', component: ProductSection },
  { path: '/download', component: DownloadSection },
  { path: '/update', component: UpdateLog },
  { path: '/feedback', component: Feedback },
  { path: '/contact', component: ContactSection },
  { path: '/', redirect: '/about' } // Default route
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
