# MPD Touchscreen UI

A touchscreen user interface for a music player, built with Vue 3 and Vite.

## Features

- Modern, classy, and clean UI designed for touchscreens
- Player view with album cover, track info, and playback controls
- Library view with a list of tracks
- Responsive design with a fixed 800x480 size, perfect for embedding in physical devices

## Project Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Technology Stack

- Vue 3: Progressive JavaScript framework
- Vue Router: Official router for Vue.js
- Vite: Next-generation frontend tooling
- Font Awesome: Icon library

## Project Structure

- `src/`: Source files
  - `views/`: Vue components for different views
    - `PlayerView.vue`: Music player interface
    - `LibraryView.vue`: Music library interface
  - `assets/`: Static assets like CSS
  - `App.vue`: Root component
  - `main.js`: Application entry point
- `public/`: Static files that will be served as-is
  - `img/`: Images like album covers
  - `favicon.ico`, `icon.svg`, etc.: Icons and manifests
