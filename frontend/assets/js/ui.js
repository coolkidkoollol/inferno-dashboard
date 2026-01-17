class UI {
    static updateActiveNav(page) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });
    }

    static selectServer(serverId) {
        sessionStorage.setItem('selectedServer', serverId);
        router.navigate('/player');
    }

    static getSelectedServer() {
        return sessionStorage.getItem('selectedServer') || auth.guilds[0]?.id;
    }

    static showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'error' ? '#FF2A2A' : '#FF6A00'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 0 20px rgba(255, 42, 42, 0.6);
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
}

class Music {
    static async getCurrentTrack() {
        try {
            const response = await fetch('/api/music/queue', {
                credentials: 'include'
            });
            const data = await response.json();
            this.displayTrack(data.current);
        } catch (error) {
            console.error('Error fetching current track:', error);
        }
    }

    static displayTrack(track) {
        if (!track) return;
        document.getElementById('trackTitle').textContent = track.title || 'No track playing';
        document.getElementById('trackArtist').textContent = track.artist || 'Unknown artist';
        document.getElementById('currentTime').textContent = this.formatTime(track.position || 0);
        document.getElementById('totalTime').textContent = this.formatTime(track.duration || 0);
        
        const percentage = track.duration ? (track.position / track.duration) * 100 : 0;
        const fill = document.getElementById('progressFill');
        if (fill) {
            fill.style.width = percentage + '%';
        }
    }

    static formatTime(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    static async togglePlay() {
        try {
            const btn = document.getElementById('playBtn');
            if (btn.textContent === '⏵') {
                await fetch('/api/music/resume', {
                    method: 'POST',
                    credentials: 'include'
                });
                btn.textContent = '⏸';
            } else {
                await fetch('/api/music/pause', {
                    method: 'POST',
                    credentials: 'include'
                });
                btn.textContent = '⏵';
            }
        } catch (error) {
            console.error('Error toggling play:', error);
        }
    }

    static async next() {
        try {
            await fetch('/api/music/skip', {
                method: 'POST',
                credentials: 'include'
            });
            this.getCurrentTrack();
        } catch (error) {
            console.error('Error skipping:', error);
        }
    }

    static async previous() {
        UI.showNotification('Playing previous track...');
    }

    static async setVolume(value) {
        try {
            await fetch('/api/music/volume', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ volume: parseInt(value) })
            });
            document.getElementById('volumeLabel').textContent = value + '%';
        } catch (error) {
            console.error('Error setting volume:', error);
        }
    }

    static async getQueue() {
        try {
            const response = await fetch('/api/music/queue', {
                credentials: 'include'
            });
            const data = await response.json();
            this.displayQueue(data.queue);
        } catch (error) {
            console.error('Error fetching queue:', error);
        }
    }

    static displayQueue(queue) {
        const queueList = document.getElementById('queueList');
        if (!queueList) return;
        
        queueList.innerHTML = queue.map((item, index) => `
            <li class="queue-item ${index === 0 ? 'active' : ''}">
                <div class="queue-item-info">
                    <div>
                        <div class="queue-item-title">${item.title}</div>
                        <div class="queue-item-artist">${item.artist}</div>
                    </div>
                    <div class="queue-item-duration">${this.formatTime(item.duration)}</div>
                </div>
            </li>
        `).join('');
    }

    static async voteSkip() {
        try {
            const response = await fetch('/api/music/voteskip', {
                method: 'POST',
                credentials: 'include'
            });
            const data = await response.json();
            document.getElementById('voteSkipText').textContent = `${data.votes}/${data.required}`;
            UI.showNotification(`Vote registered! ${data.votes}/${data.required}`);
        } catch (error) {
            console.error('Error voting skip:', error);
        }
    }

    static async search() {
        const query = document.getElementById('searchInput').value;
        if (!query) return;

        try {
            const response = await fetch(`/api/music/search?query=${encodeURIComponent(query)}`, {
                credentials: 'include'
            });
            const data = await response.json();
            this.displaySearchResults(data.results);
        } catch (error) {
            console.error('Error searching:', error);
        }
    }

    static displaySearchResults(results) {
        const resultsContainer = document.getElementById('searchResults');
        if (!resultsContainer) return;

        resultsContainer.innerHTML = results.map(result => `
            <div class="search-result-card appear">
                <img src="${result.thumbnail}" class="search-result-thumbnail">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-artist">${result.artist}</div>
                <button class="add-to-queue-btn" onclick="Music.addToQueue('${result.id}')">Add to Queue</button>
            </div>
        `).join('');
    }

    static async addToQueue(trackId) {
        try {
            await fetch('/api/music/queue/add', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: trackId, position: 0 })
            });
            UI.showNotification('Track added to queue!');
        } catch (error) {
            console.error('Error adding to queue:', error);
        }
    }

    static async getPlaylists() {
        try {
            const response = await fetch('/api/playlists', {
                credentials: 'include'
            });
            const playlists = await response.json();
            this.displayPlaylists(playlists);
        } catch (error) {
            console.error('Error fetching playlists:', error);
        }
    }

    static displayPlaylists(playlists) {
        const playlistList = document.getElementById('playlistList');
        if (!playlistList) return;

        playlistList.innerHTML = playlists.map(playlist => `
            <div class="playlist-card">
                <div class="playlist-icon">🎵</div>
                <div class="playlist-name">${playlist.name}</div>
                <div class="playlist-count">${playlist.trackCount} tracks</div>
            </div>
        `).join('');
    }

    static async createPlaylist() {
        const name = prompt('Enter playlist name:');
        if (!name) return;

        try {
            const response = await fetch('/api/playlist/create', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });
            const playlist = await response.json();
            UI.showNotification('Playlist created!');
            this.getPlaylists();
        } catch (error) {
            console.error('Error creating playlist:', error);
        }
    }
}
