<template>
  <div class="progress-container">
    <div class="progress-bar" :style="{ width: progressWidth + '%' }"></div>
  </div>
  <div class="time-info">
    <span>{{ currentTime }}</span>
    <span>{{ totalTime }}</span>
  </div>
</template>

<script lang="ts">
export default {
  props: {
    progressWidth: {
      type: Number,
      required: true
    },
    currentTime: {
      type: Number,
      required: true
    },
    totalTime: {
      type: Number,
      required: true
    }
  },
  filters: {
    formatTime(seconds: number) {
      if (!seconds) return '0:00';
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    }
  }
}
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
