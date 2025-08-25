<template>
  <section id="feedback" class="feedback-section">
    <div class="container">
      <h2 class="section-title">用户反馈</h2>
      
      <div class="feedback-content">
        <form @submit.prevent="submitFeedback">
          <div class="form-group">
            <label for="name">姓名</label>
            <input type="text" id="name" v-model="name" required />
          </div>
          
          <div class="form-group">
            <label for="email">邮箱</label>
            <input type="email" id="email" v-model="email" required />
          </div>
          
          <div class="form-group">
            <label for="message">反馈内容</label>
            <textarea id="message" v-model="message" required></textarea>
          </div>
          
          <button type="submit" class="btn">提交反馈</button>
        </form>
        
        <div class="faq">
          <h3>常见问题</h3>
          <ul>
            <li>
              <strong>如何使用该平台？</strong>
              <p>您可以通过注册账户，登录后开始设计您的产品，选择材料并下单。</p>
            </li>
            <li>
              <strong>订单如何跟踪？</strong>
              <p>在您的账户中，您可以查看订单状态和生产进度。</p>
            </li>
            <li>
              <strong>如何联系客服？</strong>
              <p>您可以通过联系我们页面获取我们的联系方式。</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const message = ref('');

const submitFeedback = () => {
  // 这里可以添加提交反馈的逻辑
  console.log('反馈提交:', { name: name.value, email: email.value, message: message.value });
  // 清空表单
  name.value = '';
  email.value = '';
  message.value = '';
};
</script>

<style scoped>
.feedback-section {
  background: var(--primary-white);
}

.feedback-content {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 5px;
  color: var(--primary-blue);
}

input, textarea {
  padding: 10px;
  border: 1px solid var(--primary-gray);
  border-radius: 5px;
  font-size: 1rem;
}

textarea {
  resize: vertical;
  min-height: 100px;
}

button {
  align-self: flex-start;
}

.faq {
  background: var(--primary-gray);
  padding: 20px;
  border-radius: 10px;
}

.faq h3 {
  color: var(--primary-blue);
  margin-bottom: 15px;
}

.faq ul {
  list-style: none;
  padding: 0;
}

.faq li {
  margin-bottom: 15px;
}

.faq strong {
  color: var(--primary-blue);
}
</style>
