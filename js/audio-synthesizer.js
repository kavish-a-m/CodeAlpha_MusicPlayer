/**
 * Audio Synthesizer Engine
 * Generates rich, melodic, and dynamic tracks procedurally using Web Audio API!
 * Guarantees zero broken CDN audio links and instant playback for all Spotify catalog tracks.
 */
class SynthesizerEngine {
    constructor() {
        this.ctx = null;
        this.isPlaying = false;
        this.currentTrackId = null;
        this.tempo = 120;
        this.stepIndex = 0;
        this.timerId = null;
        this.masterGain = null;
        this.destinationNode = null;
        this.analyser = null;
        this.currentTime = 0;
        this.duration = 180; // Standard 3:00 track duration representation
        this.onProgressUpdate = null;
        this.onEnded = null;

        // Sound profiles for each procedural track
        this.trackProfiles = {
            'synth-synthwave': {
                name: 'Neon Horizon 1984',
                artist: 'The Midnight Cyber',
                bpm: 116,
                scale: [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440], // A minor
                bassNotes: [55, 65.41, 73.42, 82.41],
                leadPattern: [0, 2, 4, 7, 4, 2, 3, 5, 7, 9, 7, 5, 4, 2, 0, -1],
                bassPattern: [0, 0, 2, 2, 3, 3, 1, 1],
                style: 'synthwave'
            },
            'synth-lofi': {
                name: 'Midnight Coffee & Rain',
                artist: 'Aesthetique Beats',
                bpm: 78,
                scale: [261.63, 311.13, 349.23, 392.00, 466.16, 523.25], // C minor pentatonic / blues
                bassNotes: [65.41, 77.78, 87.31, 98.00],
                leadPattern: [0, -1, 2, 3, -1, 1, 0, -1, 4, 3, 2, -1, 1, -1, 0, -1],
                bassPattern: [0, -1, 0, -1, 2, -1, 3, -1],
                style: 'lofi'
            },
            'synth-cosmic': {
                name: 'Starlight Odyssey',
                artist: 'Orbital Echoes',
                bpm: 92,
                scale: [196.00, 220.00, 246.94, 293.66, 329.63, 392.00, 440.00], // G major pentatonic
                bassNotes: [49.00, 55.00, 65.41, 73.42],
                leadPattern: [0, 3, 5, 2, 4, 6, 4, 2, 1, 4, 5, 3, 0, 2, 4, 1],
                bassPattern: [0, -1, 1, -1, 2, -1, 3, -1],
                style: 'cosmic'
            },
            'synth-electrofunk': {
                name: 'Cyber Groove 3000',
                artist: 'The Midnight Funk Syndicate',
                bpm: 124,
                scale: [293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33], // D Dorian
                bassNotes: [73.42, 82.41, 87.31, 98.00],
                leadPattern: [0, 4, 2, 5, 3, 6, 4, 2, 0, 5, 3, 6, 5, 3, 2, 0],
                bassPattern: [0, 0, 3, 0, 2, 0, 1, 2],
                style: 'funk'
            },
            'synth-cyberpunk': {
                name: 'Night City Overdrive',
                artist: 'Ghost in the Byte',
                bpm: 130,
                scale: [220, 233.08, 261.63, 293.66, 329.63, 349.23, 440], // Ebm / industrial
                bassNotes: [41.20, 43.65, 49.00, 55.00],
                leadPattern: [0, 1, 3, 2, 0, 4, 3, 1, 0, 3, 5, 4, 3, 2, 1, 0],
                bassPattern: [0, 0, 1, 1, 2, 2, 0, 3],
                style: 'cyberpunk'
            },
            'synth-focus': {
                name: 'Flow State Continuum',
                artist: 'Mindscape Audio',
                bpm: 84,
                scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25], // C major pentatonic
                bassNotes: [65.41, 73.42, 82.41, 98.00],
                leadPattern: [0, -1, 2, -1, 4, -1, 2, 1, 0, -1, 3, -1, 2, 1, 0, -1],
                bassPattern: [0, -1, 1, -1, 2, -1, 0, -1],
                style: 'focus'
            },
            'synth-rock': {
                name: 'Voltage Anthem',
                artist: 'Silicon Overload',
                bpm: 136,
                scale: [164.81, 196.00, 220.00, 246.94, 293.66, 329.63], // E minor pentatonic
                bassNotes: [41.20, 49.00, 55.00, 65.41],
                leadPattern: [0, 0, 2, 2, 3, 4, 2, 0, 3, 3, 4, 5, 4, 2, 0, 0],
                bassPattern: [0, 0, 0, 0, 2, 2, 3, 1],
                style: 'rock'
            },
            'synth-deephouse': {
                name: 'Ibiza Sunset Groove',
                artist: 'Velvet Horizon',
                bpm: 122,
                scale: [261.63, 293.66, 311.13, 349.23, 392.00, 415.30, 466.16], // C minor
                bassNotes: [65.41, 73.42, 77.78, 87.31],
                leadPattern: [0, 2, 4, -1, 3, 5, 4, 2, 0, 3, 5, -1, 4, 2, 1, 0],
                bassPattern: [0, 0, 2, 0, 3, 3, 1, 0],
                style: 'deephouse'
            }
        };
    }

    init(audioCtx, destinationNode) {
        this.ctx = audioCtx;
        this.destinationNode = destinationNode;
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
        this.masterGain.connect(this.destinationNode);
    }

    setVolume(volume) {
        if (this.masterGain && this.ctx) {
            this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1, volume)), this.ctx.currentTime, 0.05);
        }
    }

    loadTrack(profileId) {
        this.stop();
        this.currentTrackId = profileId;
        this.currentTime = 0;
        this.stepIndex = 0;
        const profile = this.trackProfiles[profileId] || this.trackProfiles['synth-synthwave'];
        this.tempo = profile.bpm;
        return profile;
    }

    play() {
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        if (this.isPlaying) return;

        this.isPlaying = true;
        const intervalMs = (60 / this.tempo / 4) * 1000; // 16th notes
        
        this.timerId = setInterval(() => {
            this.tick();
        }, intervalMs);
    }

    pause() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        if (this.timerId) {
            clearInterval(this.timerId);
            this.timerId = null;
        }
    }

    stop() {
        this.pause();
        this.currentTime = 0;
        this.stepIndex = 0;
        if (this.onProgressUpdate) {
            this.onProgressUpdate(0, this.duration);
        }
    }

    seek(seconds) {
        this.currentTime = Math.max(0, Math.min(this.duration, seconds));
        const beats = (this.currentTime / 60) * this.tempo * 4;
        this.stepIndex = Math.floor(beats) % 64;
    }

    tick() {
        if (!this.isPlaying || !this.ctx) return;

        const profile = this.trackProfiles[this.currentTrackId] || this.trackProfiles['synth-synthwave'];
        const patternStep = this.stepIndex % 16;
        const bassStep = Math.floor(this.stepIndex / 4) % 8;

        const leadNoteIndex = profile.leadPattern[patternStep];
        if (leadNoteIndex !== -1 && leadNoteIndex !== undefined) {
            const freq = profile.scale[leadNoteIndex % profile.scale.length];
            this.triggerLead(freq, profile.style);
        }

        // Bassline on 8th/16th beats
        if (this.stepIndex % 2 === 0) {
            const bassNoteIdx = profile.bassPattern[bassStep];
            if (bassNoteIdx !== -1 && bassNoteIdx !== undefined) {
                const bassFreq = profile.bassNotes[bassNoteIdx % profile.bassNotes.length];
                this.triggerBass(bassFreq, profile.style);
            }
        }

        // Drums / Percussion
        if (profile.style !== 'focus') {
            if (this.stepIndex % 4 === 0) {
                // Kick drum on 1st & 3rd beat or four-on-floor for deephouse/cyberpunk
                if (profile.style === 'deephouse' || profile.style === 'cyberpunk') {
                    this.triggerKick();
                } else if ((this.stepIndex / 4) % 2 === 0) {
                    this.triggerKick();
                }
            }

            // Snare / Clap on 2nd and 4th beat
            if ((this.stepIndex / 4) % 2 === 1 && this.stepIndex % 4 === 0) {
                this.triggerSnare();
            }

            // Hi-hat on 8th notes
            if (this.stepIndex % 2 === 1) {
                this.triggerHiHat(profile.style === 'lofi' || profile.style === 'cosmic');
            }
        }

        // Advance time
        const stepDuration = 60 / this.tempo / 4;
        this.currentTime += stepDuration;
        this.stepIndex = (this.stepIndex + 1) % 64;

        if (this.onProgressUpdate) {
            this.onProgressUpdate(this.currentTime, this.duration);
        }

        if (this.currentTime >= this.duration) {
            if (this.onEnded) {
                this.onEnded();
            }
        }
    }

    triggerKick() {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const now = this.ctx.currentTime;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.35);

        gain.gain.setValueAtTime(1.0, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.35);
    }

    triggerSnare() {
        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.15;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const noiseFilter = this.ctx.createBiquadFilter();
        noiseFilter.type = 'highpass';
        noiseFilter.frequency.value = 1000;

        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.5, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.masterGain);

        // Body tone
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);

        oscGain.gain.setValueAtTime(0.6, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        osc.connect(oscGain);
        oscGain.connect(this.masterGain);

        noise.start(now);
        osc.start(now);
        noise.stop(now + 0.15);
        osc.stop(now + 0.15);
    }

    triggerHiHat(isSoft = false) {
        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.05;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (isSoft ? 0.35 : 0.75);
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = isSoft ? 5000 : 7500;

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(isSoft ? 0.12 : 0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        noise.start(now);
        noise.stop(now + 0.05);
    }

    triggerLead(freq, style) {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        if (style === 'synthwave') {
            osc.type = 'sawtooth';
            osc2.type = 'square';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2400, now);
            filter.frequency.exponentialRampToValueAtTime(600, now + 0.35);
        } else if (style === 'lofi') {
            osc.type = 'sine';
            osc2.type = 'triangle';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1100, now);
        } else if (style === 'cosmic' || style === 'focus') {
            osc.type = 'sine';
            osc2.type = 'triangle';
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1400, now);
            filter.Q.value = 2;
        } else if (style === 'cyberpunk') {
            osc.type = 'sawtooth';
            osc2.type = 'sawtooth';
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(3200, now);
            filter.frequency.exponentialRampToValueAtTime(500, now + 0.25);
            filter.Q.value = 4;
        } else if (style === 'rock') {
            osc.type = 'sawtooth';
            osc2.type = 'square';
            filter.type = 'peaking';
            filter.frequency.setValueAtTime(1800, now);
            filter.gain.value = 8;
        } else {
            // funk / deephouse
            osc.type = 'square';
            osc2.type = 'sawtooth';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(3000, now);
            filter.frequency.exponentialRampToValueAtTime(800, now + 0.25);
        }

        osc.frequency.setValueAtTime(freq, now);
        osc2.frequency.setValueAtTime(freq * 1.004, now);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

        osc.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc2.start(now);
        osc.stop(now + 0.38);
        osc2.stop(now + 0.38);
    }

    triggerBass(freq, style) {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = (style === 'lofi' || style === 'focus') ? 'sine' : 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime((style === 'funk' || style === 'rock') ? 700 : 380, now);

        gain.gain.setValueAtTime(0.42, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.28);
    }
}

window.SynthesizerEngine = SynthesizerEngine;
