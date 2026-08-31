/**
 * Playlist Model and Default Tracks Management
 */
const DEFAULT_TRACKS = [
    {
        id: 'synth-synthwave',
        title: 'Neon Horizon 1984',
        artist: 'CodeAlpha Synth Collective',
        album: 'Synthwave Dreams',
        duration: 180,
        cover: 'assets/images/synthwave.jpg',
        sourceType: 'synth',
        colorTheme: '#8b5cf6', // Electric Purple
        secondaryTheme: '#06b6d4' // Neon Cyan
    },
    {
        id: 'synth-lofi',
        title: 'Midnight Coffee & Rain',
        artist: 'Aesthetique Beats',
        album: 'Rainy Night Echoes',
        duration: 180,
        cover: 'assets/images/lofi.jpg',
        sourceType: 'synth',
        colorTheme: '#f59e0b', // Warm Amber
        secondaryTheme: '#ec4899' // Rose Pink
    },
    {
        id: 'synth-cosmic',
        title: 'Starlight Odyssey',
        artist: 'Orbital Echoes',
        album: 'Celestial Harmony',
        duration: 180,
        cover: 'assets/images/cosmic.jpg',
        sourceType: 'synth',
        colorTheme: '#06b6d4', // Cyan
        secondaryTheme: '#a855f7' // Deep Violet
    },
    {
        id: 'synth-electrofunk',
        title: 'Cyber Groove 3000',
        artist: 'The Midnight Funk Syndicate',
        album: 'Neon Groove Trax',
        duration: 180,
        cover: 'assets/images/electrofunk.jpg',
        sourceType: 'synth',
        colorTheme: '#ec4899', // Hot Pink
        secondaryTheme: '#eab308' // Electric Gold
    }
];

class PlaylistManager {
    constructor() {
        this.tracks = [];
        this.currentIndex = 0;
        this.favorites = new Set(JSON.parse(localStorage.getItem('alpha_music_favorites') || '[]'));
        this.init();
    }

    init() {
        this.tracks = [...DEFAULT_TRACKS];
    }

    getAllTracks() {
        return this.tracks;
    }

    getCurrentTrack() {
        return this.tracks[this.currentIndex] || this.tracks[0];
    }

    setCurrentIndex(index) {
        if (index >= 0 && index < this.tracks.length) {
            this.currentIndex = index;
        }
    }

    getNextIndex(isShuffle = false) {
        if (this.tracks.length <= 1) return 0;
        if (isShuffle) {
            let next;
            do {
                next = Math.floor(Math.random() * this.tracks.length);
            } while (next === this.currentIndex);
            return next;
        }
        return (this.currentIndex + 1) % this.tracks.length;
    }

    getPrevIndex() {
        if (this.tracks.length <= 1) return 0;
        return (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
    }

    addLocalTrack(file) {
        const url = URL.createObjectURL(file);
        const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
        
        // Parse Title - Artist if present in file name
        let title = nameWithoutExt;
        let artist = "Local Artist";
        if (nameWithoutExt.includes("-")) {
            const parts = nameWithoutExt.split("-");
            artist = parts[0].trim();
            title = parts.slice(1).join("-").trim();
        }

        const newTrack = {
            id: 'local-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
            title: title,
            artist: artist,
            album: 'Local Library',
            duration: 0, // Will update when audio metadata loads
            cover: 'assets/images/synthwave.jpg',
            sourceType: 'file',
            fileUrl: url,
            colorTheme: '#3b82f6',
            secondaryTheme: '#10b981'
        };

        this.tracks.push(newTrack);
        return newTrack;
    }

    toggleFavorite(trackId) {
        if (this.favorites.has(trackId)) {
            this.favorites.delete(trackId);
        } else {
            this.favorites.add(trackId);
        }
        localStorage.setItem('alpha_music_favorites', JSON.stringify([...this.favorites]));
        return this.isFavorite(trackId);
    }

    isFavorite(trackId) {
        return this.favorites.has(trackId);
    }

    searchTracks(query) {
        const q = query.toLowerCase().trim();
        if (!q) return this.tracks;
        return this.tracks.filter(t => 
            t.title.toLowerCase().includes(q) || 
            t.artist.toLowerCase().includes(q) || 
            t.album.toLowerCase().includes(q)
        );
    }
}

window.PlaylistManager = PlaylistManager;
window.DEFAULT_TRACKS = DEFAULT_TRACKS;
