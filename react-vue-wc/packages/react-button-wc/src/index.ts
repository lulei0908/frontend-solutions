import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { ReactButton } from './Button';
import 'antd/dist/reset.css';

/**
 * React Button Web Component
 *
 * 封装 React + Antd 按钮为原生 Web Component，
 * 使其可以在 Vue、Angular、原生 HTML 等任何框架中使用。
 *
 * 使用方式：
 *   <react-button btn-name="按钮名称" @custom-click="handleClick"></react-button>
 *
 * 属性：
 *   - btn-name: 按钮显示的文本
 *
 * 事件：
 *   - custom-click: 按钮点击时触发
 */
class ReactButtonElement extends HTMLElement {
  private root: Root | null = null;

  // 监听的属性列表
  static get observedAttributes() {
    return ['btn-name'];
  }

  connectedCallback() {
    this.root = createRoot(this);
    this.render();
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = null;
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    if (!this.root) return;

    const name = this.getAttribute('btn-name') || '按钮';

    this.root.render(
      <ReactButton
        name={name}
        onClick={() => {
          // 触发自定义事件，Vue 侧通过 @custom-click 监听
          this.dispatchEvent(new CustomEvent('custom-click'));
        }}
      />
    );
  }
}

// 注册自定义元素（全局只需注册一次）
if (!customElements.get('react-button')) {
  customElements.define('react-button', ReactButtonElement);
}
