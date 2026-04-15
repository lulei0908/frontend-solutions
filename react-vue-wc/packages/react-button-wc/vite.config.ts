import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'ReactButtonWC',
      formats: ['umd'],
      fileName: () => 'react-button.js',
    },
    rollupOptions: {
      // 不外部化 react/antd，全部打包进 UMD 单文件
      // 这样 Vue 项目只需引入一个 JS 文件即可使用
    },
    outDir: 'dist',
  },
});
