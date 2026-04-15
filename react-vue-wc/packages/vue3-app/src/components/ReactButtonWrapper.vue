<template>
  <react-button
    :btn-name="name"
    @custom-click="handleClick"
  />
</template>

<script setup lang="ts">
/**
 * ReactButtonWrapper
 *
 * Vue3 包装组件，封装对 React Web Component 的使用。
 * 提供类型安全和更好的开发者体验。
 */

defineProps<{
  name: string;
}>();

const emit = defineEmits<{
  (e: 'click'): void;
}>();

const handleClick = () => {
  emit('click');
};
</script>
