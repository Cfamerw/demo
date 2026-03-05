<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  bgIndex: number
  hasNext?: boolean
}>()

// 动态获取背景图
const bgSrc = computed(() => new URL(`../assets/bg/${props.bgIndex}.png`, import.meta.url).href)
</script>

<template>
  <div class="report-page">
    <img :src="bgSrc" class="bg-image" alt="background" draggable="false" />
    <div class="content">
      <slot></slot>
    </div>

    <!-- 向上滑动提示箭头 (仅当有下一页时显示) -->
    <div v-if="hasNext" class="arrow-tip" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.report-page {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  /* 确保占据全屏，不透出 */
  background: #000;
}

.bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: fill; /* 强制拉伸填满，确保不被裁剪 */
  z-index: 0;
  user-select: none;
  pointer-events: none; /* 防止图片被长按选中 */
}

.content {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  /* 如果内容需要滚动，可以在 slot 内部处理，这里保持全屏 */
}

.arrow-tip {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.8);
  z-index: 10;
  animation: bounce 1.5s infinite;
  opacity: 0.8;
}

@keyframes bounce {
  0%, 100% { transform: translate(-50%, 0); opacity: 0.5; }
  50% { transform: translate(-50%, -10px); opacity: 1; }
}
</style>
