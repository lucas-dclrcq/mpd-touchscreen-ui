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
import {onMounted} from "vue";

defineProps(['isPlaying'])
defineEmits(['previousTrack', 'togglePlayPause', 'nextTrack'])

onMounted(async () => {
  // Add touch feedback for buttons
  const buttons = document.querySelectorAll('.control-button');
  buttons.forEach(button => {
    button.addEventListener('touchstart', function () {
      this.style.opacity = '0.7';
    });

    button.addEventListener('touchend', function () {
      this.style.opacity = '1';
    });
  });
})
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

.play-pause {
  background-color: #1DB954;
  font-size: 28px;
  width: 70px;
  height: 70px;
}
</style>
