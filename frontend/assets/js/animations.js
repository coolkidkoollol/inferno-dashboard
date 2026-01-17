class Animations {
    static init() {
        this.createEmberBackground();
        this.initializeParticleSystem();
    }

    static createEmberBackground() {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        
        const ctx = canvas.getContext('2d');
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const particles = [];
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 2;
                this.vy = (Math.random() - 0.5) * 2;
                this.life = 1;
                this.maxLife = Math.random() * 100 + 50;
                this.size = Math.random() * 3 + 1;
                this.color = ['#FF2A2A', '#FF6A00', '#FFB3B3'][Math.floor(Math.random() * 3)];
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.life -= 0.01;
                
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.life * 0.3;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        const addParticles = () => {
            if (particles.length < 50) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            addParticles();

            for (let i = particles.length - 1; i >= 0; i--) {
                particles[i].update();
                particles[i].draw();
                if (particles[i].life <= 0) {
                    particles.splice(i, 1);
                }
            }

            requestAnimationFrame(animate);
        };

        document.body.appendChild(canvas);
        animate();
    }

    static initializeParticleSystem() {
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.classList.contains('btn')) {
                this.createSparkBurst(e.clientX, e.clientY);
            }
        });
    }

    static createSparkBurst(x, y) {
        for (let i = 0; i < 8; i++) {
            const spark = document.createElement('div');
            spark.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 8px;
                height: 8px;
                background: #FF6A00;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                box-shadow: 0 0 10px #FF2A2A;
            `;
            
            const angle = (i / 8) * Math.PI * 2;
            const tx = Math.cos(angle) * 100;
            const ty = Math.sin(angle) * 100;
            
            spark.style.setProperty('--tx', tx + 'px');
            spark.style.setProperty('--ty', ty + 'px');
            spark.style.animation = `sparkBurst 0.6s ease-out forwards`;
            
            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 600);
        }
    }

    static addPageTransition() {
        const style = document.createElement('style');
        style.textContent = `
            .page {
                opacity: 1;
                transition: opacity 0.3s ease-in-out;
            }
            
            .page.fade-out {
                opacity: 0;
            }
        `;
        document.head.appendChild(style);
    }
}

Animations.init();
