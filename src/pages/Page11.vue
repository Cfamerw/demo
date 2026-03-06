<script setup lang="ts">
import ReportPage from '@/components/ReportPage.vue'
// import { inject } from 'vue'

// const goToPage = inject<(index: number) => void>('goToPage')

// function goBack() {
//   if (goToPage) {
//     goToPage(0)
//   }
// }
</script>

<template>
  <ReportPage :bgIndex="11" :hasNext="false">
    <!-- 最后一页，可以放个按钮 -->
    <!-- <div class="footer-btn" @click="goBack">再看一次</div> -->
  </ReportPage>
</template>

<style scoped>
.footer-btn {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 24px;
  background: rgba(255,255,255,0.8);
  border-radius: 20px;
  color: #333;
  font-weight: bold;
  cursor: pointer;
  z-index: 10;
  opacity: 0;
  animation: btnFadeIn 0.8s ease-out 0.5s forwards;
}

@keyframes btnFadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, 20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}
</style>
