/**
 * Core Audio Player Controller
 * Coordinates HTML5 Audio, Web Audio API, Equalizer, Synthesizer, and Visualizer
 */
class PlayerController {
    constructor(playlistManager, visualizer) {
        this.playlist = playlistManager;
        this.visualizer = visualizer;
        
        // HTML5 Audio Element for local file playback
        this.audioEl = new Audio();
        this.audioEl.crossOrigin = 'anonymous';

        // Synthesizer Engine for procedural built-in music
        this.synthEngine = new SynthesizerEngine();

        // Web Audio Context & Graph
        this.audioCtx = null;
        this.analyserNode = null;
        this.sourceNode = null;
        this.gainNode = null;

        // Equalizer filters: Bass, Mid, Treble
        this.eqBass = null;
        this.eqMid = null;
        this.eqTreble = null;

        // State flags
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

        this.setupAudioListeners();
    }

    initAudioContext() {
        if (this.audioCtx) return;

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContextClass();

        // Analyser Node for visualizer
        this.analyserNode = this.audioCtx.createAnalyser();
        this.analyserNode.fftSize = 256;
        this.analyserNode.smoothingTimeConstant = 0.8;

        // Equalizer Filters (3-band graphic equalizer)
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

        // Connect Synth Engine to EQ input
        this.synthEngine.init(this.audioCtx, this.eqBass);
        this.synthEngine.onProgressUpdate = (current, total) => {
            if (this.getCurrentTrack().sourceType === 'synth') {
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
            console.warn("MediaElementSource connection info:", e);
        }

        // Connect Visualizer
        if (this.visualizer) {
            this.visualizer.connectAnalyser(this.analyserNode);
        }
    }

    setupAudioListeners() {
        this.audioEl.addEventListener('timeupdate', () => {
            if (this.getCurrentTrack().sourceType === 'file') {
                if (this.onTimeUpdate) {
                    this.onTimeUpdate(this.audioEl.currentTime, this.audioEl.duration || 0);
                }
            }
        });

        this.audioEl.addEventListener('ended', () => {
            this.handleTrackEnded();
        });

        this.audioEl.addEventListener('loadedmetadata', () => {
            const track = this.getCurrentTrack();
            if (track.sourceType === 'file') {
                track.duration = this.audioEl.duration;
                if (this.onTrackChange) this.onTrackChange(track);
            }
        });
    }

    getCurrentTrack() {
        return this.playlist.getCurrentTrack();
    }

    loadTrack(index) {
        this.playlist.setCurrentIndex(index);
        const track = this.getCurrentTrack();

        if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }

        if (track.sourceType === 'synth') {
            this.audioEl.pause();
            this.synthEngine.loadTrack(track.id);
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

        if (this.isPlaying) {
            this.play();
        } else {
            if (this.onTimeUpdate) this.onTimeUpdate(0, track.duration || 0);
        }
    }

    play() {
        this.initAudioContext();
        if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }

        const track = this.getCurrentTrack();
        this.isPlaying = true;

        if (track.sourceType === 'synth') {
            this.synthEngine.play();
        } else {
            this.audioEl.play().catch(err => {
                console.error("Audio playback error:", err);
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

        if (track.sourceType === 'synth') {
            this.synthEngine.pause();
        } else {
            this.audioEl.pause();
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
        const nextIdx = this.playlist.getNextIndex(this.isShuffle);
        this.loadTrack(nextIdx);
        this.play();
    }

    prev() {
        // If track played > 3 seconds, replay track, else go to previous
        const currentTime = this.getCurrentTrack().sourceType === 'synth' 
            ? this.synthEngine.currentTime 
            : this.audioEl.currentTime;

        if (currentTime > 3) {
            this.seek(0);
        } else {
            const prevIdx = this.playlist.getPrevIndex();
            this.loadTrack(prevIdx);
            this.play();
        }
    }

    seek(seconds) {
        const track = this.getCurrentTrack();
        if (track.sourceType === 'synth') {
            this.synthEngine.seek(seconds);
        } else {
            this.audioEl.currentTime = seconds;
        }
        if (this.onTimeUpdate) {
            this.onTimeUpdate(seconds, track.duration);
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

    setPlaybackRate(rate) {
        this.playbackRate = rate;
        this.audioEl.playbackRate = rate;
        if (this.getCurrentTrack().sourceType === 'synth') {
            const baseTempo = this.synthEngine.trackProfiles[this.getCurrentTrack().id]?.bpm || 120;
            this.synthEngine.tempo = baseTempo * rate;
        }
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
        } else if (this.repeatMode === 'all') {
            this.next();
        } else {
            // 'off'
            if (this.playlist.currentIndex < this.playlist.tracks.length - 1) {
                this.next();
            } else {
                this.pause();
                this.seek(0);
            }
        }
    }
}

window.PlayerController = PlayerController;
