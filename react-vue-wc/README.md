# React + Vue3 跨框架组件共享

使用 **Web Components** 技术，在 Vue3 + Element-Plus 项目中嵌入 React + Antd 按钮组件。

## 📁 目录结构

```
react-vue-wc/
├── package.json              # 根目录，npm workspaces 配置
├── README.md                 # 本文档
└── packages/
    ├── react-button-wc/      # React 组件包（Web Component 封装）
    │   ├── src/
    │   │   ├── Button.tsx     # React 按钮组件（Antd）
    │   │   ├── index.ts      # Web Component 封装 + 注册
    │   │   └── index.html    # 独立开发预览页面
    │   ├── vite.config.ts    # 构建为 UMD 单文件
    │   └── package.json
    │
    └── vue3-app/             # Vue3 主应用
        ├── src/
        │   ├── main.ts       # Vue 入口
        │   ├── App.vue       # 主页面
        │   └── components/
        │       └── ReactButtonWrapper.vue  # React 按钮 Vue 包装组件
        ├── public/
        │   └── react-button.js  # React 组件构建产物
        ├── index.html
        ├── vite.config.ts
        └── package.json
```

## 🏗️ 方案选型

| 方案 | 复杂度 | 性能 | 依赖 | 推荐度 |
|------|--------|------|------|--------|
| Web Components 封装 | ⭐⭐ | ⭐⭐⭐⭐ | 无 | ✅ **最佳** |
| veaury (@veaury/vue) | ⭐⭐ | ⭐⭐⭐⭐ | 第三方 | ⚠️ |
| Module Federation | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 微前端架构 | ⚠️ |
| iframe 隔离 | ⭐ | ⭐⭐ | 无 | ❌ |

**选择 Web Components 的原因：**
- ✅ 原生标准，浏览器原生支持
- ✅ 无第三方依赖
- ✅ 框架无关，可在任何框架中使用
- ✅ 样式天然隔离（Shadow DOM）
- ✅ 单文件部署

## 🔧 核心原理

```
属性传递（单向）                        事件触发（单向）
┌──────────────┐                      ┌──────────────┐
│   Vue3       │                      │   Vue3       │
│              │  btn-name="xxx"      │              │
│              │ ───────────────────▶ │              │
│              │                      │              │
│              │  @custom-click       │              │
│              │ ◀─────────────────── │              │
└──────────────┘                      └──────────────┘

              ┌──────────────────────────────────────┐
              │          Web Component 桥接           │
              │                                      │
              │  getAttribute('btn-name')  ──────▶    │
              │                                      │
              │  dispatchEvent('custom-click') ◀───── │
              └──────────────────────────────────────┘
```

**属性映射规则：**
| Vue 属性 | HTML 属性 | 说明 |
|---------|-----------|------|
| `:name="xxx"` | `btn-name="xxx"` | 按钮文本 |
| `@click` | `@custom-click` | 点击事件 |

## 🚀 快速开始

### 1. 安装依赖

```bash
cd react-vue-wc
npm install
npm run install:all
```

### 2. 构建 React 组件

```bash
npm run build:react
```

构建产物输出到 `packages/react-button-wc/dist/react-button.js`

### 3. 复制到 Vue 项目

```bash
cp packages/react-button-wc/dist/react-button.js packages/vue3-app/public/
```

### 4. 启动 Vue3 项目

```bash
npm run dev:vue
```

访问 `http://localhost:5173`

### 5. 独立开发 React 组件

```bash
npm run dev:react
```

访问 `http://localhost:5173`（React 开发预览页面）

## 📖 使用方式

### Vue 模板中使用

```vue
<template>
  <!-- 直接使用 Vue 包装组件 -->
  <ReactButtonWrapper
    name="提交"
    @click="handleSubmit"
  />
</template>

<script setup>
import ReactButtonWrapper from '@/components/ReactButtonWrapper.vue';

const handleSubmit = () => {
  console.log('按钮被点击');
};
</script>
```

### 原生 HTML 中使用

```html
<!-- 直接在任意 HTML 页面中使用 -->
<react-button btn-name="点击我" id="my-btn"></react-button>

<script>
  document.getElementById('my-btn').addEventListener('custom-click', () => {
    alert('按钮被点击');
  });
</script>
```

## 🔑 关键配置

### Vue vite.config.ts

```ts
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // ⭐ 告诉 Vue 不要将 react-button 当作 Vue 组件处理
          isCustomElement: (tag) => tag === 'react-button',
        },
      },
    }),
  ],
});
```

### React Web Component 注册

```ts
class ReactButtonElement extends HTMLElement {
  static get observedAttributes() {
    return ['btn-name'];  // 声明要监听的 HTML 属性
  }

  // ... 生命周期方法
}

// 注册到浏览器
customElements.define('react-button', ReactButtonElement);
```

## 📝 开发注意事项

1. **属性命名**：HTML 属性使用连字符命名（`btn-name`），JS 中用 camelCase
2. **事件命名**：自定义事件使用 kebab-case（`custom-click`）
3. **生命周期清理**：在 `disconnectedCallback` 中清理 React Root，防止内存泄漏
4. **样式隔离**：可通过 Shadow DOM 实现样式隔离，默认使用 Light DOM

## 🎨 扩展组件

如需扩展更多 React 组件，参考 `packages/react-button-wc/src/index.ts` 的模式：

```ts
// 1. 创建新的 React 组件
// packages/react-button-wc/src/AnotherComponent.tsx

// 2. 在 index.ts 中添加新的 Web Component
class AnotherElement extends HTMLElement {
  static get observedAttributes() {
    return ['prop-a', 'prop-b'];
  }
  // ...
}

// 3. 注册
customElements.define('another-component', AnotherElement);
```

## 📄 License

MIT
