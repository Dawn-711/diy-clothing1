<template>
  <section id="contact" class="contact-section">
    <div class="container">
      <h2 class="section-title">联系我们</h2>
      
      <div class="contact-content">
        <div class="contact-info">
          <h3>联系方式</h3>
          <p>邮箱: <a href="mailto:info@company.com">info@company.com</a></p>
          <p>电话: <a href="tel:+1234567890">+123 456 7890</a></p>
          <p>地址: 北京市朝阳区某某路123号</p>
        </div>
        
        <div class="social-media">
          <h3>关注我们</h3>
          <ul>
            <li><a href="https://www.bilibili.com" target="_blank">B站</a></li>
            <li><a href="https://www.zhihu.com" target="_blank">知乎</a></li>
            <li><a href="https://www.xiaohongshu.com" target="_blank">小红书</a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: var(--primary-white);
}

.contact-content {
  display: flex;
  justify-content: space-between;
  gap: 60px;
}

.contact-info, .social-media {
  flex: 1;
}

.contact-info h3, .social-media h3 {
  color: var(--primary-blue);
  margin-bottom: 15px;
}

.contact-info p, .social-media ul {
  color: var(--text-light);
}

.social-media ul {
  list-style: none;
  padding: 0;
}

.social-media li {
  margin-bottom: 10px;
}

.social-media a {
  color: var(--primary-blue);
  text-decoration: none;
}

.social-media a:hover {
  text-decoration: underline;
}
</style>
