<template>
  <div class="player-controls">
    <button class="control-button previous" @click="$emit('previousTrack')">
      <i class="fas fa-step-backward"></i>
    </button>
    <button class="control-button play-pause" @click="$emit('togglePlayPause')">
      <i :class="isPlaying ? 'fas fa-pause' : 'fas fa-play'"></i>
    </button>
    <button class="control-button next" @click="$emit('nextTrack')">
      <i class="fas fa-step-forward"></i>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps(['isPlaying'])
defineEmits(['previousTrack', 'togglePlayPause', 'nextTrack'])
</script>

<style scoped>
.player-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.control-button {
  background: none;
  border: none;
  color: #ffffff;
  font-size: 24px;
  cursor: pointer;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.2s ease;
}

.control-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.play-pause {
  background-color: #1DB954;
  font-size: 28px;
  width: 70px;
  height: 70px;
}

.play-pause:hover {
  background-color: #1ed760;
  transform: scale(1.05);
}
</style>
