<template>
  <header :class="{ sticky: isSticky }">
    <div class="container">
      <div class="logo">
        <h1>公司名称</h1>
      </div>
      <nav>
        <ul>
          <li :class="{ active: $route.path === '/about' }"><router-link to="/about">公司简介</router-link></li>
          <li :class="{ active: $route.path === '/product' }"><router-link to="/product">产品介绍</router-link></li>
          <li :class="{ active: $route.path === '/download' }"><router-link to="/download">下载APP</router-link></li>
          <li :class="{ active: $route.path === '/update' }"><router-link to="/update">更新日志</router-link></li>
          <li :class="{ active: $route.path === '/feedback' }"><router-link to="/feedback">用户反馈</router-link></li>
          <li :class="{ active: $route.path === '/contact' }"><router-link to="/contact">联系我们</router-link></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const isSticky = ref(false);

const handleScroll = () => {
  isSticky.value = window.scrollY > 0;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
header {
  background: var(--primary-blue);
  color: var(--primary-white);
  padding: 20px 0;
  transition: all 0.3s ease;
}

header.sticky {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.logo h1 {
  margin: 0;
  font-size: 1.5rem;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: space-around;
}

nav a {
  color: var(--primary-white);
  text-decoration: none;
  padding: 10px 15px;
  transition: all 0.3s ease;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 5px;
}

nav li.active a {
  background: rgba(255, 255, 255, 0.5);
  border-radius: 5px;
  font-weight: bold;
}
</style>
