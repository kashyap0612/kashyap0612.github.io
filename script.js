document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTypeWriter();
    initRevealOnScroll();
    initScrollSpy();
    initMobileMenu();
    initContactInteractions();
});

/* --- Lightweight Interactive Background Particles --- */
function initParticles() {
    const canvas = document.getElementById('particles-js');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    let particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000)); // Dynamic density
    
    const mouse = {
        x: null,
        y: null,
        radius: 120
    };
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.5 ? '#00f2fe' : '#8b5cf6';
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 4;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0; // reset shadow
        }
        
        update() {
            // Collision with boundaries
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
            
            this.x += this.vx;
            this.y += this.vy;
            
            // Mouse push effect
            if (mouse.x !== null && mouse.y !== null) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    let force = (mouse.radius - dist) / mouse.radius;
                    let angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 2;
                    this.y += Math.sin(angle) * force * 2;
                }
            }
        }
    }
    
    // Initialize array
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Connect lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    // Fade lines out as they get further apart
                    let alpha = (110 - dist) / 110 * 0.12;
                    ctx.strokeStyle = `rgba(79, 172, 254, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
            
            particles[i].update();
            particles[i].draw();
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

/* --- Typing Effect in Hero Section --- */
function initTypeWriter() {
    const textElement = document.querySelector('.typewriter-text');
    if (!textElement) return;
    
    const words = [
        "M.Tech Computer Science student",
        "Systems & Performance Engineer",
        "Machine Learning Developer",
        "Low-level Architecture Enthusiast"
    ];
    
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let speed = 80;
    
    function type() {
        const currentWord = words[wordIdx];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            speed = 40; // delete faster
        } else {
            textElement.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            speed = 85;
        }
        
        if (!isDeleting && charIdx === currentWord.length) {
            // Pause at completion
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            speed = 400; // brief pause before next word
        }
        
        setTimeout(type, speed);
    }
    
    setTimeout(type, 800);
}

/* --- Smooth Fade/Slide In on Scroll --- */
function initRevealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);
    
    reveals.forEach(el => {
        revealObserver.observe(el);
    });
}

/* --- Scroll Spy Navigation Links --- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        // Sticky Header scroll styling
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active links
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

/* --- Mobile Menu Interactions --- */
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!toggle || !navLinks) return;
    
    toggle.addEventListener('click', () => {
        const isOpened = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isOpened);
        
        // Simple class toggle for responsive CSS display
        if (!isOpened) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(6, 9, 19, 0.95)';
            navLinks.style.backdropFilter = 'blur(12px)';
            navLinks.style.padding = '24px';
            navLinks.style.borderBottom = '1px solid var(--border-color)';
            navLinks.style.gap = '20px';
            navLinks.style.alignItems = 'center';
        } else {
            navLinks.style.display = '';
        }
    });
    
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toggle.setAttribute('aria-expanded', 'false');
                navLinks.style.display = '';
            }
        });
    });
    
    // Reset layout on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = '';
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

/* --- Contact Button Helper Actions --- */
function initContactInteractions() {
    const contactMethods = document.querySelectorAll('.contact-method');
    
    contactMethods.forEach(method => {
        method.addEventListener('click', () => {
            const type = method.dataset.type;
            const value = method.querySelector('span').textContent;
            
            if (type === 'email') {
                window.location.href = `mailto:${value}`;
            } else if (type === 'phone') {
                window.location.href = `tel:${value.replace(/\s+/g, '')}`;
            } else {
                navigator.clipboard.writeText(value).then(() => {
                    const originalText = method.querySelector('span').textContent;
                    method.querySelector('span').textContent = 'Copied to Clipboard!';
                    method.style.borderColor = '#00f2fe';
                    setTimeout(() => {
                        method.querySelector('span').textContent = originalText;
                        method.style.borderColor = '';
                    }, 2000);
                });
            }
        });
    });

    // Fix Hire Me button smooth scroll
    const hireMeBtn = document.querySelector('.nav-btn');
    if (hireMeBtn) {
        hireMeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSec = document.getElementById('contact');
            if (contactSec) {
                contactSec.scrollIntoView({ behavior: 'smooth' });
                // Make sure reveal triggers immediately on click
                contactSec.classList.add('active');
            }
        });
    }

    // Fix Email Me Directly button fallback copies to clipboard
    const emailDirectBtn = document.querySelector('.btn-contact');
    if (emailDirectBtn) {
        emailDirectBtn.addEventListener('click', (e) => {
            // Copy email to clipboard first as fallback
            navigator.clipboard.writeText('kashyap10115@gmail.com').then(() => {
                const originalText = emailDirectBtn.textContent;
                emailDirectBtn.textContent = 'Email Copied! Opening Mail...';
                emailDirectBtn.style.boxShadow = '0 0 25px rgba(0, 242, 254, 0.6)';
                setTimeout(() => {
                    emailDirectBtn.textContent = originalText;
                    emailDirectBtn.style.boxShadow = '';
                }, 3000);
            });
        });
    }
}
