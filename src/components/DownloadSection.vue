<template>
  <section id="download" class="download-section">
    <div class="container">
      <h2 class="section-title">下载APP</h2>
      
      <div class="download-content">
        <div class="download-info">
          <h3>立即体验智能设计制造</h3>
          <p>下载我们的移动应用，随时随地开启创意之旅</p>
          
          <div class="download-buttons">
            <a href="#" class="download-btn ios-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                <path d="M12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
              </svg>
              iOS下载
            </a>
            <a href="#" class="download-btn android-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.29-.57-.38-.86-.23-.3.15-.42.54-.26.85L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z"/>
              </svg>
              Android下载
            </a>
          </div>
          
          <div class="version-info">
            <p>当前版本: v2.1.0</p>
            <p>更新日期: 2024-06-15</p>
            <p>文件大小: iOS 85MB | Android 78MB</p>
          </div>
        </div>
        
        <div class="app-showcase">
          <div class="app-screens">
            <div class="screen screen-1">
              <div class="screen-content">
                <div class="app-bar"></div>
                <div class="content-grid">
                  <div class="grid-item"></div>
                  <div class="grid-item"></div>
                  <div class="grid-item"></div>
                  <div class="grid-item"></div>
                </div>
              </div>
            </div>
            <div class="screen screen-2">
              <div class="screen-content">
                <div class="app-bar"></div>
                <div class="design-preview">
                  <div class="design-element"></div>
                  <div class="design-element"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.download-section {
  background: var(--primary-white);
}

.download-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.download-info h3 {
  font-size: 2rem;
  color: var(--primary-blue);
  margin-bottom: 15px;
  font-weight: 300;
}

.download-info > p {
  color: var(--text-light);
  font-size: 1.1rem;
  margin-bottom: 30px;
}

.download-buttons {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.download-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.ios-btn {
  background: #000;
  color: white;
}

.ios-btn:hover {
  background: #333;
  transform: translateY(-2px);
}

.android-btn {
  background: var(--primary-blue);
  color: white;
}

.android-btn:hover {
  background: var(--primary-blue-dark);
  transform: translateY(-2px);
}

.version-info {
  background: var(--primary-gray);
  padding: 20px;
  border-radius: 10px;
}

.version-info p {
  margin: 5px 0;
  color: var(--text-light);
  font-size: 0.9rem;
}

.app-showcase {
  display: flex;
  justify-content: center;
}

.app-screens {
  display: flex;
  gap: 20px;
}

.screen {
  width: 180px;
  height: 320px;
  background: #222;
  border-radius: 30px;
  padding: 15px;
  box-shadow: var(--shadow-hover);
}

.screen-content {
  width: 100%;
  height: 100%;
  background: var(--primary-white);
  border-radius: 20px;
  padding: 15px;
}

.app-bar {
  height: 20px;
  background: var(--primary-blue);
  border-radius: 5px;
  margin-bottom: 20px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.grid-item {
  height: 60px;
  background: var(--primary-gray);
  border-radius: 8px;
}

.design-preview {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.design-element {
  height: 80px;
  background: var(--primary-gray);
  border-radius: 10px;
}

.screen-2 .design-element:first-child {
  background: linear-gradient(45deg, var(--primary-blue), var(--primary-blue-dark));
}

@media (max-width: 768px) {
  .download-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .download-buttons {
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .app-screens {
    justify-content: center;
  }
  
  .screen {
    width: 150px;
    height: 270px;
  }
}
</style>
