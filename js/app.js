/**
 * CodeAlpha Music Player - Main Application Orchestrator
 * Connects UI, Event Handlers, Equalizer presets, and Interactions
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Core Models & Controllers
    const visualizerCanvas = document.getElementById('visualizerCanvas');
    const visualizer = new AudioVisualizer(visualizerCanvas);
    const playlistManager = new PlaylistManager();
    const player = new PlayerController(playlistManager, visualizer);

    // 2. Query DOM Elements
    const elements = {
        ambientGlow: document.getElementById('ambientGlow'),
        vinylDisc: document.getElementById('vinylDisc'),
        vinylCenter: document.getElementById('vinylCenter'),
        albumArt: document.getElementById('albumArt'),
        albumBadge: document.getElementById('albumBadge'),
        trackTitle: document.getElementById('trackTitle'),
        trackArtist: document.getElementById('trackArtist'),
        trackGenre: document.getElementById('trackGenre'),
        btnLike: document.getElementById('btnLike'),

        // Controls
        btnPlayPause: document.getElementById('btnPlayPause'),
        playPauseIcon: document.getElementById('playPauseIcon'),
        btnNext: document.getElementById('btnNext'),
        btnPrev: document.getElementById('btnPrev'),
        btnShuffle: document.getElementById('btnShuffle'),
        btnRepeat: document.getElementById('btnRepeat'),
        repeatIcon: document.getElementById('repeatIcon'),

        // Timeline
        timelineBar: document.getElementById('timelineBar'),
        timelineProgress: document.getElementById('timelineProgress'),
        currentTime: document.getElementById('currentTime'),
        totalDuration: document.getElementById('totalDuration'),

        // Volume & Speed
        btnMute: document.getElementById('btnMute'),
        volumeIcon: document.getElementById('volumeIcon'),
        volumeSlider: document.getElementById('volumeSlider'),
        btnSpeed: document.getElementById('btnSpeed'),

        // Visualizer Mode Buttons
        btnVizBars: document.getElementById('btnVizBars'),
        btnVizCirc: document.getElementById('btnVizCirc'),
        btnVizWave: document.getElementById('btnVizWave'),

        // Playlist & Sidebar
        playlistContainer: document.getElementById('playlistContainer'),
        searchInput: document.getElementById('searchInput'),
        dropzone: document.getElementById('dropzone'),
        fileInput: document.getElementById('fileInput'),
        tabPlaylist: document.getElementById('tabPlaylist'),
        tabEqualizer: document.getElementById('tabEqualizer'),
        playlistSection: document.getElementById('playlistSection'),
        equalizerSection: document.getElementById('equalizerSection'),
        sidebarSectionTitle: document.getElementById('sidebarSectionTitle'),

        // Equalizer
        eqBassSlider: document.getElementById('eqBassSlider'),
        eqMidSlider: document.getElementById('eqMidSlider'),
        eqTrebleSlider: document.getElementById('eqTrebleSlider'),
        bassValue: document.getElementById('bassValue'),
        midValue: document.getElementById('midValue'),
        trebleValue: document.getElementById('trebleValue'),
        eqPresetBtns: document.querySelectorAll('.eq-preset-btn'),

        // Help Modal
        btnShortcutsHelp: document.getElementById('btnShortcutsHelp'),
        shortcutsPopover: document.getElementById('shortcutsPopover'),
        btnCloseShortcuts: document.getElementById('btnCloseShortcuts'),
        toastContainer: document.getElementById('toastContainer')
    };

    // Equalizer Presets Map (Bass, Mid, Treble)
    const EQ_PRESETS = {
        'flat': [0, 0, 0],
        'bass': [7, 0, -2],
        'vocal': [-2, 5, 2],
        'electronic': [5, 1, 4],
        'rock': [4, -2, 5]
    };

    // Playback Speed Options
    const SPEEDS = [0.75, 1.0, 1.25, 1.5, 2.0];
    let currentSpeedIdx = 1;

    // Format seconds into M:SS format
    function formatTime(seconds) {
        if (isNaN(seconds) || seconds < 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Show stylish Toast notification
    function showToast(message, icon = '🎵') {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
        elements.toastContainer.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 20);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 2500);
    }

    // 3. Render Playlist in UI
    function renderPlaylist(filteredTracks = null) {
        const tracksToRender = filteredTracks || playlistManager.getAllTracks();
        elements.playlistContainer.innerHTML = '';

        if (tracksToRender.length === 0) {
            elements.playlistContainer.innerHTML = `
                <div style="text-align: center; color: var(--text-muted); padding: 24px 0; font-size: 0.85rem;">
                    No tracks found
                </div>
            `;
            return;
        }

        const currentTrack = player.getCurrentTrack();

        tracksToRender.forEach((track, idx) => {
            const originalIndex = playlistManager.tracks.findIndex(t => t.id === track.id);
            const isActive = currentTrack && currentTrack.id === track.id;
            const isFav = playlistManager.isFavorite(track.id);

            const item = document.createElement('div');
            item.className = `track-item ${isActive ? 'active' : ''} ${isActive && player.isPlaying ? 'playing' : ''}`;
            item.setAttribute('role', 'button');
            item.setAttribute('tabindex', '0');
            item.innerHTML = `
                <div class="track-item-left">
                    <img src="${track.cover}" alt="${track.title}" class="track-thumb">
                    <div class="track-item-info">
                        <div class="track-item-title">${track.title}</div>
                        <div class="track-item-artist">${track.artist}</div>
                    </div>
                </div>
                <div class="track-item-right">
                    <div class="playing-bars">
                        <span></span><span></span><span></span>
                    </div>
                    <span class="track-duration">${track.duration ? formatTime(track.duration) : '--:--'}</span>
                </div>
            `;

            item.addEventListener('click', () => {
                player.loadTrack(originalIndex);
                player.play();
            });

            elements.playlistContainer.appendChild(item);
        });
    }

    // 4. Update Main Player Display
    function updatePlayerView(track) {
        elements.trackTitle.textContent = track.title;
        elements.trackArtist.textContent = track.artist;
        elements.albumArt.src = track.cover;
        elements.albumBadge.textContent = track.sourceType === 'synth' ? 'SYNTH' : 'LOCAL';
        elements.trackGenre.textContent = track.album || 'CodeAlpha Beats';

        // Update Theme Colors & Aura
        document.documentElement.style.setProperty('--accent-primary', track.colorTheme || '#8b5cf6');
        document.documentElement.style.setProperty('--accent-secondary', track.secondaryTheme || '#06b6d4');
        elements.ambientGlow.style.background = `radial-gradient(circle, ${track.colorTheme || '#8b5cf6'} 0%, ${track.secondaryTheme || '#06b6d4'} 50%, transparent 70%)`;
        elements.vinylCenter.style.backgroundColor = track.colorTheme || '#8b5cf6';

        // Update favorite button state
        const isFav = playlistManager.isFavorite(track.id);
        elements.btnLike.classList.toggle('liked', isFav);

        // Update active playlist item
        renderPlaylist();
    }

    // 5. Connect Player Callbacks
    player.onTrackChange = (track) => {
        updatePlayerView(track);
    };

    player.onPlayStateChange = (isPlaying) => {
        if (isPlaying) {
            elements.vinylDisc.classList.add('playing');
            elements.playPauseIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
        } else {
            elements.vinylDisc.classList.remove('playing');
            elements.playPauseIcon.innerHTML = `<path d="M8 5v14l11-7z"/>`;
        }
        renderPlaylist();
    };

    player.onTimeUpdate = (current, total) => {
        elements.currentTime.textContent = formatTime(current);
        elements.totalDuration.textContent = formatTime(total);
        const percent = total > 0 ? (current / total) * 100 : 0;
        elements.timelineProgress.style.width = `${percent}%`;
    };

    player.onVolumeChange = (vol, isMuted) => {
        elements.volumeSlider.value = isMuted ? 0 : vol;
        if (isMuted || vol === 0) {
            elements.volumeIcon.innerHTML = `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
        } else if (vol < 0.5) {
            elements.volumeIcon.innerHTML = `<path d="M3 9v6h4l5 5V4L7 9H3zm10.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>`;
        } else {
            elements.volumeIcon.innerHTML = `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
        }
    };

    player.onModeChange = ({ isShuffle, repeatMode }) => {
        elements.btnShuffle.classList.toggle('active', isShuffle);
        elements.btnRepeat.classList.toggle('active', repeatMode !== 'off');

        if (repeatMode === 'one') {
            elements.repeatIcon.innerHTML = `<path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.8v4H13z"/>`;
        } else {
            elements.repeatIcon.innerHTML = `<path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>`;
        }
    };

    // 6. User Event Bindings
    elements.btnPlayPause.addEventListener('click', () => {
        player.togglePlay();
    });

    elements.btnNext.addEventListener('click', () => {
        player.next();
    });

    elements.btnPrev.addEventListener('click', () => {
        player.prev();
    });

    elements.btnShuffle.addEventListener('click', () => {
        const active = player.toggleShuffle();
        showToast(active ? 'Shuffle Enabled' : 'Shuffle Disabled', '🔀');
    });

    elements.btnRepeat.addEventListener('click', () => {
        const mode = player.toggleRepeat();
        const msg = mode === 'all' ? 'Repeat All' : mode === 'one' ? 'Repeat Current' : 'Repeat Off';
        showToast(msg, '🔁');
    });

    // Seekbar Interaction
    elements.timelineBar.addEventListener('click', (e) => {
        const rect = elements.timelineBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const percent = Math.max(0, Math.min(100, (clickX / width) * 100));
        player.seekPercent(percent);
    });

    // Volume Slider & Mute
    elements.volumeSlider.addEventListener('input', (e) => {
        player.setVolume(parseFloat(e.target.value));
        if (player.isMuted) player.isMuted = false;
    });

    elements.btnMute.addEventListener('click', () => {
        player.toggleMute();
    });

    // Playback Speed
    elements.btnSpeed.addEventListener('click', () => {
        currentSpeedIdx = (currentSpeedIdx + 1) % SPEEDS.length;
        const newSpeed = SPEEDS[currentSpeedIdx];
        player.setPlaybackRate(newSpeed);
        elements.btnSpeed.textContent = `${newSpeed}x`;
        showToast(`Speed set to ${newSpeed}x`, '⚡');
    });

    // Like / Favorite
    elements.btnLike.addEventListener('click', () => {
        const track = player.getCurrentTrack();
        const isFav = playlistManager.toggleFavorite(track.id);
        elements.btnLike.classList.toggle('liked', isFav);
        showToast(isFav ? 'Added to Favorites' : 'Removed from Favorites', isFav ? '❤️' : '💔');
    });

    // Visualizer Mode Switch
    [elements.btnVizBars, elements.btnVizCirc, elements.btnVizWave].forEach(btn => {
        btn.addEventListener('click', () => {
            [elements.btnVizBars, elements.btnVizCirc, elements.btnVizWave].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const mode = btn.getAttribute('data-mode');
            visualizer.setMode(mode);
            showToast(`Visualizer: ${mode.toUpperCase()}`, '📊');
        });
    });

    // Sidebar Tab Navigation
    elements.tabPlaylist.addEventListener('click', () => {
        elements.tabPlaylist.classList.add('active');
        elements.tabEqualizer.classList.remove('active');
        elements.playlistSection.style.display = 'block';
        elements.equalizerSection.classList.remove('active');
        elements.sidebarSectionTitle.textContent = 'Queue';
    });

    elements.tabEqualizer.addEventListener('click', () => {
        elements.tabEqualizer.classList.add('active');
        elements.tabPlaylist.classList.remove('active');
        elements.playlistSection.style.display = 'none';
        elements.equalizerSection.classList.add('active');
        elements.sidebarSectionTitle.textContent = 'Equalizer';
    });

    // Equalizer Sliders & Presets
    function updateEqualizerGains() {
        const b = parseFloat(elements.eqBassSlider.value);
        const m = parseFloat(elements.eqMidSlider.value);
        const t = parseFloat(elements.eqTrebleSlider.value);
        elements.bassValue.textContent = `${b > 0 ? '+' : ''}${b} dB`;
        elements.midValue.textContent = `${m > 0 ? '+' : ''}${m} dB`;
        elements.trebleValue.textContent = `${t > 0 ? '+' : ''}${t} dB`;
        player.setEqualizer(b, m, t);
    }

    elements.eqBassSlider.addEventListener('input', updateEqualizerGains);
    elements.eqMidSlider.addEventListener('input', updateEqualizerGains);
    elements.eqTrebleSlider.addEventListener('input', updateEqualizerGains);

    elements.eqPresetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.eqPresetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const presetName = btn.getAttribute('data-preset');
            const [b, m, t] = EQ_PRESETS[presetName] || [0, 0, 0];
            elements.eqBassSlider.value = b;
            elements.eqMidSlider.value = m;
            elements.eqTrebleSlider.value = t;
            updateEqualizerGains();
            showToast(`EQ Preset: ${btn.textContent}`, '🎛️');
        });
    });

    // Search Filtering
    elements.searchInput.addEventListener('input', (e) => {
        const filtered = playlistManager.searchTracks(e.target.value);
        renderPlaylist(filtered);
    });

    // File Drag and Drop / Picker
    elements.dropzone.addEventListener('click', () => {
        elements.fileInput.click();
    });

    elements.fileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        handleFiles(files);
    });

    elements.dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.dropzone.classList.add('dragover');
    });

    elements.dropzone.addEventListener('dragleave', () => {
        elements.dropzone.classList.remove('dragover');
    });

    elements.dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.dropzone.classList.remove('dragover');
        const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('audio/') || f.name.match(/\.(mp3|wav|ogg|flac|aac)$/i));
        handleFiles(files);
    });

    function handleFiles(files) {
        if (!files || files.length === 0) return;
        files.forEach(file => {
            const newTrack = playlistManager.addLocalTrack(file);
            showToast(`Added: ${newTrack.title}`, '🎶');
        });
        renderPlaylist();
        // Automatically play first added track
        const lastIdx = playlistManager.tracks.length - 1;
        player.loadTrack(lastIdx);
        player.play();
    }

    // Keyboard Shortcuts Dialog
    elements.btnShortcutsHelp.addEventListener('click', () => {
        elements.shortcutsPopover.classList.add('open');
    });

    elements.btnCloseShortcuts.addEventListener('click', () => {
        elements.shortcutsPopover.classList.remove('open');
    });

    window.addEventListener('click', (e) => {
        if (e.target === elements.shortcutsPopover) {
            elements.shortcutsPopover.classList.remove('open');
        }
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
        // Ignore if user typing in input field
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                player.togglePlay();
                break;
            case 'KeyN':
                player.next();
                break;
            case 'KeyP':
                player.prev();
                break;
            case 'ArrowRight':
                e.preventDefault();
                const cur = player.getCurrentTrack().sourceType === 'synth' ? player.synthEngine.currentTime : player.audioEl.currentTime;
                player.seek(cur + 5);
                break;
            case 'ArrowLeft':
                e.preventDefault();
                const curL = player.getCurrentTrack().sourceType === 'synth' ? player.synthEngine.currentTime : player.audioEl.currentTime;
                player.seek(Math.max(0, curL - 5));
                break;
            case 'ArrowUp':
                e.preventDefault();
                player.setVolume(Math.min(1, player.volume + 0.05));
                break;
            case 'ArrowDown':
                e.preventDefault();
                player.setVolume(Math.max(0, player.volume - 0.05));
                break;
            case 'KeyM':
                player.toggleMute();
                break;
            case 'KeyL':
                elements.btnLike.click();
                break;
            case 'KeyS':
                player.toggleShuffle();
                break;
            case 'Escape':
                elements.shortcutsPopover.classList.remove('open');
                break;
        }
    });

    // 7. Initial Load
    player.loadTrack(0);
    renderPlaylist();
});
