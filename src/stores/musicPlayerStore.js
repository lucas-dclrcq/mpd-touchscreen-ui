import { defineStore } from 'pinia';

// Define a service to communicate with the music server
const musicServerService = {
  // Mock implementation for now
  async getCurrentState() {
    // In a real implementation, this would make an API call to the music server
    return {
      isPlaying: false,
      currentTrack: {
        title: 'Musician (It\'s Not An Easy Life)',
        artist: 'Too Many Zooz',
        album: 'Retail Therapy',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
        duration: '5:55',
      },
      progress: {
        currentTime: '2:15',
        totalTime: '5:55',
        progressPercent: 35,
      },
    };
  },

  async play() {
    // In a real implementation, this would send a play command to the music server
    console.log('Play command sent to music server');
    return { success: true };
  },

  async pause() {
    // In a real implementation, this would send a pause command to the music server
    console.log('Pause command sent to music server');
    return { success: true };
  },

  async next() {
    // In a real implementation, this would send a next command to the music server
    console.log('Next command sent to music server');
    return { success: true };
  },

  async previous() {
    // In a real implementation, this would send a previous command to the music server
    console.log('Previous command sent to music server');
    return { success: true };
  },
};

// Define the store
export const useMusicPlayerStore = defineStore('musicPlayer', {
  state: () => ({
    isPlaying: false,
    currentTrack: {
      title: '',
      artist: '',
      album: '',
      coverUrl: '/img/cover.png',
      quality: '',
      duration: '',
    },
    progress: {
      currentTime: '0:00',
      totalTime: '0:00',
      progressPercent: 0,
    },
    library: [
      {
        title: 'Bohemian Rhapsody',
        artist: 'Too Many Zooz',
        album: 'Retail Therapy',
        duration: '5:55',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
      {
        title: 'Stairway to Heaven',
        artist: 'Led Zeppelin',
        album: 'Led Zeppelin IV',
        duration: '8:02',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
      {
        title: 'Hotel California',
        artist: 'Eagles',
        album: 'Hotel California',
        duration: '6:30',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
      {
        title: 'Sweet Child O\' Mine',
        artist: 'Guns N\' Roses',
        album: 'Appetite for Destruction',
        duration: '5:56',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
      {
        title: 'Imagine',
        artist: 'John Lennon',
        album: 'Imagine',
        duration: '3:04',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
      {
        title: 'Billie Jean',
        artist: 'Michael Jackson',
        album: 'Thriller',
        duration: '4:54',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
      {
        title: 'Smells Like Teen Spirit',
        artist: 'Nirvana',
        album: 'Nevermind',
        duration: '5:01',
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
      },
    ],
  }),

  actions: {
    isPlaying: false,
    async fetchCurrentState() {
      try {
        const state = await musicServerService.getCurrentState();
        this.isPlaying = state.isPlaying;
        this.currentTrack = state.currentTrack;
        this.progress = state.progress;
      } catch (error) {
        console.error('Failed to fetch current state:', error);
      }
    },

    async togglePlayPause() {
      try {
        if (this.isPlaying) {
          await musicServerService.pause();
        } else {
          await musicServerService.play();
        }
        this.isPlaying = !this.isPlaying;
      } catch (error) {
        console.error('Failed to toggle play/pause:', error);
      }
    },

    async nextTrack() {
      try {
        await musicServerService.next();
        // In a real implementation, we would wait for the state to update
        // For now, we'll just update the state manually for demonstration
        await this.fetchCurrentState();
      } catch (error) {
        console.error('Failed to go to next track:', error);
      }
    },

    async previousTrack() {
      try {
        await musicServerService.previous();
        // In a real implementation, we would wait for the state to update
        // For now, we'll just update the state manually for demonstration
        await this.fetchCurrentState();
      } catch (error) {
        console.error('Failed to go to previous track:', error);
      }
    },

    // This method would be called periodically to update the state from the music server
    async syncWithMusicServer() {
      await this.fetchCurrentState();
    },
  },
});
