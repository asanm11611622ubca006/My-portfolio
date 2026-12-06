/* =========================================
    Portfolio JavaScript - Chandra Kumar S
    High-Performance & Mobile-Optimized
    ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ─── KPI Counter Animation ───
    let kpiAnimated = false;
    function animateKPICounters() {
        if (kpiAnimated) return;
        kpiAnimated = true;

        const counters = document.querySelectorAll('.kpi-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
            const duration = 1600;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease-out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(easeOut * target);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }
            requestAnimationFrame(updateCounter);
        });
    }

    // ─── Prepare bar widths ───
    function prepareBars(selector) {
        const bars = document.querySelectorAll(selector);
        for (let i = 0; i < bars.length; i++) {
            const bar = bars[i];
            const width = bar.getAttribute('data-width');
            if (width) {
                bar.style.setProperty('--target-width', width + '%');
                bar.style.width = '0%';
            }
        }
    }

    // ─── Chart.js Skills Radar Chart ───
    const radarCtx = document.getElementById('skillsRadarChart');
    if (radarCtx && typeof Chart !== 'undefined') {
        new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Python', 'ML', 'Deep Learning', 'LLM/RAG', 'FastAPI', 'React', 'Cloud', 'Databases'],
                datasets: [{
                    label: 'Skill Level',
                    data: [95, 90, 85, 88, 92, 80, 78, 82],
                    backgroundColor: 'rgba(108, 99, 255, 0.2)',
                    borderColor: 'rgba(108, 99, 255, 0.8)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(108, 99, 255, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(108, 99, 255, 1)',
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 800
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            display: false,
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: '#9898b0',
                            font: {
                                size: 10
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // ─── Chart.js Skills Donut Chart ───
    const donutCtx = document.getElementById('skillsDonutChart');
    if (donutCtx && typeof Chart !== 'undefined') {
        new Chart(donutCtx, {
            type: 'doughnut',
            data: {
                labels: ['AI/ML', 'Backend', 'Frontend', 'Cloud', 'Tools'],
                datasets: [{
                    data: [35, 25, 15, 15, 10],
                    backgroundColor: [
                        'rgba(108, 99, 255, 0.8)',
                        'rgba(0, 212, 170, 0.8)',
                        'rgba(255, 107, 157, 0.8)',
                        'rgba(255, 193, 7, 0.8)',
                        'rgba(104, 104, 160, 0.8)'
                    ],
                    borderColor: 'rgba(17, 17, 24, 0.8)',
                    borderWidth: 3,
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                animation: {
                    duration: 800
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#9898b0',
                            padding: 12,
                            font: {
                                size: 10
                            },
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    }
                }
            }
        });
    }

    // ─── Per-Section Scroll Animations via IntersectionObserver ───
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const section = entry.target;
            const id = section.id;
            section.classList.add('is-animating');

            if (id === 'home') {
                animateKPICounters();
            } else if (id === 'skills') {
                prepareBars('.skill-bar-fill, .progress-bar-fill');
            } else if (id === 'experience') {
                prepareBars('.progress-bar-fill');
            }

            sectionObserver.unobserve(section);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('section').forEach(sec => sectionObserver.observe(sec));

    // ─── Particle Background (Lightweight & GPU Efficient) ───
    const canvas = document.getElementById('particleCanvas');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId = null;
        let isVisible = true;
        let canvasWidth = window.innerWidth;
        let canvasHeight = window.innerHeight;

        const isMobileScreen = canvasWidth < 768 || isTouchDevice;
        const particleCount = isMobileScreen ? 20 : 40;
        const maxConnectDistance = 110;
        const maxDistSq = maxConnectDistance * maxConnectDistance;

        let particleMouseX = -9999;
        let particleMouseY = -9999;

        const particleColors = [
            'rgba(139, 92, 246, ',   // purple
            'rgba(6, 182, 212, ',    // teal
            'rgba(244, 114, 182, '   // pink
        ];

        function resizeCanvas() {
            canvasWidth = window.innerWidth;
            canvasHeight = window.innerHeight;
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
        }
        resizeCanvas();

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resizeCanvas, 200);
        }, { passive: true });

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvasWidth;
                this.y = Math.random() * canvasHeight;
                this.size = Math.random() * 1.8 + 0.6;
                this.speedX = (Math.random() - 0.5) * 0.35;
                this.speedY = (Math.random() - 0.5) * 0.35;
                this.opacity = Math.random() * 0.35 + 0.15;
                this.color = particleColors[Math.floor(Math.random() * particleColors.length)] + this.opacity + ')';
            }
            update() {
                // Gentle repel from mouse only on non-touch devices
                if (!isTouchDevice && particleMouseX > 0) {
                    const dx = this.x - particleMouseX;
                    const dy = this.y - particleMouseY;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 10000 && distSq > 0) {
                        const dist = Math.sqrt(distSq);
                        const force = ((100 - dist) / 100) * 0.3;
                        this.x += (dx / dist) * force;
                        this.y += (dy / dist) * force;
                    }
                }

                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0) this.x = canvasWidth;
                else if (this.x > canvasWidth) this.x = 0;
                if (this.y < 0) this.y = canvasHeight;
                else if (this.y > canvasHeight) this.y = 0;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function connectParticles() {
            if (isMobileScreen) return; // Skip line drawing on mobile for battery and rendering speed

            ctx.beginPath();
            ctx.strokeStyle = 'rgba(139, 92, 246, 0.04)';
            ctx.lineWidth = 0.5;

            for (let i = 0; i < particles.length; i++) {
                const pi = particles[i];
                for (let j = i + 1; j < particles.length; j++) {
                    const pj = particles[j];
                    const dx = pi.x - pj.x;
                    const dy = pi.y - pj.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < maxDistSq) {
                        ctx.moveTo(pi.x, pi.y);
                        ctx.lineTo(pj.x, pj.y);
                    }
                }
            }
            ctx.stroke();
        }

        function animateParticles() {
            if (!isVisible) return;
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }

            connectParticles();
            animationId = requestAnimationFrame(animateParticles);
        }

        animateParticles();

        // Pause animation when tab is inactive to preserve battery & CPU
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                isVisible = false;
                if (animationId) cancelAnimationFrame(animationId);
            } else {
                isVisible = true;
                animateParticles();
            }
        });
    }

    // ─── Cursor Glow & Glow Orbs (Desktop Fine Pointer Only) ───
    const cursorGlow = document.getElementById('cursorGlow');
    const glowOrbs = document.querySelectorAll('.interactive-glow');

    if (!isTouchDevice && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = -9999;
        let mouseY = -9999;
        let orbX = [0, 0, 0];
        let orbY = [0, 0, 0];
        let isOrbAnimating = false;
        let hasMouseMoved = false;

        const speeds = [0.12, 0.08, 0.05];
        const offsets = [
            { x: -100, y: -100 },
            { x: 150, y: 50 },
            { x: -50, y: 100 }
        ];

        function stepGlowOrbs() {
            let stillMoving = false;

            glowOrbs.forEach((orb, index) => {
                const targetX = mouseX + offsets[index].x;
                const targetY = mouseY + offsets[index].y;

                const dx = targetX - orbX[index];
                const dy = targetY - orbY[index];

                orbX[index] += dx * speeds[index];
                orbY[index] += dy * speeds[index];

                // GPU translate3d avoids layout reflows entirely
                orb.style.transform = `translate3d(${orbX[index]}px, ${orbY[index]}px, 0)`;

                if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
                    stillMoving = true;
                }
            });

            if (stillMoving) {
                requestAnimationFrame(stepGlowOrbs);
            } else {
                isOrbAnimating = false;
            }
        }

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (!hasMouseMoved) {
                hasMouseMoved = true;
                if (cursorGlow) cursorGlow.style.opacity = '1';
                glowOrbs.forEach(orb => orb.style.opacity = '1');
                orbX = [mouseX - 100, mouseX + 150, mouseX - 50];
                orbY = [mouseY - 100, mouseY + 50, mouseY + 100];
            }

            if (cursorGlow) {
                cursorGlow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            }

            if (!isOrbAnimating) {
                isOrbAnimating = true;
                requestAnimationFrame(stepGlowOrbs);
            }
        }, { passive: true });

        // ─── Magnetic Button Effect ───
        document.querySelectorAll('.btn.magnetic').forEach(btn => {
            let rect = null;

            btn.addEventListener('mouseenter', () => {
                rect = btn.getBoundingClientRect();
            });

            btn.addEventListener('mousemove', (e) => {
                if (!rect) rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate3d(0, 0, 0)';
                rect = null;
            });
        });

        // ─── Project cards 3D tilt effect (smooth & cached) ───
        document.querySelectorAll('.project-card').forEach(card => {
            let cardRect = null;
            let tiltFrame = null;

            card.addEventListener('mouseenter', () => {
                cardRect = card.getBoundingClientRect();
            });

            card.addEventListener('mousemove', (e) => {
                if (!cardRect) cardRect = card.getBoundingClientRect();
                if (tiltFrame) cancelAnimationFrame(tiltFrame);

                tiltFrame = requestAnimationFrame(() => {
                    const x = e.clientX - cardRect.left;
                    const y = e.clientY - cardRect.top;
                    const centerX = cardRect.width / 2;
                    const centerY = cardRect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * -6;
                    const rotateY = ((x - centerX) / centerX) * 6;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
                });
            });

            card.addEventListener('mouseleave', () => {
                if (tiltFrame) cancelAnimationFrame(tiltFrame);
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
                cardRect = null;
            });
        });
    }

    // ─── Navbar Scroll & Progress Bar (Throttled with requestAnimationFrame) ───
    const navbar = document.getElementById('navbar');
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    let scrollTicking = false;

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 60) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                if (scrollProgressBar) {
                    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                    const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
                    scrollProgressBar.style.transform = `scaleX(${progress})`;
                }
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });

    // ─── Mobile Nav Toggle ───
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ─── Active Nav Link via IntersectionObserver (Zero Scroll Reflows) ───
    const navLinksList = document.querySelectorAll('.nav-link');
    const sectionsWithId = document.querySelectorAll('section[id]');

    if (sectionsWithId.length && navLinksList.length) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinksList.forEach(link => {
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, { rootMargin: '-20% 0px -70% 0px' });

        sectionsWithId.forEach(sec => navObserver.observe(sec));
    }

    // ─── Typed Text Effect ───
    const titles = [
        'AI Engineer',
        'ML Developer',
        'Full-Stack AI Builder',
        'Deep Learning Enthusiast',
        'LLM Application Developer'
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedText = document.getElementById('typedText');

    if (typedText) {
        function typeEffect() {
            const current = titles[titleIndex];

            if (!isDeleting) {
                typedText.textContent = current.substring(0, charIndex + 1);
                charIndex++;
                if (charIndex === current.length) {
                    isDeleting = true;
                    setTimeout(typeEffect, 2000);
                    return;
                }
            } else {
                typedText.textContent = current.substring(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    isDeleting = false;
                    titleIndex = (titleIndex + 1) % titles.length;
                }
            }

            const speed = isDeleting ? 40 : 80;
            setTimeout(typeEffect, speed);
        }
        typeEffect();
    }

    // ─── Smooth scroll for anchor links ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ─── Lightbox Functions (Global) ───
function openLightbox(src, caption) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    if (lightbox && img && cap) {
        img.src = src;
        cap.textContent = caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

document.addEventListener('click', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});
