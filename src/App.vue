<script setup lang="ts">
import { ref, provide } from 'vue'
import Page3 from '@/pages/Page3.vue'
import Page4 from '@/pages/Page4.vue'
import Page5 from '@/pages/Page5.vue'
import Page6 from '@/pages/Page6.vue'
import Page7 from '@/pages/Page7.vue'
import Page8 from '@/pages/Page8.vue'
import Page9 from '@/pages/Page9.vue'
import Page10 from '@/pages/Page10.vue'
import Page11 from '@/pages/Page11.vue'

// 页面列表
const pages = [
  Page3,
  Page4,
  Page5,
  Page6,
  Page7,
  Page8,
  Page9,
  Page10,
  Page11
]

const currentIndex = ref(0)
const transitionName = ref('page-slide-up')

// 提供给子组件的跳转方法
function goToPage(index: number) {
  if (index >= 0 && index < pages.length) {
    transitionName.value = index < currentIndex.value ? 'page-slide-down' : 'page-slide-up'
    currentIndex.value = index
  }
}
provide('goToPage', goToPage)

// --- 触摸手势逻辑 ---
const touchStartY = ref(0)
const touchEndY = ref(0)
const minSwipeDistance = 50

function onTouchStart(e: TouchEvent) {
  if (e.changedTouches.length > 0) {
    touchStartY.value = e.changedTouches[0]!.screenY
  }
}

function onTouchEnd(e: TouchEvent) {
  if (e.changedTouches.length > 0) {
    touchEndY.value = e.changedTouches[0]!.screenY
    handleSwipe()
  }
}

function handleSwipe() {
  const distance = touchStartY.value - touchEndY.value
  
  if (Math.abs(distance) < minSwipeDistance) return

  if (distance > 0) {
    // 上滑 -> 去下一页
    if (currentIndex.value < pages.length - 1) {
      goToPage(currentIndex.value + 1)
    }
  } else {
    // 下滑 -> 去上一页
    if (currentIndex.value > 0) {
      goToPage(currentIndex.value - 1)
    }
  }
}
</script>

<template>
  <div 
    class="app"
    @touchstart="onTouchStart"
    @touchend="onTouchEnd"
  >
    <Transition :name="transitionName">
      <component :is="pages[currentIndex]" :key="currentIndex" class="page-view" />
    </Transition>
  </div>
</template>

<style scoped>
.app {
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  position: relative;
  background: #000;
}

/* 强制硬件加速与固定尺寸 */
.page-view {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  background: #fff;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  will-change: transform;
}

/* 
  前进动效 (page-slide-up)：
  Enter: 新页从底部上来 (100% -> 0)
  Leave: 旧页上移 (-100%)
*/
.page-slide-up-enter-active,
.page-slide-up-leave-active {
  transition: transform 0.5s ease-in-out;
  z-index: 10;
}
.page-slide-up-enter-from {
  transform: translate3d(0, 100%, 0);
}
.page-slide-up-leave-to {
  transform: translate3d(0, -100%, 0);
}

/* 
  后退动效 (page-slide-down)：
  Enter: 新页从顶部下来 (-100% -> 0)
  Leave: 旧页下移 (100%)
*/
.page-slide-down-enter-active,
.page-slide-down-leave-active {
  transition: transform 0.5s ease-in-out;
  z-index: 10;
}
.page-slide-down-enter-from {
  transform: translate3d(0, -100%, 0);
}
.page-slide-down-leave-to {
  transform: translate3d(0, 100%, 0);
}
</style>
