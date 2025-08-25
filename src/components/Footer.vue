<template>
  <footer>
    <div class="container">
      <div class="footer-content">
        <div class="company-info">
          <h3>公司名称</h3>
          <p>注册信息: 京ICP备XXXXXXXX号</p>
          <p>© 2024 公司名称. 保留所有权利.</p>
        </div>
        
        <div class="footer-links">
          <h4>链接</h4>
          <ul>
            <li><a href="#">隐私政策</a></li>
            <li><a href="#">使用条款</a></li>
            <li><a href="#">技术支持</a></li>
          </ul>
        </div>
        
        <div class="social-links">
          <h4>社交媒体</h4>
          <ul>
            <li><a href="https://www.bilibili.com" target="_blank">B站</a></li>
            <li><a href="https://www.zhihu.com" target="_blank">知乎</a></li>
            <li><a href="https://www.xiaohongshu.com" target="_blank">小红书</a></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--primary-blue);
  color: var(--primary-white);
  padding: 40px 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 40px;
}

.company-info, .footer-links, .social-links {
  flex: 1;
}

.company-info h3, .footer-links h4, .social-links h4 {
  margin-bottom: 15px;
}

.footer-links ul, .social-links ul {
  list-style: none;
  padding: 0;
}

.footer-links li, .social-links li {
  margin-bottom: 8px;
}

.footer-links a, .social-links a {
  color: var(--primary-white);
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.3s;
}

.footer-links a:hover, .social-links a:hover {
  opacity: 1;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>
