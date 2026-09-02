/**
 * SoundSphere - Master Application Orchestrator
 * Single Page App (SPA) View Router, Studio Player UI Coordinator,
 * User-Driven Audio Library Engine, Dual Theme Engine,
 * Synced Lyrics, Discovery & Search Engine, 3-Band Equalizer.
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Core Models & Controllers
    const visualizerCanvas = document.getElementById('visualizerCanvas');
    const visualizer = new AudioVisualizer(visualizerCanvas);
    const dataStore = new SoundSphereDataStore();
    const player = new PlayerController(dataStore, visualizer);

    // 2. Query UI DOM Elements
    const elements = {
        // App & Navigation
        brandLogoHome: document.getElementById('brandLogoHome'),
        navBtnHome: document.getElementById('navBtnHome'),
        navBtnSearch: document.getElementById('navBtnSearch'),
        btnYourLibrary: document.getElementById('btnYourLibrary'),
        btnCreatePlaylist: document.getElementById('btnCreatePlaylist'),
        sidebarPlaylistList: document.getElementById('sidebarPlaylistList'),
        sidebarDropzone: document.getElementById('sidebarDropzone'),
        localFileInput: document.getElementById('localFileInput'),
        libraryChips: document.querySelectorAll('.library-chips .chip-btn'),

        // Top Navigation Bar
        topNavbar: document.getElementById('topNavbar'),
        btnNavBack: document.getElementById('btnNavBack'),
        btnNavForward: document.getElementById('btnNavForward'),
        globalSearchInput: document.getElementById('globalSearchInput'),
        searchClearBtn: document.getElementById('searchClearBtn'),
        btnTopImportAudio: document.getElementById('btnTopImportAudio'),
        btnShortcuts: document.getElementById('btnShortcuts'),
        btnUserProfile: document.getElementById('btnUserProfile'),
        btnThemeToggle: document.getElementById('btnThemeToggle'),
        themeIconSun: document.getElementById('themeIconSun'),
        themeIconMoon: document.getElementById('themeIconMoon'),
        themeLabel: document.getElementById('themeLabel'),
        headerGlow: document.getElementById('headerGlow'),
        viewScrollContainer: document.getElementById('viewScrollContainer'),

        // Views
        homeView: document.getElementById('homeView'),
        searchView: document.getElementById('searchView'),
        playlistView: document.getElementById('playlistView'),
        artistView: document.getElementById('artistView'),
        lyricsView: document.getElementById('lyricsView'),

        // Home View Sub-elements
        homeGreetingTitle: document.getElementById('homeGreetingTitle'),
        homeUploadCard: document.getElementById('homeUploadCard'),
        btnHomeBrowseAudio: document.getElementById('btnHomeBrowseAudio'),
        quickJumpGrid: document.getElementById('quickJumpGrid'),
        madeForYouGrid: document.getElementById('madeForYouGrid'),
        todayHitsGrid: document.getElementById('todayHitsGrid'),
        popularArtistsGrid: document.getElementById('popularArtistsGrid'),

        // Search View Sub-elements
        browseCategoriesContainer: document.getElementById('browseCategoriesContainer'),
        categoriesGrid: document.getElementById('categoriesGrid'),
        searchResultsContainer: document.getElementById('searchResultsContainer'),
        searchTopResult: document.getElementById('searchTopResult'),
        searchTopSongs: document.getElementById('searchTopSongs'),
        searchPlaylistsGrid: document.getElementById('searchPlaylistsGrid'),

        // Playlist View Sub-elements
        playlistHeroBanner: document.getElementById('playlistHeroBanner'),
        playlistHeroCoverWrap: document.getElementById('playlistHeroCoverWrap'),
        playlistHeroType: document.getElementById('playlistHeroType'),
        playlistHeroTitle: document.getElementById('playlistHeroTitle'),
        playlistHeroDesc: document.getElementById('playlistHeroDesc'),
        playlistHeroOwner: document.getElementById('playlistHeroOwner'),
        playlistHeroStats: document.getElementById('playlistHeroStats'),
        btnPlaylistPlayAll: document.getElementById('btnPlaylistPlayAll'),
        btnPlaylistLike: document.getElementById('btnPlaylistLike'),
        playlistTracksTableBody: document.getElementById('playlistTracksTableBody'),

        // Artist View Sub-elements
        artistHeroName: document.getElementById('artistHeroName'),
        artistHeroListeners: document.getElementById('artistHeroListeners'),
        btnArtistPlayAll: document.getElementById('btnArtistPlayAll'),
        artistTracksTableBody: document.getElementById('artistTracksTableBody'),

        // Lyrics & Visualizer
        lyricsContainer: document.getElementById('lyricsContainer'),
        btnVizBars: document.getElementById('btnVizBars'),
        btnVizCirc: document.getElementById('btnVizCirc'),
        btnVizWave: document.getElementById('btnVizWave'),

        // Right Studio Panel (Drawer)
        rightPanel: document.getElementById('rightPanel'),
        btnCloseRightPanel: document.getElementById('btnCloseRightPanel'),
        rightTrackArt: document.getElementById('rightTrackArt'),
        rightTrackTitle: document.getElementById('rightTrackTitle'),
        rightTrackArtist: document.getElementById('rightTrackArtist'),
        rightBtnLike: document.getElementById('rightBtnLike'),
        rightAboutArtistImg: document.getElementById('rightAboutArtistImg'),
        rightAboutArtistName: document.getElementById('rightAboutArtistName'),
        rightAboutArtistListeners: document.getElementById('rightAboutArtistListeners'),
        rightAboutArtistBio: document.getElementById('rightAboutArtistBio'),
        rightQueueList: document.getElementById('rightQueueList'),
        btnClearQueue: document.getElementById('btnClearQueue'),

        // 3-Band Equalizer in Right Drawer
        eqPresetChips: document.querySelectorAll('.eq-preset-chip'),
        eqBassSlider: document.getElementById('eqBassSlider'),
        eqMidSlider: document.getElementById('eqMidSlider'),
        eqTrebleSlider: document.getElementById('eqTrebleSlider'),
        eqBassVal: document.getElementById('eqBassVal'),
        eqMidVal: document.getElementById('eqMidVal'),
        eqTrebleVal: document.getElementById('eqTrebleVal'),

        // Floating Bottom Player Dock
        playerThumb: document.getElementById('playerThumb'),
        playerTitle: document.getElementById('playerTitle'),
        playerArtist: document.getElementById('playerArtist'),
        playerBtnHeart: document.getElementById('playerBtnHeart'),
        btnShuffle: document.getElementById('btnShuffle'),
        btnPrev: document.getElementById('btnPrev'),
        btnPlayPause: document.getElementById('btnPlayPause'),
        playPauseIcon: document.getElementById('playPauseIcon'),
        btnNext: document.getElementById('btnNext'),
        btnRepeat: document.getElementById('btnRepeat'),
        repeatIcon: document.getElementById('repeatIcon'),
        timeCurrent: document.getElementById('timeCurrent'),
        timeTotal: document.getElementById('timeTotal'),
        seekbarWrap: document.getElementById('seekbarWrap'),
        seekProgress: document.getElementById('seekProgress'),
        btnToggleLyrics: document.getElementById('btnToggleLyrics'),
        btnToggleQueue: document.getElementById('btnToggleQueue'),
        btnMute: document.getElementById('btnMute'),
        volumeIcon: document.getElementById('volumeIcon'),
        volumeWrap: document.getElementById('volumeWrap'),
        volumeProgress: document.getElementById('volumeProgress'),

        // Modals & Popups
        createPlaylistModal: document.getElementById('createPlaylistModal'),
        btnCloseCreatePlaylist: document.getElementById('btnCloseCreatePlaylist'),
        btnCancelCreatePlaylist: document.getElementById('btnCancelCreatePlaylist'),
        btnSaveCreatePlaylist: document.getElementById('btnSaveCreatePlaylist'),
        playlistNameInput: document.getElementById('playlistNameInput'),
        playlistDescInput: document.getElementById('playlistDescInput'),
        shortcutsModal: document.getElementById('shortcutsModal'),
        btnCloseShortcutsModal: document.getElementById('btnCloseShortcutsModal'),
        studioSettingsModal: document.getElementById('studioSettingsModal'),
        btnCloseSettingsModal: document.getElementById('btnCloseSettingsModal'),
        btnCloseSettingsAction: document.getElementById('btnCloseSettingsAction'),
        btnResetAllData: document.getElementById('btnResetAllData'),
        toastContainer: document.getElementById('toastContainer')
    };

    // Equalizer Presets Map (Bass, Mid, Treble)
    const EQ_PRESETS = {
        'flat': [0, 0, 0],
        'bass': [8, 0, -2],
        'vocal': [-2, 5, 2],
        'electronic': [6, 1, 5],
        'rock': [5, -2, 6]
    };

    // SPA State
    let currentView = 'home';
    let currentPlaylistContext = 'user-library';
    let viewHistory = ['home'];
    let historyIndex = 0;

    // Helper: Format seconds to M:SS
    function formatTime(seconds) {
        if (isNaN(seconds) || seconds < 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Helper: Show SoundSphere Toast Notification
    function showToast(message, icon = '⚡') {
        const toast = document.createElement('div');
        toast.className = 'soundsphere-toast';
        toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
        elements.toastContainer.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 20);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 2500);
    }

    // ==========================================================================
    // THEME ENGINE (Dark OLED & Pristine White Theme Toggle)
    // ==========================================================================
    function initTheme() {
        const savedTheme = localStorage.getItem('soundsphere_theme') || 'dark';
        setTheme(savedTheme, false);
    }

    function setTheme(theme, notify = true) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('soundsphere_theme', theme);

        if (theme === 'light') {
            if (elements.themeIconSun) elements.themeIconSun.style.display = 'block';
            if (elements.themeIconMoon) elements.themeIconMoon.style.display = 'none';
            if (elements.themeLabel) elements.themeLabel.textContent = 'Light';
            visualizer.setColors('#00b86b', '#0284c7');
            if (notify) showToast('Theme: Pristine Light Mode', '☀️');
        } else {
            if (elements.themeIconSun) elements.themeIconSun.style.display = 'none';
            if (elements.themeIconMoon) elements.themeIconMoon.style.display = 'block';
            if (elements.themeLabel) elements.themeLabel.textContent = 'Dark';
            visualizer.setColors('#00ff87', '#60efff');
            if (notify) showToast('Theme: Dark OLED Mode', '🌙');
        }

        const curTrack = player.getCurrentTrack();
        if (curTrack) {
            updateHeaderGlow(curTrack.colorTheme);
        }
    }

    if (elements.btnThemeToggle) {
        elements.btnThemeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(nextTheme, true);
        });
    }

    // Dynamic Time Greeting
    function updateGreeting() {
        const hour = new Date().getHours();
        let greeting = "SoundSphere Studio";
        if (hour < 12) {
            greeting = "SoundSphere Morning Flow";
        } else if (hour < 18) {
            greeting = "SoundSphere Studio Space";
        } else {
            greeting = "SoundSphere Nocturnal Lab";
        }
        elements.homeGreetingTitle.textContent = greeting;
    }

    // Update Top Dynamic Glow
    function updateHeaderGlow(colorHex) {
        if (elements.headerGlow) {
            const theme = document.documentElement.getAttribute('data-theme') || 'dark';
            if (theme === 'light') {
                elements.headerGlow.style.background = `radial-gradient(circle at 50% -20%, ${colorHex || '#00b86b'}25 0%, rgba(2, 132, 199, 0.08) 45%, transparent 75%)`;
            } else {
                elements.headerGlow.style.background = `radial-gradient(circle at 50% -20%, ${colorHex || '#00ff87'}44 0%, rgba(96, 239, 255, 0.12) 45%, transparent 75%)`;
            }
        }
    }

    // ==========================================================================
    // 3. SPA VIEW ROUTER
    // ==========================================================================
    function switchView(viewName, data = null, recordHistory = true) {
        currentView = viewName;

        // Hide all views
        [elements.homeView, elements.searchView, elements.playlistView, elements.artistView, elements.lyricsView].forEach(v => {
            if (v) v.style.display = 'none';
        });

        // Update nav buttons
        elements.navBtnHome.classList.toggle('active', viewName === 'home');
        elements.navBtnSearch.classList.toggle('active', viewName === 'search');
        elements.btnToggleLyrics.classList.toggle('active', viewName === 'lyrics');

        // Reset scroll position to top
        elements.viewScrollContainer.scrollTop = 0;

        if (viewName === 'home') {
            elements.homeView.style.display = 'block';
            updateHeaderGlow('#00ff87');
            renderHomeView();
        } else if (viewName === 'search') {
            elements.searchView.style.display = 'block';
            updateHeaderGlow('#60efff');
            renderSearchView();
        } else if (viewName === 'playlist') {
            elements.playlistView.style.display = 'block';
            const playlistId = data || 'user-library';
            currentPlaylistContext = playlistId;
            renderPlaylistView(playlistId);
        } else if (viewName === 'artist') {
            elements.artistView.style.display = 'block';
            renderArtistView(data);
        } else if (viewName === 'lyrics') {
            elements.lyricsView.style.display = 'block';
            const curTrack = player.getCurrentTrack();
            updateHeaderGlow(curTrack?.colorTheme || '#00ff87');
            renderLyricsView();
            visualizer.resize();
        }

        if (recordHistory) {
            viewHistory = viewHistory.slice(0, historyIndex + 1);
            viewHistory.push({ view: viewName, data: data });
            historyIndex = viewHistory.length - 1;
        }

        renderSidebarLibrary();
    }

    // History Navigation
    elements.btnNavBack.addEventListener('click', () => {
        if (historyIndex > 0) {
            historyIndex--;
            const item = viewHistory[historyIndex];
            if (item) switchView(item.view, item.data, false);
        }
    });

    elements.btnNavForward.addEventListener('click', () => {
        if (historyIndex < viewHistory.length - 1) {
            historyIndex++;
            const item = viewHistory[historyIndex];
            if (item) switchView(item.view, item.data, false);
        }
    });

    // ==========================================================================
    // 4. RENDER SIDEBAR SOUNDSPACES
    // ==========================================================================
    function renderSidebarLibrary(filterType = 'all') {
        elements.sidebarPlaylistList.innerHTML = '';

        // 1. Liked SoundSpace Item (Pinned)
        const likedTracks = dataStore.getLikedTracks();
        const isLikedActive = currentView === 'playlist' && currentPlaylistContext === 'liked-songs';

        if (filterType === 'all' || filterType === 'playlists') {
            const likedItem = document.createElement('div');
            likedItem.className = `library-item ${isLikedActive ? 'active' : ''}`;
            likedItem.innerHTML = `
                <div class="library-item-thumb-liked">
                    <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
                <div class="library-item-meta">
                    <div class="library-item-title">Liked SoundSpace</div>
                    <div class="library-item-subtitle">
                        <svg class="pin-icon" viewBox="0 0 24 24"><path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/></svg>
                        Space • ${likedTracks.length} tracks
                    </div>
                </div>
            `;
            likedItem.addEventListener('click', () => {
                switchView('playlist', 'liked-songs');
            });
            elements.sidebarPlaylistList.appendChild(likedItem);
        }

        // 2. User Playlists / SoundSpaces
        if (filterType === 'all' || filterType === 'playlists') {
            dataStore.getAllPlaylists().forEach(playlist => {
                const isActive = currentView === 'playlist' && currentPlaylistContext === playlist.id;
                const tracks = dataStore.getPlaylistTracks(playlist.id);
                const item = document.createElement('div');
                item.className = `library-item ${isActive ? 'active' : ''}`;
                item.innerHTML = `
                    <img src="${playlist.cover}" alt="${playlist.title}" class="library-item-thumb">
                    <div class="library-item-meta">
                        <div class="library-item-title">${playlist.title}</div>
                        <div class="library-item-subtitle">SoundSpace • ${tracks.length} tracks</div>
                    </div>
                `;
                item.addEventListener('click', () => {
                    switchView('playlist', playlist.id);
                });
                elements.sidebarPlaylistList.appendChild(item);
            });
        }

        // 3. Creators / Artists
        if (filterType === 'all' || filterType === 'artists') {
            if (dataStore.artists.length > 0) {
                dataStore.artists.forEach(artist => {
                    const isActive = currentView === 'artist' && currentPlaylistContext === artist.id;
                    const item = document.createElement('div');
                    item.className = `library-item ${isActive ? 'active' : ''}`;
                    item.innerHTML = `
                        <img src="${artist.headerImage}" alt="${artist.name}" class="library-item-thumb" style="border-radius: 9999px;">
                        <div class="library-item-meta">
                            <div class="library-item-title">${artist.name}</div>
                            <div class="library-item-subtitle">Creator</div>
                        </div>
                    `;
                    item.addEventListener('click', () => {
                        switchView('artist', artist.id);
                    });
                    elements.sidebarPlaylistList.appendChild(item);
                });
            }
        }
    }

    // ==========================================================================
    // 5. RENDER HOME STUDIO VIEW
    // ==========================================================================
    function renderHomeView() {
        updateGreeting();

        const allTracks = dataStore.getAllTracks();

        // 1. Render 6 Quick Jump SoundSpaces
        elements.quickJumpGrid.innerHTML = '';
        const quickItems = [
            { type: 'liked', id: 'liked-songs', title: 'Liked SoundSpace' },
            { type: 'playlist', id: 'user-library', title: "My Music Library", cover: 'assets/images/synthwave.jpg' }
        ];

        dataStore.customPlaylists.slice(0, 4).forEach(pl => {
            quickItems.push({ type: 'playlist', id: pl.id, title: pl.title, cover: pl.cover });
        });

        quickItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'quick-card';
            if (item.type === 'liked') {
                card.innerHTML = `
                    <div class="quick-card-thumb-liked">
                        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </div>
                    <div class="quick-card-title">${item.title}</div>
                    <button class="card-play-btn" title="Play SoundSpace">
                        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                `;
            } else {
                card.innerHTML = `
                    <img src="${item.cover}" alt="${item.title}" class="quick-card-thumb">
                    <div class="quick-card-title">${item.title}</div>
                    <button class="card-play-btn" title="Play SoundSpace">
                        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                `;
            }

            card.addEventListener('click', (e) => {
                if (e.target.closest('.card-play-btn')) {
                    e.stopPropagation();
                    const trks = dataStore.getPlaylistTracks(item.id);
                    if (trks.length > 0) {
                        player.playPlaylist(item.id, 0);
                        showToast(`Playing ${item.title}`, '▶️');
                    } else {
                        elements.localFileInput.click();
                    }
                } else {
                    switchView('playlist', item.id);
                }
            });

            elements.quickJumpGrid.appendChild(card);
        });

        // 2. Render "Featured SoundSpaces" Carousel
        elements.madeForYouGrid.innerHTML = '';
        dataStore.getAllPlaylists().forEach(playlist => {
            const tracks = dataStore.getPlaylistTracks(playlist.id);
            const card = createSoundSphereCard(playlist.title, `${tracks.length} tracks • ${playlist.owner}`, playlist.cover, () => {
                switchView('playlist', playlist.id);
            }, () => {
                if (tracks.length > 0) {
                    player.playPlaylist(playlist.id, 0);
                    showToast(`Playing ${playlist.title}`, '▶️');
                } else {
                    elements.localFileInput.click();
                }
            });
            elements.madeForYouGrid.appendChild(card);
        });

        // 3. Render "Master Audio Tracks"
        elements.todayHitsGrid.innerHTML = '';
        if (allTracks.length === 0) {
            elements.todayHitsGrid.innerHTML = `
                <div class="empty-state-wrap" style="grid-column: 1 / -1;">
                    <div class="empty-state-icon">🎧</div>
                    <div class="empty-state-title">No Audio Tracks in Library</div>
                    <div class="empty-state-desc">Click "Add Songs" above or drop audio files (.mp3, .wav, .flac) to build your studio library.</div>
                    <button class="btn-primary" onclick="document.getElementById('localFileInput').click()">
                        <span>+ Add Audio Files</span>
                    </button>
                </div>
            `;
        } else {
            allTracks.slice(0, 8).forEach(track => {
                const card = createSoundSphereCard(track.title, `${track.artist} • ${track.format || 'Audio Track'}`, track.cover, () => {
                    player.playTrack(track);
                }, () => {
                    player.playTrack(track);
                    showToast(`Playing ${track.title}`, '▶️');
                });
                elements.todayHitsGrid.appendChild(card);
            });
        }

        // 4. Render "Top Creators" Grid
        elements.popularArtistsGrid.innerHTML = '';
        if (dataStore.artists.length === 0) {
            elements.popularArtistsGrid.innerHTML = `
                <div style="color: var(--text-muted); font-size: 0.85rem; padding: 12px 0;">Artists will automatically populate from your imported song metadata.</div>
            `;
        } else {
            dataStore.artists.forEach(artist => {
                const card = createSoundSphereCard(artist.name, 'Artist / Creator', artist.headerImage, () => {
                    switchView('artist', artist.id);
                }, () => {
                    const artistTracks = allTracks.filter(t => t.artist.toLowerCase() === artist.name.toLowerCase());
                    if (artistTracks.length > 0) {
                        player.playTrack(artistTracks[0]);
                    }
                }, true);
                elements.popularArtistsGrid.appendChild(card);
            });
        }
    }

    // Helper: Create SoundSphere Card Component
    function createSoundSphereCard(title, desc, coverUrl, onClick, onPlayClick, isRound = false) {
        const card = document.createElement('div');
        card.className = 'soundsphere-card';
        card.innerHTML = `
            <div class="card-image-wrap ${isRound ? 'artist-round' : ''}">
                <img src="${coverUrl}" alt="${title}" class="card-image">
                <button class="card-play-btn" title="Play">
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </button>
            </div>
            <div class="card-title">${title}</div>
            <div class="card-desc">${desc}</div>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.closest('.card-play-btn')) {
                e.stopPropagation();
                if (onPlayClick) onPlayClick();
            } else {
                if (onClick) onClick();
            }
        });

        return card;
    }

    // ==========================================================================
    // 6. RENDER SEARCH / EXPLORE VIEW
    // ==========================================================================
    function renderSearchView() {
        const query = elements.globalSearchInput.value.trim();

        if (!query) {
            elements.browseCategoriesContainer.style.display = 'block';
            elements.searchResultsContainer.style.display = 'none';

            // Render category gradient tiles
            elements.categoriesGrid.innerHTML = '';
            dataStore.categories.forEach(cat => {
                const tile = document.createElement('div');
                tile.className = 'category-tile';
                tile.style.background = cat.color;
                tile.innerHTML = `
                    <div class="category-name">${cat.name}</div>
                    <div class="category-icon">${cat.icon}</div>
                `;
                tile.addEventListener('click', () => {
                    elements.globalSearchInput.value = cat.name;
                    renderSearchView();
                });
                elements.categoriesGrid.appendChild(tile);
            });
        } else {
            elements.browseCategoriesContainer.style.display = 'none';
            elements.searchResultsContainer.style.display = 'block';

            const results = dataStore.search(query);

            // Render Top Result Card
            if (results.tracks.length > 0) {
                const top = results.tracks[0];
                elements.searchTopResult.innerHTML = `
                    <h2 class="section-title" style="margin-bottom: 12px;">Top Result</h2>
                    <div class="top-result-card" id="topResultCard">
                        <img src="${top.cover}" alt="${top.title}" class="top-result-thumb">
                        <div class="top-result-title">${top.title}</div>
                        <div style="font-size: 0.88rem; color: var(--text-muted);">${top.artist} • ${top.format || 'Audio Track'}</div>
                        <span class="top-result-badge">Track</span>
                        <button class="card-play-btn" id="btnTopResultPlay">
                            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </button>
                    </div>
                `;

                document.getElementById('topResultCard').addEventListener('click', () => {
                    player.playTrack(top);
                });
            } else {
                elements.searchTopResult.innerHTML = `
                    <div style="color: var(--text-muted); padding: 24px 0;">No tracks or spaces found for "${query}"</div>
                `;
            }

            // Render Top Songs Table
            elements.searchTopSongs.innerHTML = `
                <h2 class="section-title" style="margin-bottom: 12px;">Matching Tracks</h2>
                <table class="track-table">
                    <tbody id="searchSongsTableBody"></tbody>
                </table>
            `;
            const tbody = document.getElementById('searchSongsTableBody');
            results.tracks.slice(0, 5).forEach((track, idx) => {
                const row = createTrackTableRow(track, idx + 1);
                tbody.appendChild(row);
            });

            // Render Matched Playlists
            elements.searchPlaylistsGrid.innerHTML = '';
            if (results.playlists.length > 0) {
                document.getElementById('searchMatchedPlaylistsSection').style.display = 'block';
                results.playlists.forEach(pl => {
                    const card = createSoundSphereCard(pl.title, pl.description, pl.cover, () => {
                        switchView('playlist', pl.id);
                    }, () => {
                        player.playPlaylist(pl.id, 0);
                    });
                    elements.searchPlaylistsGrid.appendChild(card);
                });
            } else {
                document.getElementById('searchMatchedPlaylistsSection').style.display = 'none';
            }
        }
    }

    // Search Input listeners
    elements.globalSearchInput.addEventListener('input', () => {
        elements.searchClearBtn.style.display = elements.globalSearchInput.value ? 'block' : 'none';
        if (currentView !== 'search') {
            switchView('search', null, false);
        } else {
            renderSearchView();
        }
    });

    elements.searchClearBtn.addEventListener('click', () => {
        elements.globalSearchInput.value = '';
        elements.searchClearBtn.style.display = 'none';
        renderSearchView();
    });

    // ==========================================================================
    // 7. RENDER SOUNDSPACE DETAIL VIEW
    // ==========================================================================
    function renderPlaylistView(playlistId) {
        const playlist = dataStore.getPlaylist(playlistId);
        if (!playlist) return;

        updateHeaderGlow(playlist.colorTheme || '#00ff87');

        elements.playlistHeroTitle.textContent = playlist.title;
        elements.playlistHeroDesc.textContent = playlist.description;
        elements.playlistHeroOwner.textContent = playlist.owner;

        if (playlist.id === 'liked-songs') {
            elements.playlistHeroCoverWrap.innerHTML = `
                <div class="playlist-cover-large-liked">
                    <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
            `;
            elements.playlistHeroType.textContent = 'SOUNDSPACE';
        } else {
            elements.playlistHeroCoverWrap.innerHTML = `
                <img src="${playlist.cover}" alt="${playlist.title}" class="playlist-cover-large">
            `;
            elements.playlistHeroType.textContent = 'SOUNDSPACE';
        }

        const tracks = dataStore.getPlaylistTracks(playlistId);
        const totalSecs = tracks.reduce((acc, t) => acc + (t.duration || 180), 0);
        const totalMins = Math.floor(totalSecs / 60);
        elements.playlistHeroStats.textContent = `${tracks.length} tracks, ${totalMins} min`;

        elements.playlistTracksTableBody.innerHTML = '';
        if (tracks.length === 0) {
            elements.playlistTracksTableBody.innerHTML = `
                <tr>
                    <td colspan="6">
                        <div class="empty-state-wrap">
                            <div class="empty-state-icon">🎶</div>
                            <div class="empty-state-title">No Audio Tracks in this SoundSpace</div>
                            <div class="empty-state-desc">Drag and drop audio files anywhere on this page or click below to add your songs!</div>
                            <button class="btn-primary" onclick="document.getElementById('localFileInput').click()">
                                <span>+ Add Audio Files</span>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            tracks.forEach((track, idx) => {
                const row = createTrackTableRow(track, idx + 1, playlist.id);
                elements.playlistTracksTableBody.appendChild(row);
            });
        }

        elements.btnPlaylistPlayAll.onclick = () => {
            if (tracks.length > 0) {
                player.playPlaylist(playlist.id, 0);
                showToast(`Playing ${playlist.title}`, '▶️');
            } else {
                elements.localFileInput.click();
            }
        };
    }

    // Helper: Create Track Table Row Component
    function createTrackTableRow(track, indexNum, playlistId = null) {
        const curTrack = player.getCurrentTrack();
        const isActive = curTrack && curTrack.id === track.id;
        const isPlaying = isActive && player.isPlaying;
        const isFav = dataStore.isFavorite(track.id);

        const tr = document.createElement('tr');
        tr.className = `track-row ${isActive ? 'active' : ''} ${isPlaying ? 'playing' : ''}`;
        tr.innerHTML = `
            <td class="td-num">
                <span class="track-index-num">${indexNum}</span>
                <svg class="track-row-play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                <div class="playing-equalizer-bars">
                    <span></span><span></span><span></span>
                </div>
            </td>
            <td>
                <div class="td-title-cell">
                    <img src="${track.cover}" alt="${track.title}" class="track-row-thumb">
                    <div class="track-row-info">
                        <div class="track-row-title">${track.title}</div>
                        <div class="track-row-artist">${track.artist}</div>
                    </div>
                </div>
            </td>
            <td class="td-album">${track.album || 'My Library'}</td>
            <td class="td-format">${track.format || 'User Audio'}</td>
            <td style="text-align: right;">${formatTime(track.duration || 180)}</td>
            <td class="td-actions">
                <button class="row-heart-btn ${isFav ? 'liked' : ''}" title="Save to Liked Spaces">
                    <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>
                <button class="row-delete-btn" title="Delete track from library">
                    <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                </button>
            </td>
        `;

        tr.addEventListener('click', (e) => {
            if (e.target.closest('.row-heart-btn')) {
                e.stopPropagation();
                const fav = dataStore.toggleFavorite(track.id);
                const btn = tr.querySelector('.row-heart-btn');
                btn.classList.toggle('liked', fav);
                showToast(fav ? 'Saved to Liked SoundSpace' : 'Removed from Liked Space', fav ? '❤️' : '💔');
                renderSidebarLibrary();
                if (currentView === 'playlist' && currentPlaylistContext === 'liked-songs') {
                    renderPlaylistView('liked-songs');
                }
                updatePlayerView(player.getCurrentTrack());
            } else if (e.target.closest('.row-delete-btn')) {
                e.stopPropagation();
                dataStore.deleteTrack(track.id);
                showToast(`Removed "${track.title}"`, '🗑️');
                renderSidebarLibrary();
                if (currentView === 'playlist') {
                    renderPlaylistView(currentPlaylistContext);
                } else if (currentView === 'home') {
                    renderHomeView();
                }
                if (player.getCurrentTrack()?.id === track.id) {
                    player.pause();
                    player.initPlaylist('user-library');
                    updatePlayerView(player.getCurrentTrack());
                }
            } else {
                player.playTrack(track, playlistId);
            }
        });

        return tr;
    }

    // ==========================================================================
    // 8. RENDER ARTIST VIEW
    // ==========================================================================
    function renderArtistView(artistId) {
        const artist = dataStore.artists.find(a => a.id === artistId) || dataStore.artists[0];
        if (!artist) {
            switchView('home');
            return;
        }

        updateHeaderGlow('#00ff87');
        elements.artistHeroName.textContent = artist.name;
        elements.artistHeroListeners.textContent = `Creator in your Studio`;

        elements.artistTracksTableBody.innerHTML = '';
        const artistTracks = dataStore.getAllTracks().filter(t => t.artist.toLowerCase() === artist.name.toLowerCase());
        artistTracks.forEach((track, idx) => {
            const row = createTrackTableRow(track, idx + 1);
            elements.artistTracksTableBody.appendChild(row);
        });

        elements.btnArtistPlayAll.onclick = () => {
            if (artistTracks.length > 0) {
                player.playTrack(artistTracks[0]);
            }
        };
    }

    // ==========================================================================
    // 9. RENDER LYRICS VIEW & SYNC ENGINE
    // ==========================================================================
    let currentLyrics = [];
    let activeLyricIndex = -1;

    function renderLyricsView() {
        const track = player.getCurrentTrack();
        elements.lyricsContainer.innerHTML = '';
        currentLyrics = track?.lyrics || [];
        activeLyricIndex = -1;

        if (!track) {
            elements.lyricsContainer.innerHTML = `
                <div class="lyrics-line active">♪ No Audio Track Loaded. Add your songs to start listening! ♪</div>
            `;
            return;
        }

        if (currentLyrics.length === 0) {
            elements.lyricsContainer.innerHTML = `
                <div class="lyrics-line active">♪ Playing: ${track.title} ♪</div>
                <div class="lyrics-line" style="font-size: 1.1rem; color: var(--text-muted); margin-top: 10px;">Artist: ${track.artist}</div>
            `;
            return;
        }

        currentLyrics.forEach((lyric, idx) => {
            const line = document.createElement('div');
            line.className = `lyrics-line ${idx === 0 ? 'active' : ''}`;
            line.textContent = lyric.text;
            line.setAttribute('data-time', lyric.time);
            line.addEventListener('click', () => {
                player.seek(lyric.time);
            });
            elements.lyricsContainer.appendChild(line);
        });
    }

    function syncLyrics(currentTime) {
        if (currentView !== 'lyrics' || currentLyrics.length === 0) return;

        let newIdx = 0;
        for (let i = 0; i < currentLyrics.length; i++) {
            if (currentTime >= currentLyrics[i].time) {
                newIdx = i;
            } else {
                break;
            }
        }

        if (newIdx !== activeLyricIndex) {
            activeLyricIndex = newIdx;
            const lines = elements.lyricsContainer.querySelectorAll('.lyrics-line');
            lines.forEach((l, idx) => {
                l.classList.toggle('active', idx === activeLyricIndex);
            });

            const activeLineEl = lines[activeLyricIndex];
            if (activeLineEl) {
                activeLineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }

    // ==========================================================================
    // 10. UPDATE PLAYER CONTROLLER & UI BINDINGS
    // ==========================================================================
    function updatePlayerView(track) {
        if (!track) {
            elements.playerTitle.textContent = "No Track Loaded";
            elements.playerArtist.textContent = "Add songs to start listening";
            elements.playerThumb.src = "assets/images/synthwave.jpg";
            elements.playerBtnHeart.classList.remove('liked');
            elements.rightTrackTitle.textContent = "No Track Loaded";
            elements.rightTrackArtist.textContent = "Add songs";
            elements.rightTrackArt.src = "assets/images/synthwave.jpg";
            elements.timeCurrent.textContent = "0:00";
            elements.timeTotal.textContent = "0:00";
            elements.seekProgress.style.width = "0%";
            renderActiveRows();
            return;
        }

        // Bottom Player Bar
        elements.playerTitle.textContent = track.title;
        elements.playerArtist.textContent = track.artist;
        elements.playerThumb.src = track.cover;
        const isFav = dataStore.isFavorite(track.id);
        elements.playerBtnHeart.classList.toggle('liked', isFav);

        // Right Studio Panel
        elements.rightTrackTitle.textContent = track.title;
        elements.rightTrackArtist.textContent = track.artist;
        elements.rightTrackArt.src = track.cover;
        elements.rightBtnLike.classList.toggle('liked', isFav);

        // Right Artist Info
        const artist = dataStore.artists.find(a => a.name.toLowerCase() === track.artist.toLowerCase());
        if (artist) {
            elements.rightAboutArtistImg.src = artist.headerImage;
            elements.rightAboutArtistName.textContent = artist.name;
            elements.rightAboutArtistListeners.textContent = `Creator in your Studio`;
            elements.rightAboutArtistBio.textContent = artist.bio;
        } else {
            elements.rightAboutArtistImg.src = track.cover;
            elements.rightAboutArtistName.textContent = track.artist;
            elements.rightAboutArtistListeners.textContent = `User Uploaded Creator`;
            elements.rightAboutArtistBio.textContent = `Audio track from your personal SoundSphere library.`;
        }

        // Lyrics View Refresh
        if (currentView === 'lyrics') {
            renderLyricsView();
            updateHeaderGlow(track.colorTheme || '#00ff87');
        }

        renderActiveRows();
    }

    function renderActiveRows() {
        const cur = player.getCurrentTrack();
        document.querySelectorAll('.track-row').forEach(row => {
            const title = row.querySelector('.track-row-title')?.textContent;
            const isMatch = cur && title === cur.title;
            row.classList.toggle('active', !!isMatch);
            row.classList.toggle('playing', !!(isMatch && player.isPlaying));
        });
    }

    function renderQueue(queueTracks) {
        elements.rightQueueList.innerHTML = '';
        if (!queueTracks || queueTracks.length === 0) {
            elements.rightQueueList.innerHTML = `
                <div style="font-size: 0.78rem; color: var(--text-dim); padding: 8px 0;">Queue is empty</div>
            `;
            return;
        }

        queueTracks.forEach((track, idx) => {
            const item = document.createElement('div');
            item.className = 'queue-item';
            item.innerHTML = `
                <img src="${track.cover}" alt="${track.title}" class="queue-thumb">
                <div class="queue-info">
                    <div class="queue-title">${track.title}</div>
                    <div class="queue-artist">${track.artist}</div>
                </div>
                <button style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 4px;" title="Play now">
                    <svg viewBox="0 0 24 24" style="width: 14px; height: 14px; fill: currentColor;"><path d="M8 5v14l11-7z"/></svg>
                </button>
            `;
            item.addEventListener('click', () => {
                player.playTrack(track);
            });
            elements.rightQueueList.appendChild(item);
        });
    }

    // Connect Player Controller Callbacks
    player.onTrackChange = (track) => {
        updatePlayerView(track);
    };

    player.onPlayStateChange = (isPlaying) => {
        if (isPlaying) {
            elements.playPauseIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
        } else {
            elements.playPauseIcon.innerHTML = `<path d="M8 5v14l11-7z"/>`;
        }
        renderActiveRows();
    };

    player.onTimeUpdate = (current, total) => {
        elements.timeCurrent.textContent = formatTime(current);
        elements.timeTotal.textContent = formatTime(total);
        const percent = total > 0 ? (current / total) * 100 : 0;
        elements.seekProgress.style.width = `${percent}%`;
        syncLyrics(current);
    };

    player.onVolumeChange = (vol, isMuted) => {
        const percent = isMuted ? 0 : vol * 100;
        elements.volumeProgress.style.width = `${percent}%`;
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

    player.onQueueChange = (queue) => {
        renderQueue(queue);
    };

    // ==========================================================================
    // 11. USER EVENT BINDINGS
    // ==========================================================================
    // Navigation items
    elements.brandLogoHome.addEventListener('click', () => switchView('home'));
    elements.navBtnHome.addEventListener('click', () => switchView('home'));
    elements.navBtnSearch.addEventListener('click', () => {
        switchView('search');
        elements.globalSearchInput.focus();
    });

    // Add Songs / Import Audio triggers
    if (elements.btnTopImportAudio) {
        elements.btnTopImportAudio.addEventListener('click', () => elements.localFileInput.click());
    }
    if (elements.btnHomeBrowseAudio) {
        elements.btnHomeBrowseAudio.addEventListener('click', (e) => {
            e.stopPropagation();
            elements.localFileInput.click();
        });
    }
    if (elements.homeUploadCard) {
        elements.homeUploadCard.addEventListener('click', () => elements.localFileInput.click());
        elements.homeUploadCard.addEventListener('dragover', (e) => {
            e.preventDefault();
            elements.homeUploadCard.classList.add('dragover');
        });
        elements.homeUploadCard.addEventListener('dragleave', () => {
            elements.homeUploadCard.classList.remove('dragover');
        });
        elements.homeUploadCard.addEventListener('drop', (e) => {
            e.preventDefault();
            elements.homeUploadCard.classList.remove('dragover');
            const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('audio/') || f.name.match(/\.(mp3|wav|ogg|flac|aac|m4a)$/i));
            handleAudioFiles(files);
        });
    }

    // Library chips
    elements.libraryChips.forEach(chip => {
        chip.addEventListener('click', () => {
            elements.libraryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            renderSidebarLibrary(chip.getAttribute('data-filter'));
        });
    });

    // Player Play / Pause / Next / Prev
    elements.btnPlayPause.addEventListener('click', () => {
        if (!player.getCurrentTrack()) {
            elements.localFileInput.click();
            return;
        }
        player.togglePlay();
    });
    elements.btnNext.addEventListener('click', () => player.next());
    elements.btnPrev.addEventListener('click', () => player.prev());

    elements.btnShuffle.addEventListener('click', () => {
        const on = player.toggleShuffle();
        showToast(on ? 'Shuffle enabled' : 'Shuffle disabled', '🔀');
    });

    elements.btnRepeat.addEventListener('click', () => {
        const mode = player.toggleRepeat();
        const msg = mode === 'all' ? 'Repeat all' : mode === 'one' ? 'Repeat current track' : 'Repeat off';
        showToast(msg, '🔁');
    });

    // Seekbar Interaction (Click & Drag)
    function handleSeek(e) {
        const rect = elements.seekbarWrap.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const percent = Math.max(0, Math.min(100, (clickX / width) * 100));
        player.seekPercent(percent);
    }

    elements.seekbarWrap.addEventListener('click', handleSeek);

    // Volume Interaction
    function handleVolume(e) {
        const rect = elements.volumeWrap.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const vol = Math.max(0, Math.min(1, clickX / width));
        player.setVolume(vol);
        if (player.isMuted) player.isMuted = false;
    }

    elements.volumeWrap.addEventListener('click', handleVolume);
    elements.btnMute.addEventListener('click', () => player.toggleMute());

    // Like buttons
    function toggleCurrentLike() {
        const track = player.getCurrentTrack();
        if (!track) return;
        const isFav = dataStore.toggleFavorite(track.id);
        updatePlayerView(track);
        renderSidebarLibrary();
        showToast(isFav ? 'Saved to Liked SoundSpace' : 'Removed from Liked Space', isFav ? '❤️' : '💔');
    }

    elements.playerBtnHeart.addEventListener('click', toggleCurrentLike);
    elements.rightBtnLike.addEventListener('click', toggleCurrentLike);

    // Lyrics View Toggle
    elements.btnToggleLyrics.addEventListener('click', () => {
        if (currentView === 'lyrics') {
            switchView('home');
        } else {
            switchView('lyrics');
        }
    });

    // Visualizer Modes
    [elements.btnVizBars, elements.btnVizCirc, elements.btnVizWave].forEach(btn => {
        btn.addEventListener('click', () => {
            [elements.btnVizBars, elements.btnVizCirc, elements.btnVizWave].forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const mode = btn.getAttribute('data-mode');
            visualizer.setMode(mode);
            showToast(`Visualizer: ${mode.toUpperCase()}`, '📊');
        });
    });

    // Right Drawer Toggle
    elements.btnToggleQueue.addEventListener('click', () => {
        elements.rightPanel.classList.toggle('drawer-open');
        if (window.innerWidth <= 1200) {
            elements.rightPanel.classList.toggle('hidden');
        }
    });

    elements.btnCloseRightPanel.addEventListener('click', () => {
        elements.rightPanel.classList.remove('drawer-open');
        elements.rightPanel.classList.add('hidden');
    });

    elements.btnClearQueue.addEventListener('click', () => {
        player.clearCustomQueue();
        showToast('Queue cleared', '🗑️');
    });

    // 3-Band Equalizer Handling
    function updateEqualizer() {
        const b = parseFloat(elements.eqBassSlider.value);
        const m = parseFloat(elements.eqMidSlider.value);
        const t = parseFloat(elements.eqTrebleSlider.value);
        elements.eqBassVal.textContent = `${b > 0 ? '+' : ''}${b}dB`;
        elements.eqMidVal.textContent = `${m > 0 ? '+' : ''}${m}dB`;
        elements.eqTrebleVal.textContent = `${t > 0 ? '+' : ''}${t}dB`;
        player.setEqualizer(b, m, t);
    }

    elements.eqBassSlider.addEventListener('input', updateEqualizer);
    elements.eqMidSlider.addEventListener('input', updateEqualizer);
    elements.eqTrebleSlider.addEventListener('input', updateEqualizer);

    elements.eqPresetChips.forEach(chip => {
        chip.addEventListener('click', () => {
            elements.eqPresetChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const preset = chip.getAttribute('data-preset');
            const [b, m, t] = EQ_PRESETS[preset] || [0, 0, 0];
            elements.eqBassSlider.value = b;
            elements.eqMidSlider.value = m;
            elements.eqTrebleSlider.value = t;
            updateEqualizer();
            showToast(`EQ Preset: ${chip.textContent}`, '🎛️');
        });
    });

    // Create SoundSpace Modal
    elements.btnCreatePlaylist.addEventListener('click', () => {
        elements.createPlaylistModal.classList.add('open');
        elements.playlistNameInput.value = `SoundSpace #${dataStore.playlists.length + 1}`;
        elements.playlistDescInput.value = '';
        elements.playlistNameInput.focus();
    });

    elements.btnCloseCreatePlaylist.addEventListener('click', () => {
        elements.createPlaylistModal.classList.remove('open');
    });

    elements.btnCancelCreatePlaylist.addEventListener('click', () => {
        elements.createPlaylistModal.classList.remove('open');
    });

    elements.btnSaveCreatePlaylist.addEventListener('click', () => {
        const name = elements.playlistNameInput.value.trim();
        const desc = elements.playlistDescInput.value.trim();
        const newPlaylist = dataStore.createPlaylist(name, desc);
        elements.createPlaylistModal.classList.remove('open');
        showToast(`Created SoundSpace "${newPlaylist.title}"`, '✨');
        renderSidebarLibrary();
        switchView('playlist', newPlaylist.id);
    });

    // Shortcuts Modal
    elements.btnShortcuts.addEventListener('click', () => {
        elements.shortcutsModal.classList.add('open');
    });

    elements.btnCloseShortcutsModal.addEventListener('click', () => {
        elements.shortcutsModal.classList.remove('open');
    });

    // Studio Settings & Data Management Modal
    elements.btnUserProfile.addEventListener('click', () => {
        elements.studioSettingsModal.classList.add('open');
    });

    elements.btnCloseSettingsModal.addEventListener('click', () => {
        elements.studioSettingsModal.classList.remove('open');
    });

    elements.btnCloseSettingsAction.addEventListener('click', () => {
        elements.studioSettingsModal.classList.remove('open');
    });

    // Reset Data & Files Action
    elements.btnResetAllData.addEventListener('click', () => {
        dataStore.resetAllData();
        player.initPlaylist('user-library');
        player.clearCustomQueue();
        switchView('home');
        renderSidebarLibrary();
        updatePlayerView(null);
        elements.studioSettingsModal.classList.remove('open');
        showToast('All studio data & files reset to defaults ✨', '🔄');
    });

    window.addEventListener('click', (e) => {
        if (e.target === elements.createPlaylistModal) elements.createPlaylistModal.classList.remove('open');
        if (e.target === elements.shortcutsModal) elements.shortcutsModal.classList.remove('open');
        if (e.target === elements.studioSettingsModal) elements.studioSettingsModal.classList.remove('open');
    });

    // File Drag & Drop Audio Upload
    elements.sidebarDropzone.addEventListener('click', () => elements.localFileInput.click());
    elements.localFileInput.addEventListener('change', (e) => handleAudioFiles(Array.from(e.target.files)));

    elements.sidebarDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.sidebarDropzone.classList.add('dragover');
    });

    elements.sidebarDropzone.addEventListener('dragleave', () => {
        elements.sidebarDropzone.classList.remove('dragover');
    });

    elements.sidebarDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.sidebarDropzone.classList.remove('dragover');
        const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('audio/') || f.name.match(/\.(mp3|wav|ogg|flac|aac|m4a)$/i));
        handleAudioFiles(files);
    });

    function handleAudioFiles(files) {
        if (!files || files.length === 0) return;
        let lastAddedTrack = null;
        files.forEach(file => {
            const track = dataStore.addLocalTrack(file);
            lastAddedTrack = track;
        });

        showToast(`Added ${files.length} song${files.length > 1 ? 's' : ''} to library 🎵`, '🎶');
        renderSidebarLibrary();

        if (currentView === 'home') {
            renderHomeView();
        } else if (currentView === 'playlist') {
            renderPlaylistView(currentPlaylistContext);
        }

        if (lastAddedTrack && !player.isPlaying) {
            player.initPlaylist('user-library', lastAddedTrack.id);
            player.playTrack(lastAddedTrack);
        }
    }

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                if (!player.getCurrentTrack()) {
                    elements.localFileInput.click();
                } else {
                    player.togglePlay();
                }
                break;
            case 'KeyN':
                player.next();
                break;
            case 'KeyP':
                player.prev();
                break;
            case 'ArrowRight':
                e.preventDefault();
                if (player.getCurrentTrack()) {
                    player.seek(player.audioEl.currentTime + 5);
                }
                break;
            case 'ArrowLeft':
                e.preventDefault();
                if (player.getCurrentTrack()) {
                    player.seek(Math.max(0, player.audioEl.currentTime - 5));
                }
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
                toggleCurrentLike();
                break;
            case 'KeyS':
                player.toggleShuffle();
                break;
            case 'KeyT':
                elements.btnToggleLyrics.click();
                break;
            case 'Escape':
                elements.createPlaylistModal.classList.remove('open');
                elements.shortcutsModal.classList.remove('open');
                elements.studioSettingsModal.classList.remove('open');
                break;
        }
    });

    // Top Navbar background on scroll
    elements.viewScrollContainer.addEventListener('scroll', () => {
        if (elements.viewScrollContainer.scrollTop > 30) {
            elements.topNavbar.classList.add('scrolled');
        } else {
            elements.topNavbar.classList.remove('scrolled');
        }
    });

    // 12. Initial Load & Setup
    initTheme();
    renderSidebarLibrary();
    switchView('home');
    updatePlayerView(null);
    renderQueue([]);
});
