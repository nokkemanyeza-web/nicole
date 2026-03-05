/* ============================================
   LOVE LETTER WEBSITE - SCRIPT.JS
   Animations, floating hearts, gallery & lightbox
   ============================================ */

// ==================== FLOATING HEARTS ====================
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💕', '💖', '💗', '💓', '❤️', '💘', '💝', '🌹', '✨', '💫'];

    function spawnHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
        heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';

        container.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) heart.parentNode.removeChild(heart);
        }, 18000);
    }

    setInterval(spawnHeart, 2500);
    for (let i = 0; i < 5; i++) {
        setTimeout(spawnHeart, i * 500);
    }
}

// ==================== TWINKLING STARS ====================
function createStars() {
    const container = document.getElementById('starsContainer');
    const count = 80;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = (Math.random() * 2 + 1) + 'px';
        star.style.height = star.style.width;
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        star.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(star);
    }
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
}

// ==================== SCROLL INDICATOR ====================
function initScrollIndicator() {
    const indicator = document.getElementById('scrollIndicator');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            indicator.classList.add('hidden');
        } else {
            indicator.classList.remove('hidden');
        }
    });
}

// ==================== MUSIC TOGGLE ====================
function initMusicToggle() {
    const toggle = document.getElementById('musicToggle');
    let isPlaying = false;

    // Create audio with a romantic instrumental track
    const audio = new Audio();
    audio.loop = true;
    // Using a royalty-free romantic piano track
    audio.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

    toggle.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            toggle.classList.remove('playing');
        } else {
            audio.play().catch(e => {
                console.log('Audio play failed:', e);
            });
            toggle.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
}

// ==================== PARALLAX EFFECT ====================
function initParallax() {
    const hero = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.3;

        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${rate}px)`;
            hero.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
        }
    });
}

// ==================== PHOTO GALLERY & LIGHTBOX ====================
function initGallery() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    // Get all visible photo cards (ones that successfully loaded)
    let visibleCards = [];
    let currentIndex = 0;

    // Wait for images to load, then build the visible cards list
    setTimeout(() => {
        const allCards = document.querySelectorAll('.photo-card');
        allCards.forEach(card => {
            if (card.style.display !== 'none') {
                visibleCards.push(card);
            }
        });

        // Add click handlers to each visible photo
        visibleCards.forEach((card, index) => {
            card.addEventListener('click', () => {
                currentIndex = index;
                openLightbox(card);
            });
        });
    }, 2000);

    function openLightbox(card) {
        const img = card.querySelector('img');
        const caption = card.querySelector('.photo-caption');

        if (img && img.src) {
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption ? caption.textContent : '';
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showNext() {
        if (visibleCards.length === 0) return;
        currentIndex = (currentIndex + 1) % visibleCards.length;
        openLightbox(visibleCards[currentIndex]);
    }

    function showPrev() {
        if (visibleCards.length === 0) return;
        currentIndex = (currentIndex - 1 + visibleCards.length) % visibleCards.length;
        openLightbox(visibleCards[currentIndex]);
    }

    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
}

// ==================== CURSOR SPARKLE (Desktop) ====================
function initCursorSparkle() {
    if (window.innerWidth < 768) return;

    let throttle = false;

    document.addEventListener('mousemove', (e) => {
        if (throttle) return;
        throttle = true;

        setTimeout(() => { throttle = false; }, 100);

        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(232, 67, 147, 0.8), transparent);
            pointer-events: none;
            z-index: 9999;
            animation: sparkleOut 0.8s ease-out forwards;
        `;
        document.body.appendChild(sparkle);

        setTimeout(() => {
            if (sparkle.parentNode) sparkle.parentNode.removeChild(sparkle);
        }, 800);
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleOut {
            0% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(0) translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
}

// ==================== PROMISE GLOW ====================
function initPromiseReveal() {
    const promiseItems = document.querySelectorAll('.promise-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const marker = entry.target.querySelector('.promise-marker');
                if (marker) {
                    marker.style.animation = 'promiseGlow 2s ease-in-out infinite';
                }
            }
        });
    }, { threshold: 0.5 });

    promiseItems.forEach(item => observer.observe(item));

    const style = document.createElement('style');
    style.textContent = `
        @keyframes promiseGlow {
            0%, 100% { box-shadow: 0 0 20px rgba(232, 67, 147, 0.3); }
            50% { box-shadow: 0 0 40px rgba(232, 67, 147, 0.6), 0 0 60px rgba(165, 94, 234, 0.2); }
        }
    `;
    document.head.appendChild(style);
}

// ==================== INITIALIZE EVERYTHING ====================
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    createFloatingHearts();
    initScrollAnimations();
    initScrollIndicator();
    initMusicToggle();
    initParallax();
    initGallery();
    initCursorSparkle();
    initPromiseReveal();

    // Smooth page load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in';

    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});
