/**
 * Spotify Web Player Replica - Master Music Catalog & Data Models
 * User-Driven Audio Library: Clean slate ready for user audio file uploads & playlist creation.
 */

const SPOTIFY_CATEGORIES = [
    { id: 'custom', name: 'My Uploads', color: '#1ed760', icon: '🎵' },
    { id: 'pop', name: 'Pop', color: '#1e3264', icon: '🎤' },
    { id: 'hiphop', name: 'Hip-Hop', color: '#ba5d07', icon: '🎧' },
    { id: 'electronic', name: 'Electronic / Dance', color: '#8c1932', icon: '⚡' },
    { id: 'synthwave', name: 'Synthwave / 80s', color: '#8b5cf6', icon: '🌆' },
    { id: 'lofi', name: 'Chill & Lo-Fi', color: '#d84000', icon: '☕' },
    { id: 'rock', name: 'Rock & Alternative', color: '#e91429', icon: '🎸' },
    { id: 'focus', name: 'Focus & Study', color: '#503750', icon: '🧠' }
];

const SPOTIFY_TRACKS = [];

const SPOTIFY_PLAYLISTS = [
    {
        id: 'user-library',
        title: 'My Music Library',
        description: 'Your uploaded and imported audio collection.',
        cover: 'assets/images/synthwave.jpg',
        colorTheme: '#1ed760',
        secondaryTheme: '#121212',
        likesCount: '0 songs',
        owner: 'You',
        isPinned: true,
        trackIds: []
    }
];

const SPOTIFY_ARTISTS = [];

/**
 * Spotify Data Store & Playlist Manager
 */
class SpotifyDataStore {
    constructor() {
        this.tracks = new Map();
        this.playlists = [];
        this.categories = SPOTIFY_CATEGORIES;
        this.artists = [];
        this.likedTracks = new Set();
        this.customPlaylists = [];
        this.localTracks = [];
        
        this.loadInitialData();
    }

    loadInitialData() {
        this.tracks = new Map();
        this.localTracks = [];

        const savedLiked = JSON.parse(localStorage.getItem('spotify_liked_songs') || '[]');
        this.likedTracks = new Set(savedLiked);

        const savedCustom = JSON.parse(localStorage.getItem('spotify_custom_playlists') || '[]');
        this.customPlaylists = savedCustom;

        this.playlists = [
            ...JSON.parse(JSON.stringify(SPOTIFY_PLAYLISTS)),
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
            const likedTrackIds = Array.from(this.likedTracks).filter(id => this.tracks.has(id));
            return {
                id: 'liked-songs',
                title: 'Liked Songs',
                description: 'Your personal collection of liked tracks.',
                cover: 'liked_songs_gradient',
                colorTheme: '#450af5',
                secondaryTheme: '#8e8ee5',
                likesCount: `${likedTrackIds.length} songs`,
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
        if (this.likedTracks.has(trackId)) {
            this.likedTracks.delete(trackId);
        } else {
            this.likedTracks.add(trackId);
        }
        localStorage.setItem('spotify_liked_songs', JSON.stringify([...this.likedTracks]));
        return this.isFavorite(trackId);
    }

    isFavorite(trackId) {
        return this.likedTracks.has(trackId);
    }

    getLikedTracks() {
        return Array.from(this.likedTracks).map(id => this.getTrack(id)).filter(Boolean);
    }

    createPlaylist(title, description = '') {
        const newId = 'playlist-' + Date.now();
        const colors = ['#1ed760', '#8b5cf6', '#ec4899', '#f59e0b', '#06b6d4', '#10b981'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        const newPlaylist = {
            id: newId,
            title: title.trim() || 'My Playlist #' + (this.playlists.length + 1),
            description: description || 'Created by you on Spotify Web Player.',
            cover: 'assets/images/synthwave.jpg',
            colorTheme: randomColor,
            secondaryTheme: '#121212',
            likesCount: '0 songs',
            owner: 'You',
            isPinned: false,
            trackIds: []
        };

        this.customPlaylists.push(newPlaylist);
        this.playlists.push(newPlaylist);
        this.saveCustomPlaylists();
        return newPlaylist;
    }

    saveCustomPlaylists() {
        localStorage.setItem('spotify_custom_playlists', JSON.stringify(this.customPlaylists));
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

        const id = 'track-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);
        const newTrack = {
            id: id,
            title: title,
            artist: artist,
            album: 'Local Files',
            duration: 180,
            cover: 'assets/images/lofi.jpg',
            sourceType: 'file',
            fileUrl: url,
            colorTheme: '#10b981',
            secondaryTheme: '#06b6d4',
            plays: 'Local Playback',
            releaseDate: new Date().getFullYear().toString(),
            lyrics: [
                { time: 0, text: "♪ Playing: " + title + " ♪" },
                { time: 10, text: "Artist: " + artist },
                { time: 20, text: "Enjoy your music in Spotify Web Player!" }
            ]
        };

        this.tracks.set(id, newTrack);
        this.localTracks.push(newTrack);

        const localPlaylist = this.playlists.find(p => p.id === 'user-library');
        if (localPlaylist) {
            localPlaylist.trackIds.push(id);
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
        this.likedTracks.delete(trackId);

        this.playlists.forEach(pl => {
            pl.trackIds = pl.trackIds.filter(id => id !== trackId);
        });

        this.saveCustomPlaylists();
        localStorage.setItem('spotify_liked_songs', JSON.stringify([...this.likedTracks]));
        return true;
    }

    resetAllData() {
        this.localTracks.forEach(track => {
            if (track.fileUrl && track.fileUrl.startsWith('blob:')) {
                try { URL.revokeObjectURL(track.fileUrl); } catch (e) {}
            }
        });

        localStorage.removeItem('spotify_liked_songs');
        localStorage.removeItem('spotify_custom_playlists');
        localStorage.removeItem('soundsphere_favs');
        localStorage.removeItem('soundsphere_custom_spaces');
        localStorage.removeItem('soundsphere_theme');

        this.tracks = new Map();
        this.likedTracks = new Set();
        this.customPlaylists = [];
        this.localTracks = [];
        this.playlists = JSON.parse(JSON.stringify(SPOTIFY_PLAYLISTS));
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

window.SpotifyDataStore = SpotifyDataStore;
window.SPOTIFY_CATEGORIES = SPOTIFY_CATEGORIES;
window.SPOTIFY_TRACKS = SPOTIFY_TRACKS;
window.SPOTIFY_PLAYLISTS = SPOTIFY_PLAYLISTS;
window.SPOTIFY_ARTISTS = SPOTIFY_ARTISTS;
