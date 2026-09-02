/**
 * Spotify Player Controller
 * Coordinates HTML5 Audio, Procedural Web Audio Synthesizer, 3-Band Equalizer,
 * Real-time Spectrum Visualizer, Synced Lyrics, and Queue Management.
 */
class PlayerController {
    constructor(dataStore, visualizer) {
        this.dataStore = dataStore;
        this.visualizer = visualizer;

        // Current Playback Context
        this.currentPlaylistId = 'top-hits';
        this.playlistTracks = [];
        this.currentIndex = 0;
        this.currentTrack = null;
        this.customQueue = []; // Tracks explicitly queued by user (Up Next)

        // Audio engines
        this.audioEl = new Audio();
        this.audioEl.crossOrigin = 'anonymous';
        this.synthEngine = new SynthesizerEngine();

        // Web Audio Graph
        this.audioCtx = null;
        this.analyserNode = null;
        this.sourceNode = null;
        this.gainNode = null;

        // 3-Band Equalizer filters
        this.eqBass = null;
        this.eqMid = null;
        this.eqTreble = null;

        // Playback Flags
        this.isPlaying = false;
        this.isMuted = false;
        this.volume = 0.8;
        this.isShuffle = false;
        this.repeatMode = 'all'; // 'all', 'one', 'off'
        this.playbackRate = 1.0;

        // Callbacks for UI updates
        this.onTrackChange = null;
        this.onPlayStateChange = null;
        this.onTimeUpdate = null;
        this.onVolumeChange = null;
        this.onModeChange = null;
        this.onQueueChange = null;

        this.initPlaylist('top-hits');
        this.setupAudioListeners();
    }

    initPlaylist(playlistId, startTrackId = null) {
        this.currentPlaylistId = playlistId;
        this.playlistTracks = this.dataStore.getPlaylistTracks(playlistId);

        if (this.playlistTracks.length === 0) {
            this.playlistTracks = this.dataStore.getAllTracks();
        }

        if (startTrackId) {
            const idx = this.playlistTracks.findIndex(t => t.id === startTrackId);
            this.currentIndex = idx !== -1 ? idx : 0;
        } else {
            this.currentIndex = 0;
        }

        this.currentTrack = this.playlistTracks[this.currentIndex] || null;
    }

    initAudioContext() {
        if (this.audioCtx) return;

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContextClass();

        // Spectrum Analyser
        this.analyserNode = this.audioCtx.createAnalyser();
        this.analyserNode.fftSize = 256;
        this.analyserNode.smoothingTimeConstant = 0.8;

        // Equalizer Biquad Filters
        this.eqBass = this.audioCtx.createBiquadFilter();
        this.eqBass.type = 'lowshelf';
        this.eqBass.frequency.value = 250;
        this.eqBass.gain.value = 0;

        this.eqMid = this.audioCtx.createBiquadFilter();
        this.eqMid.type = 'peaking';
        this.eqMid.frequency.value = 1500;
        this.eqMid.Q.value = 1;
        this.eqMid.gain.value = 0;

        this.eqTreble = this.audioCtx.createBiquadFilter();
        this.eqTreble.type = 'highshelf';
        this.eqTreble.frequency.value = 4000;
        this.eqTreble.gain.value = 0;

        // Master Gain Node
        this.gainNode = this.audioCtx.createGain();
        this.gainNode.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);

        // Chain: Source -> Bass -> Mid -> Treble -> Analyser -> Master Gain -> Destination
        this.eqBass.connect(this.eqMid);
        this.eqMid.connect(this.eqTreble);
        this.eqTreble.connect(this.analyserNode);
        this.analyserNode.connect(this.gainNode);
        this.gainNode.connect(this.audioCtx.destination);

        // Connect Synth Engine
        this.synthEngine.init(this.audioCtx, this.eqBass);
        this.synthEngine.onProgressUpdate = (current, total) => {
            if (this.currentTrack && this.currentTrack.sourceType === 'synth') {
                if (this.onTimeUpdate) this.onTimeUpdate(current, total);
            }
        };
        this.synthEngine.onEnded = () => {
            this.handleTrackEnded();
        };

        // Connect HTML Audio Element
        try {
            this.sourceNode = this.audioCtx.createMediaElementSource(this.audioEl);
            this.sourceNode.connect(this.eqBass);
        } catch (e) {
            console.warn("MediaElementSource connection:", e);
        }

        // Connect Visualizer
        if (this.visualizer) {
            this.visualizer.connectAnalyser(this.analyserNode);
        }
    }

    setupAudioListeners() {
        this.audioEl.addEventListener('timeupdate', () => {
            if (this.currentTrack && this.currentTrack.sourceType === 'file') {
                if (this.onTimeUpdate) {
                    this.onTimeUpdate(this.audioEl.currentTime, this.audioEl.duration || 180);
                }
            }
        });

        this.audioEl.addEventListener('ended', () => {
            this.handleTrackEnded();
        });

        this.audioEl.addEventListener('loadedmetadata', () => {
            if (this.currentTrack && this.currentTrack.sourceType === 'file') {
                this.currentTrack.duration = Math.round(this.audioEl.duration) || 180;
                if (this.onTrackChange) this.onTrackChange(this.currentTrack);
            }
        });
    }

    getCurrentTrack() {
        return this.currentTrack || (this.playlistTracks && this.playlistTracks[0]) || null;
    }

    getQueue() {
        const queue = [...this.customQueue];
        if (!this.playlistTracks || this.playlistTracks.length === 0) return queue;
        // Next upcoming tracks in active playlist
        for (let i = 1; i <= 5; i++) {
            const nextIdx = (this.currentIndex + i) % this.playlistTracks.length;
            const t = this.playlistTracks[nextIdx];
            if (t && !queue.some(q => q.id === t.id)) {
                queue.push(t);
            }
        }
        return queue;
    }

    addToQueue(track) {
        this.customQueue.push(track);
        if (this.onQueueChange) this.onQueueChange(this.getQueue());
    }

    removeFromQueue(index) {
        if (index >= 0 && index < this.customQueue.length) {
            this.customQueue.splice(index, 1);
            if (this.onQueueChange) this.onQueueChange(this.getQueue());
        }
    }

    clearCustomQueue() {
        this.customQueue = [];
        if (this.onQueueChange) this.onQueueChange(this.getQueue());
    }

    playTrack(track, playlistId = null) {
        if (playlistId) {
            this.currentPlaylistId = playlistId;
            this.playlistTracks = this.dataStore.getPlaylistTracks(playlistId);
        }

        const idx = this.playlistTracks.findIndex(t => t.id === track.id);
        if (idx !== -1) {
            this.currentIndex = idx;
        } else {
            this.playlistTracks.push(track);
            this.currentIndex = this.playlistTracks.length - 1;
        }

        this.currentTrack = track;
        this.loadCurrentTrack();
        this.play();
    }

    playPlaylist(playlistId, startIndex = 0) {
        this.initPlaylist(playlistId);
        if (this.playlistTracks.length === 0) return;
        this.currentIndex = Math.max(0, Math.min(this.playlistTracks.length - 1, startIndex));
        this.currentTrack = this.playlistTracks[this.currentIndex];
        this.loadCurrentTrack();
        this.play();
    }

    loadCurrentTrack() {
        const track = this.getCurrentTrack();
        if (!track) return;

        if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }

        if (track.sourceType === 'synth') {
            this.audioEl.pause();
            const profileKey = track.synthProfile || 'synth-synthwave';
            this.synthEngine.loadTrack(profileKey);
        } else if (track.sourceType === 'file') {
            this.synthEngine.stop();
            this.audioEl.src = track.fileUrl;
            this.audioEl.playbackRate = this.playbackRate;
        }

        if (this.visualizer) {
            this.visualizer.setColors(track.colorTheme, track.secondaryTheme);
        }

        if (this.onTrackChange) {
            this.onTrackChange(track);
        }

        if (this.onQueueChange) {
            this.onQueueChange(this.getQueue());
        }
    }

    play() {
        const track = this.getCurrentTrack();
        if (!track) {
            this.isPlaying = false;
            if (this.onPlayStateChange) this.onPlayStateChange(false);
            return;
        }

        this.initAudioContext();
        if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }

        this.isPlaying = true;

        if (track.sourceType === 'synth') {
            this.synthEngine.play();
        } else {
            this.audioEl.play().catch(err => {
                console.warn("Audio playback note:", err);
            });
        }

        if (this.visualizer) {
            this.visualizer.start();
        }

        if (this.onPlayStateChange) {
            this.onPlayStateChange(true);
        }
    }

    pause() {
        const track = this.getCurrentTrack();
        this.isPlaying = false;

        if (track) {
            if (track.sourceType === 'synth') {
                this.synthEngine.pause();
            } else {
                this.audioEl.pause();
            }
        }

        if (this.visualizer) {
            this.visualizer.stop();
        }

        if (this.onPlayStateChange) {
            this.onPlayStateChange(false);
        }
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    next() {
        // If user has custom queued tracks, take the top one
        if (this.customQueue.length > 0) {
            const nextQueuedTrack = this.customQueue.shift();
            this.currentTrack = nextQueuedTrack;
            this.loadCurrentTrack();
            this.play();
            return;
        }

        if (this.playlistTracks.length === 0) return;

        if (this.isShuffle) {
            let nextIdx;
            if (this.playlistTracks.length > 1) {
                do {
                    nextIdx = Math.floor(Math.random() * this.playlistTracks.length);
                } while (nextIdx === this.currentIndex);
            } else {
                nextIdx = 0;
            }
            this.currentIndex = nextIdx;
        } else {
            this.currentIndex = (this.currentIndex + 1) % this.playlistTracks.length;
        }

        this.currentTrack = this.playlistTracks[this.currentIndex];
        this.loadCurrentTrack();
        this.play();
    }

    prev() {
        const curTime = this.getCurrentTrack().sourceType === 'synth' 
            ? this.synthEngine.currentTime 
            : this.audioEl.currentTime;

        // If played more than 3 seconds, replay from start of track
        if (curTime > 3) {
            this.seek(0);
            return;
        }

        if (this.playlistTracks.length === 0) return;

        this.currentIndex = (this.currentIndex - 1 + this.playlistTracks.length) % this.playlistTracks.length;
        this.currentTrack = this.playlistTracks[this.currentIndex];
        this.loadCurrentTrack();
        this.play();
    }

    seek(seconds) {
        const track = this.getCurrentTrack();
        const duration = track.duration || 180;
        const targetSeconds = Math.max(0, Math.min(duration, seconds));

        if (track.sourceType === 'synth') {
            this.synthEngine.seek(targetSeconds);
        } else {
            this.audioEl.currentTime = targetSeconds;
        }

        if (this.onTimeUpdate) {
            this.onTimeUpdate(targetSeconds, duration);
        }
    }

    seekPercent(percent) {
        const track = this.getCurrentTrack();
        const duration = track.duration || 180;
        const targetSeconds = (percent / 100) * duration;
        this.seek(targetSeconds);
    }

    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, value));
        if (this.gainNode && this.audioCtx) {
            this.gainNode.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.audioCtx.currentTime);
        }
        this.audioEl.volume = this.isMuted ? 0 : this.volume;
        if (this.onVolumeChange) {
            this.onVolumeChange(this.volume, this.isMuted);
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        this.setVolume(this.volume);
    }

    toggleShuffle() {
        this.isShuffle = !this.isShuffle;
        if (this.onModeChange) {
            this.onModeChange({ isShuffle: this.isShuffle, repeatMode: this.repeatMode });
        }
        return this.isShuffle;
    }

    toggleRepeat() {
        if (this.repeatMode === 'all') {
            this.repeatMode = 'one';
        } else if (this.repeatMode === 'one') {
            this.repeatMode = 'off';
        } else {
            this.repeatMode = 'all';
        }

        if (this.onModeChange) {
            this.onModeChange({ isShuffle: this.isShuffle, repeatMode: this.repeatMode });
        }
        return this.repeatMode;
    }

    setEqualizer(bassGain, midGain, trebleGain) {
        this.initAudioContext();
        if (this.eqBass) this.eqBass.gain.setTargetAtTime(bassGain, this.audioCtx.currentTime, 0.05);
        if (this.eqMid) this.eqMid.gain.setTargetAtTime(midGain, this.audioCtx.currentTime, 0.05);
        if (this.eqTreble) this.eqTreble.gain.setTargetAtTime(trebleGain, this.audioCtx.currentTime, 0.05);
    }

    handleTrackEnded() {
        if (this.repeatMode === 'one') {
            this.seek(0);
            this.play();
        } else if (this.repeatMode === 'all' || this.customQueue.length > 0) {
            this.next();
        } else {
            // 'off'
            if (this.currentIndex < this.playlistTracks.length - 1) {
                this.next();
            } else {
                this.pause();
                this.seek(0);
            }
        }
    }
}

window.PlayerController = PlayerController;
