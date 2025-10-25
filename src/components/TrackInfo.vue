<template>
  <div class="track-info">
    <h1 class="track-title">{{ trackTitle }}</h1>
    <p class="track-album">{{ trackAlbum }}</p>
    <p class="track-artist">{{ trackArtist }}</p>
    <span class="track-quality">{{ trackQuality }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps(['trackTitle', 'trackArtist', 'trackAlbum', 'trackQuality'])
</script>

<style scoped>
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

</style>
