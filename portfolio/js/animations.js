/**
 * animations.js
 * Manages particle simulation, typing scripts, counter triggers, and viewport scroll reveals.
 */

// Scroll Reveal Management
const ScrollReveal = {
    init() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.12
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Once animated, we can stop observing this element
                    this.observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            this.observer.observe(el);
        });

        // Initialize progress bars trigger
        this.initProgressBars();
        // Initialize counter tick triggers
        this.initCounters();
    },

    refresh() {
        // Re-read reveal elements (e.g. after projects filter)
        const revealElements = document.querySelectorAll('.reveal:not(.reveal-active)');
        revealElements.forEach(el => {
            this.observer.observe(el);
        });
    },

    initProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar-fill');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('data-width');
                    entry.target.style.width = width;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => observer.observe(bar));

        // Circular indicators
        const circles = document.querySelectorAll('.circle-bar');
        const circleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const percent = entry.target.getAttribute('data-percent');
                    // Calculate stroke-dashoffset for SVG circle
                    // Radius is 30, circumference is 2 * PI * r = ~188.4
                    const offset = 188.4 - (188.4 * percent / 100);
                    entry.target.style.strokeDashoffset = offset;
                    circleObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        circles.forEach(circle => circleObserver.observe(circle));
    },

    initCounters() {
        const counterCards = document.querySelectorAll('.stat-count');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-target'), 10);
                    const duration = 2000; // 2 seconds animate
                    const stepTime = 30;
                    const steps = duration / stepTime;
                    const increment = target / steps;
                    let current = 0;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            el.textContent = target;
                            clearInterval(timer);
                        } else {
                            el.textContent = Math.floor(current);
                        }
                    }, stepTime);

                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counterCards.forEach(c => observer.observe(c));
    }
};

// Custom Typewriter Simulation
class TypeWriter {
    constructor(element, words, wait = 3000) {
        this.element = element;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        const currentIdx = this.wordIndex % this.words.length;
        const fullTxt = this.words[currentIdx];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.element.innerHTML = `<span class="txt-cursor-wrap">${this.txt}</span>`;

        let typeSpeed = 80;
        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Particle System Simulation
class ParticleBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationFrame = null;
        
        // Settings matching user preferences
        this.enabled = StorageManager.getSetting('particles-enabled', true);
        this.maxParticles = 80;
        this.connectionDist = 120;
        this.mouse = { x: null, y: null, radius: 150 };

        this.init();
    }

    init() {
        if (!this.canvas) return;
        this.resize();
        this.setupColors();
        this.createParticles();
        
        // Listeners
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('themeChanged', () => this.setupColors());
        
        const hero = document.getElementById('hero');
        if (hero) {
            hero.addEventListener('mousemove', (e) => {
                const rect = this.canvas.getBoundingClientRect();
                this.mouse.x = e.clientX - rect.left;
                this.mouse.y = e.clientY - rect.top;
            });
            hero.addEventListener('mouseleave', () => {
                this.mouse.x = null;
                this.mouse.y = null;
            });
        }

        // Toggle handling from custom UI toggle
        window.addEventListener('settingChanged', (e) => {
            if (e.detail.key === 'particles-enabled') {
                this.enabled = e.detail.value;
                if (this.enabled) {
                    this.start();
                } else {
                    this.stop();
                }
            }
        });

        if (this.enabled) {
            this.start();
        }
    }

    setupColors() {
        const theme = StorageManager.getTheme();
        if (theme === 'dark') {
            this.particleColor = 'rgba(99, 102, 241, 0.4)';  // Slate Indigo
            this.lineColor = 'rgba(59, 130, 246, 0.08)';      // Blue Highlight
        } else {
            this.particleColor = 'rgba(79, 70, 229, 0.25)';  // Rich Indigo
            this.lineColor = 'rgba(14, 165, 233, 0.08)';      // Light blue
        }
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        
        // Adaptive density based on resolution
        if (this.canvas.width < 768) {
            this.maxParticles = 35;
            this.connectionDist = 90;
        } else {
            this.maxParticles = 80;
            this.connectionDist = 125;
        }
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                size: Math.random() * 2.5 + 1
            });
        }
    }

    draw() {
        if (!this.enabled) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Render & Move
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            
            // Mouse push/pull physics
            if (this.mouse.x !== null) {
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    // Push particles away from mouse
                    p.x -= (dx / dist) * force * 1.5;
                    p.y -= (dy / dist) * force * 1.5;
                }
            }

            p.x += p.vx;
            p.y += p.vy;

            // Bounce off edges
            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            // Constrain positions
            p.x = Math.max(0, Math.min(this.canvas.width, p.x));
            p.y = Math.max(0, Math.min(this.canvas.height, p.y));

            // Draw dot
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = this.particleColor;
            this.ctx.fill();

            // Check bindings with other particles
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.connectionDist) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    // Fade stroke line as particles pull apart
                    const opacity = (1 - (dist / this.connectionDist)) * 0.8;
                    this.ctx.strokeStyle = this.lineColor.replace('0.08', (opacity * 0.12).toFixed(3));
                    this.ctx.lineWidth = 0.8;
                    this.ctx.stroke();
                }
            }
        }

        this.animationFrame = requestAnimationFrame(() => this.draw());
    }

    start() {
        if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
        this.createParticles();
        this.draw();
    }

    stop() {
        if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

// Global hook for setup on document completion
document.addEventListener('DOMContentLoaded', () => {
    // Start reveals
    ScrollReveal.init();
    
    // Bind global variable reference
    window.ScrollReveal = ScrollReveal;

    // Start typewriter
    const typeWrap = document.querySelector('.typewriter-target');
    if (typeWrap) {
        const wordArr = JSON.parse(typeWrap.getAttribute('data-words'));
        new TypeWriter(typeWrap, wordArr, 2500);
    }

    // Start particles background
    new ParticleBackground('particle-canvas');
});
