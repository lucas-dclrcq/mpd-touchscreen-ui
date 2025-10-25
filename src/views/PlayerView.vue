<template>
  <div class="player-container">
<!--    <button class="nav-button" @click="navigateToLibrary">
      <i class="fas fa-list"></i>
    </button>-->
    <AlbumCover cover-url="/img/cover.png"/>

    <div class="player-info">
      <TrackInfo
        track-title="Bohemian Rhapsody"
        track-album="Retail Therapy"
        track-artist="Too Many Zooz"
        track-quality="FLAC · 24bit/96kHz"
      />

      <ProgressBar
        :progress-width="progressWidth"
        :current-time="currentTime"
        :total-time="totalTime"
      />

      <PlayerControls
        :is-playing="isPlaying"
        @previous-track="previousTrack"
        @next-track="nextTrack"
        @toggle-play-pause="togglePlayPause"
      />
    </div>
  </div>
</template>

<script>
import AlbumCover from "@/components/AlbumCover.vue";
import TrackInfo from "@/components/TrackInfo.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import PlayerControls from "@/components/PlayerControls.vue";

export default {
  name: 'PlayerView',
  components: {PlayerControls, ProgressBar, TrackInfo, AlbumCover},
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
      button.addEventListener('touchstart', function () {
        this.style.opacity = '0.7';
      });

      button.addEventListener('touchend', function () {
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

.player-container {
  display: flex;
}
</style>
