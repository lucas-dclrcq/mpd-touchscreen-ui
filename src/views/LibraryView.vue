<template>
  <div class="library-container">
    <div class="library-header">
      <h1 class="library-title">Music Library</h1>
      <button class="nav-button" @click="navigateToPlayer">
        <i class="fas fa-music"></i>
      </button>
    </div>
    <div class="library-content">
      <ul class="track-list">
        <li class="track-item" v-for="(track, index) in tracks" :key="index" @click="selectTrack(index)">
          <div class="track-item-cover">
            <img src="/img/cover.png" alt="Album Cover">
          </div>
          <div class="track-item-info">
            <h3 class="track-item-title">{{ track.title }}</h3>
            <p class="track-item-artist">{{ track.artist }} - {{ track.album }}</p>
          </div>
          <span class="track-item-duration">{{ track.duration }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LibraryView',
  data() {
    return {
      tracks: [
        {
          title: 'Bohemian Rhapsody',
          artist: 'Too Many Zooz',
          album: 'Retail Therapy',
          duration: '5:55'
        },
        {
          title: 'Stairway to Heaven',
          artist: 'Led Zeppelin',
          album: 'Led Zeppelin IV',
          duration: '8:02'
        },
        {
          title: 'Hotel California',
          artist: 'Eagles',
          album: 'Hotel California',
          duration: '6:30'
        },
        {
          title: 'Sweet Child O\' Mine',
          artist: 'Guns N\' Roses',
          album: 'Appetite for Destruction',
          duration: '5:56'
        },
        {
          title: 'Imagine',
          artist: 'John Lennon',
          album: 'Imagine',
          duration: '3:04'
        },
        {
          title: 'Billie Jean',
          artist: 'Michael Jackson',
          album: 'Thriller',
          duration: '4:54'
        },
        {
          title: 'Smells Like Teen Spirit',
          artist: 'Nirvana',
          album: 'Nevermind',
          duration: '5:01'
        }
      ]
    }
  },
  methods: {
    navigateToPlayer() {
      this.$router.push('/');
    },
    selectTrack(index) {
      console.log('Selected track:', this.tracks[index]);
      // In a real app, you would update the current track and navigate to the player
      this.navigateToPlayer();
    }
  },
  mounted() {
    // Add touch feedback for buttons
    const buttons = document.querySelectorAll('.nav-button');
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
.library-header {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.library-title {
  font-size: 24px;
  font-weight: 500;
  margin: 0;
}

.library-content {
  height: calc(100% - 81px);
  overflow-y: auto;
  padding: 0;
}

.track-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.track-item {
  padding: 15px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  transition: background-color 0.2s ease;
  cursor: pointer;
}

.track-item:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.track-item-cover {
  width: 50px;
  height: 50px;
  border-radius: 4px;
  overflow: hidden;
  margin-right: 15px;
}

.track-item-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.track-item-info {
  flex: 1;
}

.track-item-title {
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 5px 0;
  color: #ffffff;
}

.track-item-artist {
  font-size: 14px;
  font-weight: 300;
  margin: 0;
  color: #b3b3b3;
}

.track-item-duration {
  font-size: 14px;
  color: #707070;
  margin-left: 15px;
}

/* Custom scrollbar */
.library-content::-webkit-scrollbar {
  width: 8px;
}

.library-content::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}

.library-content::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.library-content::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>
