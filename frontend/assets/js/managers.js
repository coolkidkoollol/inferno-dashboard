class MusicPlayer {
    constructor() {
        this.currentTrack = null;
        this.isPlaying = false;
        this.currentTime = 0;
        this.duration = 0;
        this.volume = 70;
        this.queue = [];
        this.currentIndex = 0;
        this.autoUpdate = null;
    }

    async play(trackId) {
        try {
            const response = await fetch('/api/music/play', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ trackId })
            });
            
            if (response.ok) {
                this.isPlaying = true;
                this.startAutoUpdate();
                return true;
            }
        } catch (error) {
            console.error('Error playing track:', error);
        }
        return false;
    }

    async pause() {
        try {
            await fetch('/api/music/pause', {
                method: 'POST',
                credentials: 'include'
            });
            this.isPlaying = false;
            this.stopAutoUpdate();
            return true;
        } catch (error) {
            console.error('Error pausing:', error);
        }
        return false;
    }

    async resume() {
        try {
            await fetch('/api/music/resume', {
                method: 'POST',
                credentials: 'include'
            });
            this.isPlaying = true;
            this.startAutoUpdate();
            return true;
        } catch (error) {
            console.error('Error resuming:', error);
        }
        return false;
    }

    async skip() {
        try {
            await fetch('/api/music/skip', {
                method: 'POST',
                credentials: 'include'
            });
            this.currentIndex++;
            return true;
        } catch (error) {
            console.error('Error skipping:', error);
        }
        return false;
    }

    setVolume(vol) {
        this.volume = Math.max(0, Math.min(100, vol));
        this.updateVolumeDisplay();
    }

    updateVolumeDisplay() {
        const slider = document.getElementById('volumeSlider');
        if (slider) slider.value = this.volume;
        const label = document.getElementById('volumeLabel');
        if (label) label.textContent = this.volume + '%';
    }

    startAutoUpdate() {
        if (this.autoUpdate) clearInterval(this.autoUpdate);
        this.autoUpdate = setInterval(() => this.updatePlaybackTime(), 1000);
    }

    stopAutoUpdate() {
        if (this.autoUpdate) {
            clearInterval(this.autoUpdate);
            this.autoUpdate = null;
        }
    }

    updatePlaybackTime() {
        if (this.isPlaying && this.currentTime < this.duration) {
            this.currentTime += 1000;
            this.updateProgressBar();
        }
    }

    updateProgressBar() {
        const fill = document.getElementById('progressFill');
        if (fill && this.duration > 0) {
            const percentage = (this.currentTime / this.duration) * 100;
            fill.style.width = percentage + '%';
        }

        const current = document.getElementById('currentTime');
        if (current) current.textContent = Music.formatTime(this.currentTime);
    }
}

const player = new MusicPlayer();

class PlaylistManager {
    constructor() {
        this.playlists = [];
        this.currentPlaylist = null;
    }

    async createPlaylist(name) {
        try {
            const response = await fetch('/api/playlist/create', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });

            if (response.ok) {
                const playlist = await response.json();
                this.playlists.push(playlist);
                return playlist;
            }
        } catch (error) {
            console.error('Error creating playlist:', error);
        }
        return null;
    }

    async addTrackToPlaylist(playlistId, trackId) {
        try {
            const response = await fetch(`/api/playlist/${playlistId}/add`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ trackId })
            });

            if (response.ok) {
                return true;
            }
        } catch (error) {
            console.error('Error adding track:', error);
        }
        return false;
    }

    async loadPlaylists() {
        try {
            const response = await fetch('/api/playlists', {
                credentials: 'include'
            });

            if (response.ok) {
                this.playlists = await response.json();
                return this.playlists;
            }
        } catch (error) {
            console.error('Error loading playlists:', error);
        }
        return [];
    }

    async deletePlaylist(playlistId) {
        try {
            await fetch(`/api/playlist/${playlistId}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            this.playlists = this.playlists.filter(p => p.id !== playlistId);
            return true;
        } catch (error) {
            console.error('Error deleting playlist:', error);
        }
        return false;
    }
}

const playlistManager = new PlaylistManager();

class Queue {
    constructor() {
        this.tracks = [];
        this.currentIndex = 0;
    }

    async loadQueue() {
        try {
            const response = await fetch('/api/music/queue', {
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                this.tracks = data.queue;
                return this.tracks;
            }
        } catch (error) {
            console.error('Error loading queue:', error);
        }
        return [];
    }

    async addTrack(trackId, position = -1) {
        try {
            const response = await fetch('/api/music/queue/add', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: trackId, position })
            });

            if (response.ok) {
                await this.loadQueue();
                return true;
            }
        } catch (error) {
            console.error('Error adding to queue:', error);
        }
        return false;
    }

    async removeTrack(position) {
        try {
            const response = await fetch('/api/music/queue/remove', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ position })
            });

            if (response.ok) {
                await this.loadQueue();
                return true;
            }
        } catch (error) {
            console.error('Error removing from queue:', error);
        }
        return false;
    }

    async reorderQueue(fromIndex, toIndex) {
        try {
            const response = await fetch('/api/music/queue/reorder', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ from: fromIndex, to: toIndex })
            });

            if (response.ok) {
                await this.loadQueue();
                return true;
            }
        } catch (error) {
            console.error('Error reordering queue:', error);
        }
        return false;
    }

    getCurrentTrack() {
        return this.tracks[this.currentIndex] || null;
    }

    getNextTrack() {
        return this.tracks[this.currentIndex + 1] || null;
    }

    skip() {
        if (this.currentIndex < this.tracks.length - 1) {
            this.currentIndex++;
            return this.getCurrentTrack();
        }
        return null;
    }

    previous() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            return this.getCurrentTrack();
        }
        return null;
    }
}

const queue = new Queue();

class VoteSkip {
    constructor() {
        this.votes = 0;
        this.required = 5;
        this.hasVoted = false;
    }

    async vote() {
        if (this.hasVoted) {
            UI.showNotification('You have already voted', 'error');
            return false;
        }

        try {
            const response = await fetch('/api/music/voteskip', {
                method: 'POST',
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                this.votes = data.votes;
                this.required = data.required;
                this.hasVoted = true;
                this.updateDisplay();
                return true;
            }
        } catch (error) {
            console.error('Error voting skip:', error);
        }
        return false;
    }

    updateDisplay() {
        const ring = document.getElementById('voteSkipRing');
        if (ring) {
            const percentage = (this.votes / this.required) * 100;
            ring.style.background = `conic-gradient(#FF2A2A 0deg, #FF2A2A ${percentage * 3.6}deg, rgba(255, 42, 42, 0.2) ${percentage * 3.6}deg)`;
        }

        const text = document.getElementById('voteSkipText');
        if (text) {
            text.textContent = `${this.votes}/${this.required}`;
        }
    }

    reset() {
        this.votes = 0;
        this.hasVoted = false;
    }
}

const voteSkip = new VoteSkip();

class ServerManager {
    constructor() {
        this.selectedServer = null;
        this.servers = [];
    }

    async loadServers() {
        try {
            const response = await fetch('/api/guilds', {
                credentials: 'include'
            });

            if (response.ok) {
                this.servers = await response.json();
                return this.servers;
            }
        } catch (error) {
            console.error('Error loading servers:', error);
        }
        return [];
    }

    async selectServer(serverId) {
        try {
            const response = await fetch(`/api/guild/${serverId}`, {
                credentials: 'include'
            });

            if (response.ok) {
                this.selectedServer = await response.json();
                sessionStorage.setItem('selectedServer', serverId);
                return this.selectedServer;
            }
        } catch (error) {
            console.error('Error selecting server:', error);
        }
        return null;
    }

    getSelectedServer() {
        const serverId = sessionStorage.getItem('selectedServer');
        if (serverId) {
            return this.servers.find(s => s.id === serverId);
        }
        return this.servers[0] || null;
    }
}

const serverManager = new ServerManager();

// Initialize managers when page loads
document.addEventListener('DOMContentLoaded', async () => {
    await serverManager.loadServers();
    await playlistManager.loadPlaylists();
});
