<template>
  <section id="about" class="about-section">
    <div class="container">
      <h2 class="section-title">关于我们</h2>
      
      <div class="about-content">
        <div class="vision">
          <h3>公司愿景</h3>
          <p>成为全球领先的智能制造服务平台，让每个人都能轻松实现创意产品的设计与制造。</p>
        </div>
        
        <div class="background">
          <h3>创业背景</h3>
          <p>我们是一群充满激情的大学生创业者，来自不同专业背景但都对智能制造充满热情。在大学的创新项目中，我们发现传统制造流程的复杂性阻碍了许多创意的实现，于是决定创建这个平台。</p>
        </div>
        
        <div class="timeline">
          <h3>发展历程</h3>
          <div class="timeline-items">
            <div class="timeline-item">
              <div class="timeline-date">2023.09</div>
              <div class="timeline-content">
                <h4>项目启动</h4>
                <p>团队组建，项目构思和初步规划</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2023.12</div>
              <div class="timeline-content">
                <h4>原型开发</h4>
                <p>完成MVP版本开发，获得种子投资</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2024.03</div>
              <div class="timeline-content">
                <h4>正式上线</h4>
                <p>平台正式上线，首批用户注册</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2024.06</div>
              <div class="timeline-content">
                <h4>用户增长</h4>
                <p>用户数量突破1000，获得A轮融资</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  background: var(--primary-white);
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-top: 50px;
}

.vision, .background {
  grid-column: 1 / -1;
}

.timeline {
  grid-column: 1 / -1;
}

.about-content h3 {
  color: var(--primary-blue);
  font-size: 1.8rem;
  margin-bottom: 20px;
  font-weight: 300;
}

.about-content p {
  color: var(--text-light);
  line-height: 1.8;
  font-size: 1.1rem;
}

.timeline-items {
  position: relative;
  margin-top: 30px;
}

.timeline-items::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 100%;
  background: var(--primary-blue);
}

.timeline-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  position: relative;
}

.timeline-item:nth-child(odd) {
  flex-direction: row;
}

.timeline-item:nth-child(even) {
  flex-direction: row-reverse;
}

.timeline-date {
  background: var(--primary-blue);
  color: white;
  padding: 10px 20px;
  border-radius: 20px;
  font-weight: bold;
  position: relative;
  z-index: 2;
}

.timeline-content {
  background: var(--primary-gray);
  padding: 20px;
  border-radius: 10px;
  width: 45%;
  position: relative;
  z-index: 2;
}

.timeline-content h4 {
  color: var(--primary-blue);
  margin-bottom: 10px;
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .timeline-items::before {
    left: 20px;
  }
  
  .timeline-item {
    flex-direction: row !important;
    justify-content: flex-start;
  }
  
  .timeline-date {
    margin-right: 20px;
    min-width: 80px;
    text-align: center;
  }
  
  .timeline-content {
    width: calc(100% - 100px);
  }
}
</style>
