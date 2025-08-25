<template>
  <section id="update" class="update-section">
    <div class="container">
      <h2 class="section-title">更新日志</h2>
      
      <div class="update-content">
        <div class="version-cards">
          <div class="version-card current">
            <div class="version-header">
              <h3>v2.1.0</h3>
              <span class="version-date">2024-06-15</span>
              <span class="version-badge">最新版本</span>
            </div>
            <div class="version-changes">
              <h4>新增功能</h4>
              <ul>
                <li>新增AI设计助手功能，智能推荐设计元素</li>
                <li>支持3D产品预览，更直观的设计体验</li>
                <li>添加社交分享功能，轻松分享设计作品</li>
              </ul>
              <h4>优化改进</h4>
              <ul>
                <li>优化界面响应速度，提升用户体验</li>
                <li>修复已知的兼容性问题</li>
                <li>改进订单跟踪系统，实时更新生产进度</li>
              </ul>
            </div>
          </div>
          
          <div class="version-card">
            <div class="version-header">
              <h3>v2.0.0</h3>
              <span class="version-date">2024-03-20</span>
            </div>
            <div class="version-changes">
              <h4>重大更新</h4>
              <ul>
                <li>全新界面设计，更简洁直观的操作流程</li>
                <li>增加材质库，支持更多面料选择</li>
                <li>集成支付系统，支持多种支付方式</li>
              </ul>
            </div>
          </div>
          
          <div class="version-card">
            <div class="version-header">
              <h3>v1.2.0</h3>
              <span class="version-date">2024-01-10</span>
            </div>
            <div class="version-changes">
              <h4>功能增强</h4>
              <ul>
                <li>增加模板市场，提供更多设计灵感</li>
                <li>优化渲染引擎，提升设计预览效果</li>
                <li>添加用户反馈系统</li>
              </ul>
            </div>
          </div>
          
          <div class="version-card">
            <div class="version-header">
              <h3>v1.0.0</h3>
              <span class="version-date">2023-11-01</span>
            </div>
            <div class="version-changes">
              <h4>初始版本</h4>
              <ul>
                <li>基础设计工具上线</li>
                <li>支持基本服装样式设计</li>
                <li>简单的订单管理系统</li>
                <li>基础用户账户功能</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="update-notes">
          <h3>更新说明</h3>
          <p>我们持续改进产品，为您提供更好的体验。如果您在使用过程中遇到任何问题或有建议，请通过反馈系统联系我们。</p>
          <div class="update-tips">
            <h4>更新提示</h4>
            <ul>
              <li>建议保持应用为最新版本以获得最佳体验</li>
              <li>重大版本更新可能需要进行数据迁移</li>
              <li>更新前请确保网络连接稳定</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.update-section {
  background: var(--primary-gray);
}

.update-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 60px;
}

.version-cards {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.version-card {
  background: var(--primary-white);
  padding: 30px;
  border-radius: 15px;
  box-shadow: var(--shadow);
  border-left: 4px solid var(--primary-blue);
  transition: transform 0.3s ease;
}

.version-card:hover {
  transform: translateY(-2px);
}

.version-card.current {
  border-left-color: var(--accent-color);
  position: relative;
  overflow: hidden;
}

.version-card.current::before {
  content: '最新';
  position: absolute;
  top: 10px;
  right: -20px;
  background: var(--accent-color);
  color: white;
  padding: 5px 25px;
  transform: rotate(45deg);
  font-size: 0.8rem;
  font-weight: bold;
}

.version-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.version-header h3 {
  color: var(--primary-blue);
  font-size: 1.5rem;
  margin: 0;
  font-weight: 400;
}

.version-date {
  color: var(--text-light);
  font-size: 0.9rem;
}

.version-badge {
  background: var(--accent-color);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.version-changes h4 {
  color: var(--primary-blue);
  font-size: 1.1rem;
  margin: 15px 0 10px 0;
  font-weight: 500;
}

.version-changes ul {
  list-style: none;
  padding: 0;
}

.version-changes li {
  color: var(--text-light);
  margin-bottom: 8px;
  padding-left: 20px;
  position: relative;
}

.version-changes li::before {
  content: '•';
  color: var(--primary-blue);
  font-weight: bold;
  position: absolute;
  left: 0;
}

.update-notes {
  background: var(--primary-white);
  padding: 30px;
  border-radius: 15px;
  box-shadow: var(--shadow);
  height: fit-content;
}

.update-notes h3 {
  color: var(--primary-blue);
  font-size: 1.5rem;
  margin-bottom: 20px;
  font-weight: 400;
}

.update-notes p {
  color: var(--text-light);
  line-height: 1.6;
  margin-bottom: 25px;
}

.update-tips h4 {
  color: var(--primary-blue);
  font-size: 1.1rem;
  margin-bottom: 15px;
  font-weight: 500;
}

.update-tips ul {
  list-style: none;
  padding: 0;
}

.update-tips li {
  color: var(--text-light);
  margin-bottom: 8px;
  padding-left: 20px;
  position: relative;
}

.update-tips li::before {
  content: '→';
  color: var(--primary-blue);
  position: absolute;
  left: 0;
}

@media (max-width: 768px) {
  .update-content {
    grid-template-columns: 1fr;
  }
  
  .version-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
