# 🌌 SoundSphere - 3D Audio Space & Streaming Studio
> **Next-Gen Minimalist OLED Velvet Web Audio Studio & Streaming Experience**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SoundSphere](https://img.shields.io/badge/SoundSphere-00FF87?style=for-the-badge&logo=audio&logoColor=black)](https://github.com)
[![Web Audio API](https://img.shields.io/badge/Web%20Audio-API-purple?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

**SoundSphere** is an ultra-modern 3D audio streaming platform and studio engineered with a **Minimalist OLED Velvet** aesthetic: deep pitch-black canvases (`#050507`), vibrant electric mint & cyan gradients (`#00ff87` to `#60efff`), translucent frosted velvet surfaces, a floating bottom player dock, real-time procedural synthesizer audio, synchronized karaoke lyrics, 3-band studio equalizer, and multi-mode spectrum visualizers.

---

## ✨ Studio Architecture & UI / UX Features

### 1. 🌌 Minimalist OLED Velvet Design System
- **OLED Surface Palette**: Deep pitch-black base (`#050507`), frosted velvet glass panels (`rgba(13, 13, 18, 0.82)` with `backdrop-filter: blur(28px)`), and thin luminous borders.
- **Electric Accents**: Luminous mint (`#00ff87`) and cyan (`#60efff`) neon gradients, glowing circular play buttons with hover elevation, and animated frequency equalizing bars.
- **Floating Studio Dock**: Sleek frosted glass bottom player bar floating seamlessly with high-precision seekbar, volume slider, mute, and lyrics/equalizer controls.

### 2. 🗂️ 3-Column Studio Dashboard
- **Left Sidebar**:
  - Custom SoundSphere Orbital Concentric Soundwave Sphere logo.
  - Quick Navigation (*Home Studio*, *Explore Spaces*).
  - Pinned **Liked SoundSpace** with iridescent mint-cyan-violet gradient.
  - Curated SoundSpaces (*SoundSphere Master Hits*, *Midnight Lo-Fi Lab*, *Orbital Synth Odyssey*, *Cybernetic Night Flow*, *Spatial Focus Flow*, *Voltage Rock Stage*).
  - Custom SoundSpace Creator with custom titles and descriptions.
  - Local Audio Import Zone for drag-and-drop `.mp3`, `.wav`, and `.flac` files.
- **Center Canvas (SPA Stage)**:
  - Dynamic ambient radiance backdrop reacting smoothly to the active space.
  - Top Navbar with Lossless 24-bit studio format badge, search studio pill, history navigation, and shortcuts modal.
  - **Home Studio**: Dynamic time-aware greeting, 6 Quick Jump SoundSpaces, and carousels (*Featured SoundSpaces*, *Master Audio Tracks*, *Top Creators*).
  - **Explore Spaces**: Studio category cards with vibrant gradient backdrops + instant real-time query search.
  - **SoundSpace View**: Hero banner with dominant glow, creator metadata, action bar, and high-contrast track table with BPM and audio format indicators.
  - **Artist Studio**: Verified creator statistics, popular tracks, and discography.
  - **Live Synced Lyrics & Visualizer**: Synced scrolling karaoke lyrics with luminous active line glow + 60 FPS Canvas spectrum analyzer (*Neon Bars*, *Radial Core*, *Waveform*).
- **Right Studio Monitor Drawer**:
  - Large Now Playing album art and track metadata.
  - "About the Artist" bio card with monthly listener metrics.
  - **Up Next Queue** manager (reorder, play now, clear queue).
  - **3-Band Graphic Equalizer** with studio presets (*Flat*, *Bass Boost*, *Vocal*, *Club Electronic*, *Rock Stage*).

### 3. 🎹 Multi-Genre Procedural Audio Synthesizer
- Built-in Web Audio API synthesis across 8 musical genres (*Synthwave*, *Lo-Fi*, *Cyberpunk*, *Cosmic Ambient*, *Deep House*, *Electro-Funk*, *Rock*, *Focus*) with instant playback and zero CDN dependencies.
- Drag & drop local music files directly from your computer into your library.

---

## ⌨️ Studio Keyboard Shortcuts

| Key | Action |
| :---: | :--- |
| <kbd>Space</kbd> | Play / Pause |
| <kbd>N</kbd> | Next Track |
| <kbd>P</kbd> | Previous Track |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Volume Up / Down (+/- 5%) |
| <kbd>←</kbd> / <kbd>→</kbd> | Seek Backward / Forward (5s) |
| <kbd>M</kbd> | Toggle Mute |
| <kbd>L</kbd> | Save to Liked SoundSpace |
| <kbd>S</kbd> | Toggle Shuffle Mode |
| <kbd>T</kbd> | Toggle Synced Lyrics & Visualizer |
| <kbd>Esc</kbd> | Close Modals & Drawers |

---

## 📁 Project Structure

```text
Music_Player/
├── assets/
│   ├── images/
│   │   ├── cosmic.jpg
│   │   ├── electrofunk.jpg
│   │   ├── lofi.jpg
│   │   └── synthwave.jpg
│   └── screenshots/
├── css/
│   └── style.css              # Minimalist OLED Velvet Design System
├── js/
│   ├── app.js                 # SoundSphere SPA orchestrator, Lyrics engine
│   ├── audio-synthesizer.js   # 8-Genre Procedural Web Audio engine
│   ├── player.js              # Audio graph, Equalizer, Queue controller
│   ├── soundsphere-data.js    # SoundSpaces, tracks, format tags, synced lyrics
│   └── visualizer.js          # 60FPS multi-mode Canvas audio visualizer
├── index.html                 # SoundSphere Studio HTML5 layout
└── README.md                  # Project documentation
```

---

## 🚀 Running Locally

Open `index.html` directly in your web browser:

```bash
# Python
python -m http.server 3000

# Node.js
npx serve .
```
