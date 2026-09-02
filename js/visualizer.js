/**
 * Spotify Canvas Audio Visualizer
 * Real-time reactive spectrum visualizer supporting Neon Bars, Radial Spectrum, and Smooth Waveform.
 */
class AudioVisualizer {
    constructor(canvasElement) {
        this.canvas = canvasElement;
        if (!this.canvas) return;
        this.ctx = canvasElement.getContext('2d');
        this.analyser = null;
        this.animationId = null;
        this.mode = 'bars'; // 'bars', 'circular', 'wave'
        this.primaryColor = '#1ed760';
        this.secondaryColor = '#06b6d4';
        this.isRunning = false;

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    setColors(primary, secondary) {
        this.primaryColor = primary || '#1ed760';
        this.secondaryColor = secondary || '#06b6d4';
    }

    setMode(mode) {
        if (['bars', 'circular', 'wave'].includes(mode)) {
            this.mode = mode;
        }
    }

    resize() {
        if (!this.canvas) return;
        const rect = this.canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = (rect.width || 400) * dpr;
        this.canvas.height = (rect.height || 160) * dpr;
        if (this.ctx) {
            this.ctx.scale(dpr, dpr);
        }
        this.displayWidth = rect.width || 400;
        this.displayHeight = rect.height || 160;
    }

    connectAnalyser(analyserNode) {
        this.analyser = analyserNode;
        this.analyser.fftSize = 256;
        this.bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(this.bufferLength);
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.renderLoop();
    }

    stop() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        this.clear();
    }

    clear() {
        if (!this.ctx) return;
        this.ctx.clearRect(0, 0, this.displayWidth, this.displayHeight);
    }

    renderLoop() {
        if (!this.isRunning) return;

        this.animationId = requestAnimationFrame(() => this.renderLoop());

        if (!this.analyser) {
            this.drawIdleState();
            return;
        }

        this.analyser.getByteFrequencyData(this.dataArray);
        this.ctx.clearRect(0, 0, this.displayWidth, this.displayHeight);

        switch (this.mode) {
            case 'circular':
                this.drawCircularSpectrum();
                break;
            case 'wave':
                this.drawWaveform();
                break;
            case 'bars':
            default:
                this.drawNeonBars();
                break;
        }
    }

    drawIdleState() {
        this.ctx.clearRect(0, 0, this.displayWidth, this.displayHeight);
        const w = this.displayWidth;
        const h = this.displayHeight;
        const time = Date.now() * 0.002;

        this.ctx.beginPath();
        this.ctx.strokeStyle = this.primaryColor + '55';
        this.ctx.lineWidth = 2;

        for (let x = 0; x < w; x += 4) {
            const y = h / 2 + Math.sin(x * 0.02 + time) * 8;
            if (x === 0) this.ctx.moveTo(x, y);
            else this.ctx.lineTo(x, y);
        }
        this.ctx.stroke();
    }

    drawNeonBars() {
        const w = this.displayWidth;
        const h = this.displayHeight;
        const count = 42;
        const barWidth = Math.max(3, (w / count) - 4);

        const gradient = this.ctx.createLinearGradient(0, h, 0, 0);
        gradient.addColorStop(0, this.primaryColor);
        gradient.addColorStop(0.7, this.secondaryColor);
        gradient.addColorStop(1, '#ffffff');

        for (let i = 0; i < count; i++) {
            const sampleIdx = Math.floor(i * (this.bufferLength / count) * 0.7);
            const value = this.dataArray[sampleIdx] || 0;
            const barHeight = Math.max(3, (value / 255) * h * 0.9);
            const x = i * (barWidth + 4);
            const y = h - barHeight;

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            if (this.ctx.roundRect) {
                this.ctx.roundRect(x, y, barWidth, barHeight, [3, 3, 0, 0]);
            } else {
                this.ctx.rect(x, y, barWidth, barHeight);
            }
            this.ctx.fill();

            // Highlight top cap
            this.ctx.fillStyle = '#ffffff';
            this.ctx.fillRect(x, y, barWidth, 1.5);
        }
    }

    drawCircularSpectrum() {
        const w = this.displayWidth;
        const h = this.displayHeight;
        const centerX = w / 2;
        const centerY = h / 2;
        const radius = Math.min(centerX, centerY) * 0.45;
        const bars = 56;

        for (let i = 0; i < bars; i++) {
            const sampleIdx = Math.floor(i * (this.bufferLength / bars) * 0.7);
            const val = this.dataArray[sampleIdx] || 0;
            const barLen = (val / 255) * (radius * 0.85);
            const angle = (i / bars) * Math.PI * 2;

            const xStart = centerX + Math.cos(angle) * radius;
            const yStart = centerY + Math.sin(angle) * radius;
            const xEnd = centerX + Math.cos(angle) * (radius + barLen);
            const yEnd = centerY + Math.sin(angle) * (radius + barLen);

            this.ctx.beginPath();
            this.ctx.strokeStyle = i % 2 === 0 ? this.primaryColor : this.secondaryColor;
            this.ctx.lineWidth = 2.5;
            this.ctx.lineCap = 'round';
            this.ctx.moveTo(xStart, yStart);
            this.ctx.lineTo(xEnd, yEnd);
            this.ctx.stroke();
        }

        // Core glow
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius - 4, 0, Math.PI * 2);
        this.ctx.strokeStyle = this.primaryColor + '66';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    drawWaveform() {
        const w = this.displayWidth;
        const h = this.displayHeight;

        const timeData = new Uint8Array(this.bufferLength);
        this.analyser.getByteTimeDomainData(timeData);

        this.ctx.beginPath();
        this.ctx.lineWidth = 2.5;
        this.ctx.strokeStyle = this.primaryColor;
        this.ctx.shadowColor = this.secondaryColor;
        this.ctx.shadowBlur = 8;

        const sliceWidth = w / this.bufferLength;
        let x = 0;

        for (let i = 0; i < this.bufferLength; i++) {
            const v = timeData[i] / 128.0;
            const y = (v * h) / 2;

            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
            x += sliceWidth;
        }

        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
    }
}

window.AudioVisualizer = AudioVisualizer;
