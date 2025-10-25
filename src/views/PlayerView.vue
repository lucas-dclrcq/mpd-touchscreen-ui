<template>
  <div class="player-container">
    <AlbumCover :cover-url="store.currentTrack.coverUrl"/>

    <div class="player-info">
      <TrackInfo
        :track-title="store.currentTrack.title"
        :track-album="store.currentTrack.album"
        :track-artist="store.currentTrack.artist"
        :track-quality="store.currentTrack.quality"
      />

      <ProgressBar
        :progress-width="store.progress.progressPercent"
        :current-time="store.progress.currentTime"
        :total-time="store.progress.totalTime"
      />

      <PlayerControls
        :is-playing="store.isPlaying"
        @previous-track="previousTrack"
        @next-track="nextTrack"
        @toggle-play-pause="togglePlayPause"
      />
    </div>
  </div>
</template>

<script>
import { onMounted, onUnmounted } from 'vue';
import { useMusicPlayerStore } from '@/stores/musicPlayerStore';
import AlbumCover from "@/components/AlbumCover.vue";
import TrackInfo from "@/components/TrackInfo.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import PlayerControls from "@/components/PlayerControls.vue";

export default {
  name: 'PlayerView',
  components: {PlayerControls, ProgressBar, TrackInfo, AlbumCover},
  setup() {
    const store = useMusicPlayerStore();

    // Fetch the current state when the component is mounted
    onMounted(async () => {
      await store.fetchCurrentState();

      // Set up polling to sync with the music server
      const syncInterval = setInterval(() => {
        store.syncWithMusicServer();
      }, 5000); // Poll every 5 seconds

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

      // Clean up the interval when the component is unmounted
      onUnmounted(() => {
        clearInterval(syncInterval);
      });
    });

    const togglePlayPause = () => {
      store.togglePlayPause();
    };

    const previousTrack = () => {
      store.previousTrack();
    };

    const nextTrack = () => {
      store.nextTrack();
    };

    return {
      store,
      togglePlayPause,
      previousTrack,
      nextTrack
    };
  }
};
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
