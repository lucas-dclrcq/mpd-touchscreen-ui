import {defineStore} from 'pinia';
import {MPC} from 'mpc-js';

// Define a service to communicate with the music server
const musicServerService = {
  mpc: null,

  async init() {
    if (!this.mpc) {
      this.mpc = await new MPC();
      await this.mpc.connectWebSocket("ws://localhost:8000/");
    }
    return this.mpc;
  },
  async ensureConnected() {
    if (!this.mpc) {
      await this.init();
    }
    return this.mpc;
  },
  // Mock implementation for now
  async getCurrentState() {
    const mpc = await this.ensureConnected();
    const currentSong = await mpc.status.currentSong();

    if (!currentSong) {
      return {
        isPlaying: false,
        currentTrack: {
          title: 'No song playing',
          artist: '',
          album: '',
          coverUrl: '/img/cover.png',
          quality: '',
          duration: '',
        },
      }
    }

    console.log('Current song:', currentSong);
    // In a real implementation, this would make an API call to the music server
    return {
      isPlaying: false,
      currentTrack: {
        title: currentSong.title,
        artist: currentSong.artist,
        album: currentSong.album,
        coverUrl: '/img/cover.png',
        quality: 'FLAC · 24bit/96kHz',
        duration: currentSong.duration,
      },
      progress: {
        currentTime: 0,
        totalTime: currentSong.duration,
        progressPercent: 35,
      },
    };
  },

  async play() {
    const mpc = await this.ensureConnected();
    await mpc.playback.play();
    console.log('Play command sent to music server');
    return {success: true};
  },

  async pause() {
    const mpc = await this.ensureConnected();

    await mpc.playback.pause();
    console.log('Pause command sent to music server');
    return {success: true};
  },

  async next() {
    const mpc = await this.ensureConnected();

    await mpc.playback.next();
    console.log('Next command sent to music server');
    return {success: true};
  },

  async previous() {
    const mpc = await this.ensureConnected();

    await mpc.playback.previous();
    console.log('Previous command sent to music server');
    return {success: true};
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
      currentTime: 0,
      totalTime: 0,
      progressPercent: 0,
    },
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
      } catch (error) {
        console.error('Failed to go to next track:', error);
      }
    },

    async previousTrack() {
      try {
        await musicServerService.previous();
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
