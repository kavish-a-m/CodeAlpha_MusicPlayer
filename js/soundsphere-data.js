/**
 * SoundSphere - Master Studio Music Catalog & Data Models
 * User-Driven Audio Library: Clean slate ready for user audio file uploads & playlist creation.
 */

const SOUNDSPHERE_CATEGORIES = [
    { id: 'custom', name: 'My Uploads', color: 'linear-gradient(135deg, #00ff87, #60efff)', icon: '🎵' },
    { id: 'synthwave', name: 'Cyber & Synthwave', color: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', icon: '🌆' },
    { id: 'lofi', name: 'Chill & Lo-Fi Lab', color: 'linear-gradient(135deg, #f59e0b, #ec4899)', icon: '☕' },
    { id: 'spatial', name: 'Spatial 3D Audio', color: 'linear-gradient(135deg, #00ff87, #60efff)', icon: '🎧' },
    { id: 'cyberpunk', name: 'Dark Electro & Cyber', color: 'linear-gradient(135deg, #06b6d4, #10b981)', icon: '⚡' },
    { id: 'ambient', name: 'Cosmic & Deep Space', color: 'linear-gradient(135deg, #6366f1, #06b6d4)', icon: '🌌' },
    { id: 'focus', name: 'Deep Flow & Code', color: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', icon: '🧠' },
    { id: 'rock', name: 'Voltage Rock Stage', color: 'linear-gradient(135deg, #ef4444, #f97316)', icon: '🎸' }
];

// No preloaded tracks by default - user adds their own audio files!
const SOUNDSPHERE_TRACKS = [];

const SOUNDSPHERE_PLAYLISTS = [
    {
        id: 'user-library',
        title: 'My Music Library',
        description: 'All audio tracks and songs imported into your SoundSphere studio.',
        cover: 'assets/images/synthwave.jpg',
        colorTheme: '#00ff87',
        secondaryTheme: '#60efff',
        likesCount: '0 tracks',
        owner: 'You',
        isPinned: true,
        trackIds: []
    }
];

const SOUNDSPHERE_ARTISTS = [];

/**
 * SoundSphere Data Store & Space Manager
 */
class SoundSphereDataStore {
    constructor() {
        this.tracks = new Map();
        this.playlists = [];
        this.categories = SOUNDSPHERE_CATEGORIES;
        this.artists = [];
        this.favorites = new Set();
        this.customPlaylists = [];
        this.localTracks = [];
        
        this.loadInitialData();
    }

    loadInitialData() {
        this.tracks = new Map();
        this.localTracks = [];

        // Load Favorites from localStorage
        const savedFavs = JSON.parse(localStorage.getItem('soundsphere_favs') || '[]');
        this.favorites = new Set(savedFavs);

        // Load Custom SoundSpaces from localStorage
        const savedCustom = JSON.parse(localStorage.getItem('soundsphere_custom_spaces') || '[]');
        this.customPlaylists = savedCustom;

        // Initialize playlists array
        this.playlists = [
            ...JSON.parse(JSON.stringify(SOUNDSPHERE_PLAYLISTS)),
            ...this.customPlaylists
        ];
    }

    getTrack(trackId) {
        return this.tracks.get(trackId) || null;
    }

    getAllTracks() {
        return Array.from(this.tracks.values());
    }

    getPlaylist(playlistId) {
        if (playlistId === 'liked-songs') {
            const likedTrackIds = Array.from(this.favorites).filter(id => this.tracks.has(id));
            return {
                id: 'liked-songs',
                title: 'Liked SoundSpace',
                description: 'Your personal collection of favorite audio tracks.',
                cover: 'liked_songs_gradient',
                colorTheme: '#00ff87',
                secondaryTheme: '#60efff',
                likesCount: `${likedTrackIds.length} audio tracks`,
                owner: 'You',
                isPinned: true,
                trackIds: likedTrackIds
            };
        }
        return this.playlists.find(p => p.id === playlistId) || this.playlists[0];
    }

    getPlaylistTracks(playlistId) {
        if (playlistId === 'user-library' || playlistId === 'top-hits') {
            return this.getAllTracks();
        }
        const playlist = this.getPlaylist(playlistId);
        if (!playlist) return [];
        return playlist.trackIds.map(id => this.getTrack(id)).filter(Boolean);
    }

    getAllPlaylists() {
        return this.playlists;
    }

    toggleFavorite(trackId) {
        if (this.favorites.has(trackId)) {
            this.favorites.delete(trackId);
        } else {
            this.favorites.add(trackId);
        }
        localStorage.setItem('soundsphere_favs', JSON.stringify([...this.favorites]));
        return this.isFavorite(trackId);
    }

    isFavorite(trackId) {
        return this.favorites.has(trackId);
    }

    getLikedTracks() {
        return Array.from(this.favorites).map(id => this.getTrack(id)).filter(Boolean);
    }

    createPlaylist(title, description = '') {
        const newId = 'space-' + Date.now();
        const colors = ['#00ff87', '#60efff', '#8b5cf6', '#ec4899', '#f59e0b', '#06b6d4'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        const newPlaylist = {
            id: newId,
            title: title.trim() || 'SoundSpace #' + (this.playlists.length + 1),
            description: description || 'Custom SoundSpace created on SoundSphere Studio.',
            cover: 'assets/images/synthwave.jpg',
            colorTheme: randomColor,
            secondaryTheme: '#050507',
            likesCount: '0 tracks',
            owner: 'You',
            isPinned: false,
            trackIds: []
        };

        this.customPlaylists.push(newPlaylist);
        this.playlists.push(newPlaylist);
        this.saveCustomPlaylists();
        return newPlaylist;
    }

    addTrackToPlaylist(playlistId, trackId) {
        const playlist = this.playlists.find(p => p.id === playlistId);
        if (playlist && !playlist.trackIds.includes(trackId)) {
            playlist.trackIds.push(trackId);
            this.saveCustomPlaylists();
            return true;
        }
        return false;
    }

    saveCustomPlaylists() {
        localStorage.setItem('soundsphere_custom_spaces', JSON.stringify(this.customPlaylists));
    }

    addLocalTrack(file) {
        const url = URL.createObjectURL(file);
        const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
        
        let title = nameWithoutExt;
        let artist = "User Upload";
        if (nameWithoutExt.includes("-")) {
            const parts = nameWithoutExt.split("-");
            artist = parts[0].trim();
            title = parts.slice(1).join("-").trim();
        }

        const covers = [
            'assets/images/synthwave.jpg',
            'assets/images/lofi.jpg',
            'assets/images/cosmic.jpg',
            'assets/images/electrofunk.jpg'
        ];
        const randomCover = covers[this.localTracks.length % covers.length];

        const id = 'track-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);
        const newTrack = {
            id: id,
            title: title,
            artist: artist,
            album: 'My Music Library',
            duration: 180,
            cover: randomCover,
            sourceType: 'file',
            fileUrl: url,
            colorTheme: '#00ff87',
            secondaryTheme: '#60efff',
            format: 'User Audio File (' + (file.type ? file.type.split('/')[1]?.toUpperCase() : 'AUDIO') + ')',
            bpm: 120,
            plays: 'Local Playback',
            lyrics: [
                { time: 0, text: "♪ Playing: " + title + " ♪" },
                { time: 10, text: "Artist: " + artist },
                { time: 25, text: "Enjoy your music in SoundSphere Studio!" }
            ]
        };

        this.tracks.set(id, newTrack);
        this.localTracks.push(newTrack);

        // Add to main library playlist
        const libraryPlaylist = this.playlists.find(p => p.id === 'user-library');
        if (libraryPlaylist) {
            libraryPlaylist.trackIds.push(id);
        }

        // Update artist if not present
        if (!this.artists.some(a => a.name.toLowerCase() === artist.toLowerCase())) {
            this.artists.push({
                id: 'artist-' + Date.now(),
                name: artist,
                monthlyListeners: 'Studio Library',
                headerImage: randomCover,
                bio: `Creator of tracks in your SoundSphere library.`
            });
        }

        return newTrack;
    }

    deleteTrack(trackId) {
        const track = this.tracks.get(trackId);
        if (!track) return false;

        if (track.fileUrl && track.fileUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(track.fileUrl); } catch (e) {}
        }

        this.tracks.delete(trackId);
        this.localTracks = this.localTracks.filter(t => t.id !== trackId);
        this.favorites.delete(trackId);

        this.playlists.forEach(pl => {
            pl.trackIds = pl.trackIds.filter(id => id !== trackId);
        });

        this.saveCustomPlaylists();
        localStorage.setItem('soundsphere_favs', JSON.stringify([...this.favorites]));
        return true;
    }

    resetAllData() {
        // Revoke any created blob URLs
        this.localTracks.forEach(track => {
            if (track.fileUrl && track.fileUrl.startsWith('blob:')) {
                try { URL.revokeObjectURL(track.fileUrl); } catch (e) {}
            }
        });

        // Clear local storage entries
        localStorage.removeItem('soundsphere_favs');
        localStorage.removeItem('soundsphere_custom_spaces');
        localStorage.removeItem('soundsphere_theme');
        localStorage.removeItem('spotify_liked_songs');
        localStorage.removeItem('spotify_custom_playlists');

        // Reset memory data structures
        this.tracks = new Map();
        this.favorites = new Set();
        this.customPlaylists = [];
        this.localTracks = [];
        this.playlists = JSON.parse(JSON.stringify(SOUNDSPHERE_PLAYLISTS));
        this.artists = [];

        return true;
    }

    search(query) {
        const q = query.toLowerCase().trim();
        if (!q) return { tracks: [], playlists: [], artists: [] };

        const matchedTracks = Array.from(this.tracks.values()).filter(t => 
            t.title.toLowerCase().includes(q) ||
            t.artist.toLowerCase().includes(q) ||
            t.album.toLowerCase().includes(q)
        );

        const matchedPlaylists = this.playlists.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );

        const matchedArtists = this.artists.filter(a =>
            a.name.toLowerCase().includes(q)
        );

        return {
            tracks: matchedTracks,
            playlists: matchedPlaylists,
            artists: matchedArtists
        };
    }
}

window.SoundSphereDataStore = SoundSphereDataStore;
window.SOUNDSPHERE_CATEGORIES = SOUNDSPHERE_CATEGORIES;
window.SOUNDSPHERE_TRACKS = SOUNDSPHERE_TRACKS;
window.SOUNDSPHERE_PLAYLISTS = SOUNDSPHERE_PLAYLISTS;
window.SOUNDSPHERE_ARTISTS = SOUNDSPHERE_ARTISTS;
