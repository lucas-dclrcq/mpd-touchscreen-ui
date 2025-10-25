<template>
  <div class="progress-container">
    <div class="progress-bar" :style="{ width: progressWidth + '%' }"></div>
  </div>
  <div class="time-info">
    <span>{{ currentTime }}</span>
    <span>{{ totalTime }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps(['progressWidth', 'currentTime', 'totalTime'])
</script>

<style scoped>
.progress-container {
  width: 100%;
  height: 4px;
  background-color: #5e5e5e;
  border-radius: 2px;
  margin-bottom: 10px;
  position: relative;
}

.progress-bar {
  height: 100%;
  background-color: #1DB954;
  border-radius: 2px;
}

.time-info {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #b3b3b3;
}
</style>
