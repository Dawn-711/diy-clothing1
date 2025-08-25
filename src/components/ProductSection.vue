<template>
  <section id="product" class="product-section">
    <div class="container">
      <h2 class="section-title">产品介绍</h2>
      
      <div class="product-header">
        <h3>智能设计制造平台</h3>
        <p>一站式解决方案，让创意轻松变为现实</p>
      </div>
      
      <div class="features">
        <div class="feature">
          <div class="feature-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <h4>自定义服装样式</h4>
          <p>通过直观的拖拽界面，轻松设计独特的服装样式，支持多种模板和个性化定制。</p>
        </div>
        
        <div class="feature">
          <div class="feature-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
              <line x1="9" y1="9" x2="9.01" y2="9"></line>
              <line x1="15" y1="9" x2="15.01" y2="9"></line>
            </svg>
          </div>
          <h4>选择材质与颜色</h4>
          <p>提供多种高质量面料选择，支持真实材质预览和颜色搭配建议。</p>
        </div>
        
        <div class="feature">
          <div class="feature-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="7.5 4.21 12 6.81 16.5 4.21"></polyline>
              <polyline points="7.5 19.79 7.5 14.6 3 12"></polyline>
              <polyline points="21 12 16.5 14.6 16.5 19.79"></polyline>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </div>
          <h4>一键下单直连制造</h4>
          <p>设计完成后，一键下单直接连接智能工厂，实时跟踪生产进度。</p>
        </div>
      </div>
      
      <div class="product-demo">
        <div class="demo-content">
          <h4>智能工作流程</h4>
          <ol>
            <li>在线设计您的产品</li>
            <li>选择材料和规格</li>
            <li>确认订单并支付</li>
            <li>智能工厂开始生产</li>
            <li>物流配送上门</li>
          </ol>
        </div>
        <div class="demo-visual">
          <div class="workflow-animation">
            <div class="step">设计</div>
            <div class="arrow">→</div>
            <div class="step">制造</div>
            <div class="arrow">→</div>
            <div class="step">交付</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.product-section {
  background: var(--primary-gray);
}

.product-header {
  text-align: center;
  margin-bottom: 60px;
}

.product-header h3 {
  font-size: 2rem;
  color: var(--primary-blue);
  margin-bottom: 15px;
  font-weight: 300;
}

.product-header p {
  color: var(--text-light);
  font-size: 1.2rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-bottom: 60px;
}

.feature {
  text-align: center;
  padding: 40px 20px;
  background: var(--primary-white);
  border-radius: 15px;
  box-shadow: var(--shadow);
  transition: transform 0.3s ease;
}

.feature:hover {
  transform: translateY(-5px);
}

.feature-icon {
  color: var(--primary-blue);
  margin-bottom: 20px;
}

.feature h4 {
  color: var(--primary-blue);
  font-size: 1.3rem;
  margin-bottom: 15px;
  font-weight: 400;
}

.feature p {
  color: var(--text-light);
  line-height: 1.6;
}

.product-demo {
  background: var(--primary-white);
  padding: 40px;
  border-radius: 15px;
  box-shadow: var(--shadow);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.demo-content h4 {
  color: var(--primary-blue);
  font-size: 1.5rem;
  margin-bottom: 20px;
  font-weight: 400;
}

.demo-content ol {
  list-style: none;
  counter-reset: step-counter;
}

.demo-content li {
  counter-increment: step-counter;
  margin-bottom: 15px;
  padding-left: 40px;
  position: relative;
  color: var(--text-light);
}

.demo-content li::before {
  content: counter(step-counter);
  position: absolute;
  left: 0;
  top: 0;
  width: 30px;
  height: 30px;
  background: var(--primary-blue);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.workflow-animation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.step {
  background: var(--primary-blue);
  color: white;
  padding: 15px 25px;
  border-radius: 25px;
  font-weight: bold;
}

.arrow {
  color: var(--primary-blue);
  font-size: 1.5rem;
  font-weight: bold;
}

@media (max-width: 768px) {
  .features {
    grid-template-columns: 1fr;
  }
  
  .product-demo {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .workflow-animation {
    flex-direction: column;
    gap: 10px;
  }
  
  .arrow {
    transform: rotate(90deg);
  }
}
</style>
