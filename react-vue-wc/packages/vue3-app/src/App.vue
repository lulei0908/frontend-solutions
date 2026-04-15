<template>
  <div class="app">
    <h1>Vue3 + Element-Plus 项目</h1>
    <p class="subtitle">React 组件通过 Web Component 嵌入</p>

    <el-divider />

    <!-- Element-Plus 原生按钮（对比） -->
    <el-button type="success" size="large" @click="handleVueClick">
      我是 Element-Plus 按钮
    </el-button>

    <el-divider>React 组件（通过 Web Component 嵌入）</el-divider>

    <!-- React 按钮组件 -->
    <ReactButtonWrapper
      name="我是 React 按钮"
      @click="handleReactClick"
    />

    <el-divider />

    <!-- 多个 React 按钮示例 -->
    <div class="button-group">
      <ReactButtonWrapper name="保存" @click="handleSave" />
      <ReactButtonWrapper name="取消" @click="handleCancel" />
      <ReactButtonWrapper name="提交" @click="handleSubmit" />
    </div>

    <!-- 操作日志 -->
    <div class="log-section">
      <h3>操作日志</h3>
      <el-timeline>
        <el-timeline-item
          v-for="(log, index) in logs"
          :key="index"
          :timestamp="log.time"
          placement="top"
        >
          {{ log.message }}
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElMessage } from 'element-plus';
import ReactButtonWrapper from './components/ReactButtonWrapper.vue';

interface Log {
  time: string;
  message: string;
}

const logs = ref<Log[]>([]);

const addLog = (message: string) => {
  const now = new Date();
  const time = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  logs.value.unshift({ time, message });
  if (logs.value.length > 10) {
    logs.value.pop();
  }
};

const handleVueClick = () => {
  ElMessage.success('Element-Plus 按钮被点击');
  addLog('Element-Plus 按钮被点击');
};

const handleReactClick = () => {
  ElMessage.info('React 按钮被点击 ✅');
  addLog('React 按钮被点击');
};

const handleSave = () => {
  ElMessage.info('保存操作');
  addLog('点击了保存按钮');
};

const handleCancel = () => {
  ElMessage.warning('取消操作');
  addLog('点击了取消按钮');
};

const handleSubmit = () => {
  ElMessage.success('提交成功');
  addLog('点击了提交按钮');
};
</script>

<style scoped>
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px;
  text-align: center;
}

h1 {
  color: #409eff;
  margin-bottom: 8px;
}

.subtitle {
  color: #909399;
  margin-top: 0;
}

.button-group {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.log-section {
  margin-top: 40px;
  text-align: left;
}

.log-section h3 {
  color: #606266;
  margin-bottom: 16px;
}
</style>
