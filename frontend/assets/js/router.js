class Router {
    constructor() {
        this.currentPage = null;
        this.routes = {};
        this.init();
    }

    init() {
        window.addEventListener('popstate', () => this.route());
        this.route();
    }

    route() {
        const path = window.location.pathname;
        
        if (!auth.isAuthenticated()) {
            if (path !== '/') {
                window.history.replaceState(null, null, '/');
            }
            this.showLoginPage();
            return;
        }

        switch (path) {
            case '/dashboard':
                this.showDashboard();
                break;
            case '/player':
                this.showPlayer();
                break;
            case '/queue':
                this.showQueue();
                break;
            case '/search':
                this.showSearch();
                break;
            case '/playlists':
                this.showPlaylists();
                break;
            default:
                this.showDashboard();
                window.history.replaceState(null, null, '/dashboard');
        }
    }

    navigate(page) {
        window.history.pushState(null, null, page);
        this.route();
    }

    showLoginPage() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="login-page">
                <div class="login-content">
                    <div class="login-title">INFERNO</div>
                    <div class="login-subtitle">Discord Music Bot Dashboard</div>
                    <button class="btn" onclick="auth.login()">Login with Discord</button>
                </div>
            </div>
        `;
        this.currentPage = 'login';
    }

    showDashboard() {
        const app = document.getElementById('app');
        app.innerHTML = this.getDashboardHTML();
        this.currentPage = 'dashboard';
        UI.updateActiveNav('dashboard');
        this.setupDashboardEvents();
    }

    showPlayer() {
        const app = document.getElementById('app');
        const content = document.querySelector('.page.active');
        if (content) {
            content.classList.add('exit');
        }
        
        setTimeout(() => {
            app.innerHTML = this.getPlayerHTML();
            this.currentPage = 'player';
            UI.updateActiveNav('player');
            this.setupPlayerEvents();
            document.querySelector('.page').classList.add('enter');
        }, 200);
    }

    showQueue() {
        const app = document.getElementById('app');
        app.innerHTML = this.getQueueHTML();
        this.currentPage = 'queue';
        UI.updateActiveNav('queue');
        this.setupQueueEvents();
    }

    showSearch() {
        const app = document.getElementById('app');
        app.innerHTML = this.getSearchHTML();
        this.currentPage = 'search';
        UI.updateActiveNav('search');
        this.setupSearchEvents();
    }

    showPlaylists() {
        const app = document.getElementById('app');
        app.innerHTML = this.getPlaylistsHTML();
        this.currentPage = 'playlists';
        UI.updateActiveNav('playlists');
        this.setupPlaylistsEvents();
    }

    getDashboardHTML() {
        return `
            <div class="page active">
                <div class="sidebar">
                    <div class="sidebar-logo">INFERNO</div>
                    <nav class="sidebar-nav">
                        <li><a href="#" class="nav-link" data-page="dashboard">Dashboard</a></li>
                        <li><a href="#" class="nav-link" data-page="player">Player</a></li>
                        <li><a href="#" class="nav-link" data-page="queue">Queue</a></li>
                        <li><a href="#" class="nav-link" data-page="search">Search</a></li>
                        <li><a href="#" class="nav-link" data-page="playlists">Playlists</a></li>
                    </nav>
                    <div class="sidebar-user">
                        <img src="https://cdn.discordapp.com/avatars/${auth.user.id}/${auth.user.avatar}.png" class="user-avatar">
                        <div class="user-info">
                            <div class="user-name">${auth.user.username}</div>
                            <div class="user-status">Online</div>
                        </div>
                        <button class="logout-btn" onclick="auth.logout()">Logout</button>
                    </div>
                </div>
                <div class="main-content">
                    <div class="dashboard-header">
                        <div class="dashboard-title">Select a Server</div>
                    </div>
                    <div class="server-selector" id="serverSelector"></div>
                </div>
            </div>
        `;
    }

    getPlayerHTML() {
        return `
            <div class="page active">
                <div class="sidebar">
                    <div class="sidebar-logo">INFERNO</div>
                    <nav class="sidebar-nav">
                        <li><a href="#" class="nav-link" data-page="dashboard">Dashboard</a></li>
                        <li><a href="#" class="nav-link" data-page="player">Player</a></li>
                        <li><a href="#" class="nav-link" data-page="queue">Queue</a></li>
                        <li><a href="#" class="nav-link" data-page="search">Search</a></li>
                        <li><a href="#" class="nav-link" data-page="playlists">Playlists</a></li>
                    </nav>
                    <div class="sidebar-user">
                        <img src="https://cdn.discordapp.com/avatars/${auth.user.id}/${auth.user.avatar}.png" class="user-avatar">
                        <div class="user-info">
                            <div class="user-name">${auth.user.username}</div>
                            <div class="user-status">Online</div>
                        </div>
                        <button class="logout-btn" onclick="auth.logout()">Logout</button>
                    </div>
                </div>
                <div class="main-content">
                    <div class="player-section">
                        <img src="https://via.placeholder.com/300" class="album-art" id="albumArt">
                        <div class="track-info">
                            <div class="track-title" id="trackTitle">Now Playing</div>
                            <div class="track-artist" id="trackArtist">Artist Name</div>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progressFill" style="width: 30%;"></div>
                        </div>
                        <div class="time-info">
                            <span id="currentTime">0:45</span>
                            <span id="totalTime">3:00</span>
                        </div>
                        <div class="controls">
                            <button class="control-btn" onclick="Music.previous()">⏮</button>
                            <button class="control-btn play-btn" id="playBtn" onclick="Music.togglePlay()">⏵</button>
                            <button class="control-btn" onclick="Music.next()">⏭</button>
                        </div>
                        <div class="volume-control">
                            <span>🔊</span>
                            <input type="range" min="0" max="100" value="70" class="volume-slider" id="volumeSlider" oninput="Music.setVolume(this.value)">
                            <span id="volumeLabel">70%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getQueueHTML() {
        return `
            <div class="page active">
                <div class="sidebar">
                    <div class="sidebar-logo">INFERNO</div>
                    <nav class="sidebar-nav">
                        <li><a href="#" class="nav-link" data-page="dashboard">Dashboard</a></li>
                        <li><a href="#" class="nav-link" data-page="player">Player</a></li>
                        <li><a href="#" class="nav-link" data-page="queue">Queue</a></li>
                        <li><a href="#" class="nav-link" data-page="search">Search</a></li>
                        <li><a href="#" class="nav-link" data-page="playlists">Playlists</a></li>
                    </nav>
                    <div class="sidebar-user">
                        <img src="https://cdn.discordapp.com/avatars/${auth.user.id}/${auth.user.avatar}.png" class="user-avatar">
                        <div class="user-info">
                            <div class="user-name">${auth.user.username}</div>
                            <div class="user-status">Online</div>
                        </div>
                        <button class="logout-btn" onclick="auth.logout()">Logout</button>
                    </div>
                </div>
                <div class="main-content">
                    <div class="queue-section">
                        <div class="section-title">Music Queue</div>
                        <ul class="queue-list" id="queueList"></ul>
                    </div>
                    <div class="queue-section">
                        <div class="section-title">Vote Skip</div>
                        <div style="text-align: center;">
                            <div class="vote-skip-ring" id="voteSkipRing">
                                <div class="vote-skip-text" id="voteSkipText">3/5</div>
                            </div>
                            <button class="btn" onclick="Music.voteSkip()">Vote to Skip</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getSearchHTML() {
        return `
            <div class="page active">
                <div class="sidebar">
                    <div class="sidebar-logo">INFERNO</div>
                    <nav class="sidebar-nav">
                        <li><a href="#" class="nav-link" data-page="dashboard">Dashboard</a></li>
                        <li><a href="#" class="nav-link" data-page="player">Player</a></li>
                        <li><a href="#" class="nav-link" data-page="queue">Queue</a></li>
                        <li><a href="#" class="nav-link" data-page="search">Search</a></li>
                        <li><a href="#" class="nav-link" data-page="playlists">Playlists</a></li>
                    </nav>
                    <div class="sidebar-user">
                        <img src="https://cdn.discordapp.com/avatars/${auth.user.id}/${auth.user.avatar}.png" class="user-avatar">
                        <div class="user-info">
                            <div class="user-name">${auth.user.username}</div>
                            <div class="user-status">Online</div>
                        </div>
                        <button class="logout-btn" onclick="auth.logout()">Logout</button>
                    </div>
                </div>
                <div class="main-content">
                    <div class="search-section">
                        <div class="section-title">Search YouTube</div>
                        <div class="search-box">
                            <input type="text" class="search-input" id="searchInput" placeholder="Search for a track...">
                            <button class="search-btn" onclick="Music.search()">Search</button>
                        </div>
                        <div class="search-results" id="searchResults"></div>
                    </div>
                </div>
            </div>
        `;
    }

    getPlaylistsHTML() {
        return `
            <div class="page active">
                <div class="sidebar">
                    <div class="sidebar-logo">INFERNO</div>
                    <nav class="sidebar-nav">
                        <li><a href="#" class="nav-link" data-page="dashboard">Dashboard</a></li>
                        <li><a href="#" class="nav-link" data-page="player">Player</a></li>
                        <li><a href="#" class="nav-link" data-page="queue">Queue</a></li>
                        <li><a href="#" class="nav-link" data-page="search">Search</a></li>
                        <li><a href="#" class="nav-link" data-page="playlists">Playlists</a></li>
                    </nav>
                    <div class="sidebar-user">
                        <img src="https://cdn.discordapp.com/avatars/${auth.user.id}/${auth.user.avatar}.png" class="user-avatar">
                        <div class="user-info">
                            <div class="user-name">${auth.user.username}</div>
                            <div class="user-status">Online</div>
                        </div>
                        <button class="logout-btn" onclick="auth.logout()">Logout</button>
                    </div>
                </div>
                <div class="main-content">
                    <div class="playlist-section">
                        <div class="section-title">My Playlists</div>
                        <button class="btn" onclick="Music.createPlaylist()">Create New Playlist</button>
                        <div class="playlist-list" id="playlistList"></div>
                    </div>
                </div>
            </div>
        `;
    }

    setupDashboardEvents() {
        this.loadServers();
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                router.navigate(`/${page}`);
            });
        });
    }

    setupPlayerEvents() {
        this.loadPlayerData();
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                router.navigate(`/${page}`);
            });
        });
    }

    setupQueueEvents() {
        this.loadQueueData();
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                router.navigate(`/${page}`);
            });
        });
    }

    setupSearchEvents() {
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') Music.search();
        });
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                router.navigate(`/${page}`);
            });
        });
    }

    setupPlaylistsEvents() {
        this.loadPlaylists();
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                router.navigate(`/${page}`);
            });
        });
    }

    async loadServers() {
        const selector = document.getElementById('serverSelector');
        if (!selector) return;
        
        selector.innerHTML = auth.guilds.map(guild => `
            <div class="server-card" onclick="UI.selectServer('${guild.id}')">
                <img src="https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png" class="server-icon" onerror="this.src='https://via.placeholder.com/60'">
                <div class="server-name">${guild.name}</div>
                <div class="server-members">${Math.floor(Math.random() * 5000)} members</div>
            </div>
        `).join('');
    }

    loadPlayerData() {
        Music.getCurrentTrack();
    }

    loadQueueData() {
        Music.getQueue();
    }

    loadPlaylists() {
        Music.getPlaylists();
    }
}

const router = new Router();
