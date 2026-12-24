document.addEventListener('DOMContentLoaded', () => {
    initLeaves();
    initTypeWriter();
    initRevealOnScroll();
    initScrollSpy();
    initMobileMenu();
    initContactInteractions();
});

/* --- Falling Maple Leaves --- */
function mapleLeafPath() {
    const lobes = [[-130, 0.45], [-86, 0.78], [-42, 0.95], [0, 1.1], [42, 0.95], [86, 0.78], [130, 0.45]];
    const at = (deg, r) => {
        const a = (deg - 90) * Math.PI / 180;
        return [Math.cos(a) * r, Math.sin(a) * r];
    };
    const path = new Path2D();
    path.moveTo(...at(180, 0.12));
    lobes.forEach(([deg, len], i) => {
        path.quadraticCurveTo(...at(deg - 15, len * 0.6), ...at(deg, len));
        const next = lobes[i + 1];
        const valley = next ? at((deg + next[0]) / 2, 0.27) : at(180, 0.12);
        path.quadraticCurveTo(...at(deg + 15, len * 0.6), ...valley);
    });
    path.closePath();
    return path;
}

function initLeaves() {
    const canvas = document.getElementById('leaves');
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    const leafPath = mapleLeafPath();
    const colors = ['#d6402b', '#b52f2a', '#d9662c', '#b9792f'];
    let width, height, ratio;

    function resize() {
        ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
    }

    function makeLeaf(anywhere) {
        const size = 7 + Math.random() * 12;
        return {
            x: Math.random() * width,
            y: anywhere ? Math.random() * height : -30,
            size,
            fall: 0.25 + size * 0.03,
            drift: 0.1 + Math.random() * 0.3,
            phase: Math.random() * Math.PI * 2,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.015,
            color: colors[Math.floor(Math.random() * colors.length)]
        };
    }

    resize();
    window.addEventListener('resize', resize);
    const leaves = Array.from({ length: width < 768 ? 12 : 26 }, () => makeLeaf(true));

    let last = performance.now();
    function animate(now) {
        const step = Math.min((now - last) / 16.7, 3);
        last = now;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);
        leaves.forEach((leaf, i) => {
            leaf.phase += 0.012 * step;
            leaf.y += leaf.fall * step;
            leaf.x += (leaf.drift + Math.sin(leaf.phase) * 0.6) * step;
            leaf.angle += leaf.spin * step;
            if (leaf.y > height + 30 || leaf.x > width + 30) leaves[i] = makeLeaf(false);

            ctx.save();
            ctx.translate(leaf.x, leaf.y);
            ctx.rotate(leaf.angle);
            ctx.scale(leaf.size * (0.55 + 0.45 * Math.abs(Math.cos(leaf.phase))), leaf.size);
            ctx.globalAlpha = 0.35 + leaf.size / 45;
            ctx.fillStyle = ctx.strokeStyle = leaf.color;
            ctx.fill(leafPath);
            ctx.lineWidth = 0.07;
            ctx.beginPath();
            ctx.moveTo(0, 0.1);
            ctx.quadraticCurveTo(0.05, 0.5, 0.15, 0.85);
            ctx.stroke();
            ctx.restore();
        });
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

/* --- Typing Effect in Hero Section --- */
function initTypeWriter() {
    const textElement = document.querySelector('.typewriter-text');
    if (!textElement || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    const words = [
        "M.Tech Computer Science student",
        "C and C++ systems programmer",
        "Edge machine learning developer",
        "Computer architecture enthusiast"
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
        threshold: 0.05,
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
        
        navLinks.classList.toggle('open', !isOpened);
    });
    
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toggle.setAttribute('aria-expanded', 'false');
                navLinks.classList.remove('open');
            }
        });
    });
    
    // Reset layout on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('open');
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
                    method.style.borderColor = '#f0914d';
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
                emailDirectBtn.style.boxShadow = '0 0 0 3px rgba(240, 145, 77, 0.5)';
                setTimeout(() => {
                    emailDirectBtn.textContent = originalText;
                    emailDirectBtn.style.boxShadow = '';
                }, 3000);
            });
        });
    }
}
