<template>
  <div class="ai-chat-wrapper">
    <!-- Floating button -->
    <div class="chat-btn" @click="toggleChat" v-show="!isOpen">
      <el-icon :size="24"><ChatDotRound /></el-icon>
      <span>AI对话</span>
    </div>

    <!-- Chat Window -->
    <div class="chat-window" v-show="isOpen">
      <div class="chat-header">
        <span>AI智能助手</span>
        <el-icon class="close-btn" @click="toggleChat"><Close /></el-icon>
      </div>
      
      <div class="chat-body" ref="chatBody">
        <div class="message-list">
          <div v-for="(msg, index) in messages" :key="index" :class="['message-item', msg.type]">
            <div class="avatar">
              <el-icon v-if="msg.type === 'ai'" :size="24"><Service /></el-icon>
              <el-icon v-else :size="24"><User /></el-icon>
            </div>
            <div class="content" :class="{'typing-container': msg.type === 'ai' && msg.content === '' && isTyping}">
              <template v-if="msg.type === 'ai' && msg.content === '' && isTyping">
                <span class="typing">正在思考<span class="dot">...</span></span>
              </template>
              <template v-else>
                {{ msg.content }}
              </template>
            </div>
          </div>
        </div>
      </div>

      <div class="chat-footer">
        <el-input 
          v-model="inputMsg" 
          placeholder="请输入您的问题..." 
          @keyup.enter="handleSend"
          :disabled="isTyping"
        >
          <template #append>
            <el-button @click="handleSend" :disabled="isTyping || !inputMsg.trim()">提问</el-button>
          </template>
        </el-input>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { getToken } from '@/utils/auth'

const isOpen = ref(false)
const inputMsg = ref('')
const isTyping = ref(false)
const messages = ref([
  { type: 'ai', content: '您好！我是双碳采购网AI助手，很高兴为您服务。请问有什么可以帮您？' }
])
const chatBody = ref(null)

const toggleChat = () => {
  isOpen.value = !isOpen.value
  scrollToBottom()
}

const scrollToBottom = () => {
  nextTick(() => {
    if (chatBody.value) {
      chatBody.value.scrollTop = chatBody.value.scrollHeight
    }
  })
}

const handleSend = async () => {
  if (!inputMsg.value.trim() || isTyping.value) return
  
  const question = inputMsg.value.trim()
  messages.value.push({ type: 'user', content: question })
  inputMsg.value = ''
  isTyping.value = true
  scrollToBottom()

  // 发起SSE请求获取AI回复
  const aiIndex = messages.value.length
  messages.value.push({ type: 'ai', content: '' })
  
  try {
    const response = await fetch(`${import.meta.env.VITE_APP_BASE_API}/bid/aiChat/stream?question=${encodeURIComponent(question)}`, {
      method: 'GET',
      headers: {
        'Authorization': 'Bearer ' + getToken()
      }
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        isTyping.value = false;
        break;
      }
      
      const chunk = decoder.decode(value, { stream: true });
      // SSE sends data as "data: {content}\n\n". We need to parse it.
      const lines = chunk.split('\n');
      for (const line of lines) {
        if (line.startsWith('data:')) {
          const content = line.substring(5); // Remove "data:"
          messages.value[aiIndex].content += content;
          scrollToBottom();
        }
      }
    }
  } catch (error) {
    isTyping.value = false;
    messages.value[aiIndex].content = "连接异常，请重试。" + error.message;
    scrollToBottom();
  }
}
</script>

<style scoped lang="scss">
.ai-chat-wrapper {
  position: fixed;
  right: 30px;
  bottom: 80px;
  z-index: 9999;
}

.chat-btn {
  width: 60px;
  height: 60px;
  background: #13B69F;
  border-radius: 50%;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(19, 182, 159, 0.4);
  transition: transform 0.3s;
  span {
    font-size: 12px;
    margin-top: 2px;
  }
  &:hover {
    transform: scale(1.1);
  }
}

.chat-window {
  width: 400px;
  height: 500px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 5px 25px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .chat-header {
    height: 50px;
    background: #13B69F;
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    font-weight: bold;
    font-size: 16px;
    
    .close-btn {
      cursor: pointer;
      font-size: 20px;
    }
  }

  .chat-body {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background: #f5f7f9;
    
    .message-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    
    .message-item {
      display: flex;
      max-width: 80%;
      
      .avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #e1e6eb;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #666;
        flex-shrink: 0;
      }
      
      .content {
        padding: 10px 15px;
        border-radius: 8px;
        font-size: 14px;
        line-height: 1.5;
        word-break: break-all;
      }
      
      &.ai {
        align-self: flex-start;
        .avatar { margin-right: 10px; background: #e6f7f5; color: #13B69F; }
        .content { background: #fff; border: 1px solid #ebeef5; }
      }
      
      &.user {
        align-self: flex-end;
        flex-direction: row-reverse;
        .avatar { margin-left: 10px; background: #13B69F; color: #fff; }
        .content { background: #e6f7f5; color: #333; }
      }
    }
  }

  .chat-footer {
    padding: 15px;
    background: #fff;
    border-top: 1px solid #ebeef5;
  }
}

@keyframes flash {
  0% { opacity: 0.2; }
  20% { opacity: 1; }
  100% { opacity: 0.2; }
}

.typing .dot {
  animation: flash 1.4s infinite both;
}
</style>
