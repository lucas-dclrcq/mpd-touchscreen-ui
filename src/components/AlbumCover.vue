<template class="album-cover">
  <img :src="coverUrl" alt="Album Cover">
</template>

<script setup lang="ts">
defineProps(['coverUrl'])
</script>

<style scoped>
.album-cover {
  width: 480px;
  height: 480px;
  overflow: hidden;
}

.album-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
