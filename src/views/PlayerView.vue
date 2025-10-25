<template>
  <div class="player-container">
    <button class="nav-button" @click="navigateToLibrary">
      <i class="fas fa-list"></i>
    </button>
    <AlbumCover cover-url="/img/cover.png"/>
    <div class="player-info">
      <div class="track-info">
        <h1 class="track-title">Bohemian Rhapsody</h1>
        <p class="track-album">Retail Therapy</p>
        <p class="track-artist">Too Many Zooz</p>
        <span class="track-quality">FLAC · 24bit/96kHz</span>
      </div>

      <div class="progress-container">
        <div class="progress-bar" :style="{ width: progressWidth + '%' }"></div>
      </div>
      <div class="time-info">
        <span>{{ currentTime }}</span>
        <span>{{ totalTime }}</span>
      </div>

      <div class="player-controls">
        <button class="control-button previous" @click="previousTrack">
          <i class="fas fa-step-backward"></i>
        </button>
        <button class="control-button play-pause" @click="togglePlayPause">
          <i :class="isPlaying ? 'fas fa-pause' : 'fas fa-play'"></i>
        </button>
        <button class="control-button next" @click="nextTrack">
          <i class="fas fa-step-forward"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import AlbumCover from "@/components/AlbumCover.vue";

export default {
  name: 'PlayerView',
  components: {AlbumCover},
  data() {
    return {
      isPlaying: false,
      progressWidth: 35,
      currentTime: '2:15',
      totalTime: '5:55'
    }
  },
  methods: {
    togglePlayPause() {
      this.isPlaying = !this.isPlaying;
    },
    previousTrack() {
      // Implement previous track functionality
      console.log('Previous track');
    },
    nextTrack() {
      // Implement next track functionality
      console.log('Next track');
    },
    navigateToLibrary() {
      this.$router.push('/library');
    }
  },
  mounted() {
    // Add touch feedback for buttons
    const buttons = document.querySelectorAll('.control-button, .nav-button');
    buttons.forEach(button => {
      button.addEventListener('touchstart', function() {
        this.style.opacity = '0.7';
      });

      button.addEventListener('touchend', function() {
        this.style.opacity = '1';
      });
    });
  }
}
</script>

<style scoped>


.player-info {
  flex: 1;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.track-info {
  margin-bottom: 20px;
}

.track-title {
  font-size: 28px;
  font-weight: 500;
  margin-bottom: 10px;
  color: #ffffff;
}

.track-album {
  font-size: 18px;
  font-weight: 400;
  margin-bottom: 5px;
  color: #b3b3b3;
}

.track-artist {
  font-size: 16px;
  font-weight: 300;
  margin-bottom: 5px;
  color: #b3b3b3;
}

.track-quality {
  font-size: 14px;
  font-weight: 300;
  color: #707070;
  background-color: #2a2a2a;
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  margin-top: 10px;
}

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

.player-container {
  display: flex;
}
</style>
