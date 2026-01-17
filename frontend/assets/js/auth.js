class Auth {
    constructor() {
        this.user = null;
        this.guilds = [];
    }

    async init() {
        const token = sessionStorage.getItem('auth_token');
        if (token) {
            await this.getCurrentUser();
        }
    }

    async getCurrentUser() {
        try {
            const response = await fetch('/api/auth/user', {
                credentials: 'include'
            });
            if (response.ok) {
                this.user = await response.json();
                await this.getGuilds();
                return true;
            }
        } catch (error) {
            console.error('Error getting current user:', error);
        }
        return false;
    }

    async getGuilds() {
        try {
            const response = await fetch('/api/guilds', {
                credentials: 'include'
            });
            if (response.ok) {
                this.guilds = await response.json();
            }
        } catch (error) {
            console.error('Error getting guilds:', error);
        }
    }

    async login() {
        try {
            const response = await fetch('/api/auth/login', {
                credentials: 'include'
            });
            const data = await response.json();
            window.location.href = data.authUrl;
        } catch (error) {
            console.error('Login error:', error);
        }
    }

    async logout() {
        try {
            await fetch('/api/auth/logout', {
                method: 'GET',
                credentials: 'include'
            });
            this.user = null;
            this.guilds = [];
            sessionStorage.removeItem('auth_token');
            window.location.href = '/';
        } catch (error) {
            console.error('Logout error:', error);
        }
    }

    isAuthenticated() {
        return this.user !== null;
    }

    getUser() {
        return this.user;
    }

    getGuildList() {
        return this.guilds;
    }
}

const auth = new Auth();
