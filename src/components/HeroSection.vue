<template>
  <section id="hero" class="hero-section">
    <div class="container">
      <div class="hero-content">
        <h1 class="hero-title">你设计，我们制造</h1>
        <p class="hero-subtitle">开启DIY智能制造流程</p>
        <p class="hero-description">
          我们是一家专注于智能制造的大学生创业公司，致力于将创意转化为现实产品。
          通过我们的平台，您可以轻松设计个性化产品，我们负责高质量的制造交付。
        </p>
        <a href="#download" class="btn">立即下载</a>
      </div>
      <div class="hero-visual">
        <div class="app-mockup">
          <div class="phone-frame">
            <div class="screen">
              <div class="app-content">
                <div class="app-header">设计界面</div>
                <div class="design-tools">
                  <div class="tool"></div>
                  <div class="tool"></div>
                  <div class="tool"></div>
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
.hero-section {
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--primary-white);
  padding: 100px 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.hero-content {
  text-align: center;
  margin-bottom: 50px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 300;
  margin-bottom: 20px;
  animation: fadeInUp 0.8s ease-out;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 30px;
  opacity: 0.9;
  animation: fadeInUp 1s ease-out;
}

.hero-description {
  font-size: 1.1rem;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  opacity: 0.8;
  animation: fadeInUp 1.2s ease-out;
}

.hero-visual {
  display: flex;
  justify-content: center;
  animation: fadeInUp 1.4s ease-out;
}

.phone-frame {
  width: 300px;
  height: 600px;
  background: #222;
  border-radius: 40px;
  padding: 20px;
  box-shadow: var(--shadow-hover);
}

.screen {
  width: 100%;
  height: 100%;
  background: var(--primary-white);
  border-radius: 30px;
  overflow: hidden;
}

.app-content {
  padding: 20px;
  color: var(--text-dark);
}

.app-header {
  text-align: center;
  padding: 15px 0;
  border-bottom: 1px solid var(--primary-gray);
  margin-bottom: 20px;
}

.design-tools {
  display: flex;
  justify-content: space-around;
}

.tool {
  width: 50px;
  height: 50px;
  background: var(--primary-gray);
  border-radius: 10px;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .phone-frame {
    width: 250px;
    height: 500px;
  }
}
</style>
