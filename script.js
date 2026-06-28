// ===== Lawctopus Landing Page — Premium Interactions =====

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initCountdown();
    initFAQ();
    initCounterAnimation();
    initScrollReveal();
    initSmoothScroll();
    initActiveNavHighlight();
    initCurriculumAccordion();
    initTestimonialsCarousel();
    initHeroAnimations();
    initParallax();
    initButtonRipple();
});

// ===== Sticky Header with Glassmorphism =====
function initHeader() {
    const header = document.getElementById('header');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                header.classList.toggle('scrolled', window.pageYOffset > 60);
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ===== Mobile Menu =====
function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const overlay = document.getElementById('mobile-nav-overlay');
    if (!toggle || !overlay) return;
    const links = overlay.querySelectorAll('.mobile-nav-link');

    function closeMenu() {
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
        const isOpen = overlay.classList.contains('active');
        if (isOpen) {
            closeMenu();
        } else {
            toggle.classList.add('active');
            toggle.setAttribute('aria-expanded', 'true');
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    });

    links.forEach(link => link.addEventListener('click', closeMenu));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeMenu(); });
}

// ===== Countdown Timer =====
function initCountdown() {
    const deadline = new Date('2026-06-30T23:59:59+05:30').getTime();
    const els = {
        days: document.getElementById('countdown-days'),
        hours: document.getElementById('countdown-hours'),
        minutes: document.getElementById('countdown-minutes'),
        seconds: document.getElementById('countdown-seconds')
    };
    if (!els.days) return;

    function update() {
        const diff = Math.max(0, deadline - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);

        function setIfChanged(el, val) {
            const str = String(val).padStart(2, '0');
            if (el.textContent !== str) {
                el.textContent = str;
                el.classList.remove('tick');
                void el.offsetWidth; // Force reflow
                el.classList.add('tick');
            }
        }
        setIfChanged(els.days, d);
        setIfChanged(els.hours, h);
        setIfChanged(els.minutes, m);
        setIfChanged(els.seconds, s);
    }
    update();
    setInterval(update, 1000);
}

// ===== FAQ Accordion =====
function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (!btn || !answer) return;

        btn.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            // Close all
            items.forEach(other => {
                other.classList.remove('active');
                const ob = other.querySelector('.faq-question');
                const oa = other.querySelector('.faq-answer');
                if (ob) ob.setAttribute('aria-expanded', 'false');
                if (oa) oa.style.maxHeight = '0';
            });
            // Open clicked
            if (!isOpen) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

// ===== Counter Animation =====
function initCounterAnimation() {
    const nums = document.querySelectorAll('.stat-number[data-target]');
    if (!nums.length) return;
    let done = false;

    function animate() {
        if (done) return;
        const bar = document.getElementById('stats-bar');
        if (!bar) return;
        const r = bar.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.85 && r.bottom > 0) {
            done = true;
            nums.forEach(el => {
                const target = parseInt(el.dataset.target);
                const duration = 2200;
                const start = performance.now();
                function tick(now) {
                    const p = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - p, 4);
                    el.textContent = Math.round(eased * target).toLocaleString();
                    if (p < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            });
        }
    }
    window.addEventListener('scroll', animate, { passive: true });
    animate();
}

// ===== Scroll Reveal (Fade Up / Left / Right / Scale) =====
function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal, .overview-card, .feature-card, .testimonial-card, .faq-item, .stat-card');
    if (!revealEls.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger siblings
                const parent = entry.target.parentElement;
                const siblings = parent ? Array.from(parent.querySelectorAll('.reveal, .overview-card, .feature-card, .stat-card')) : [];
                const idx = siblings.indexOf(entry.target);
                const delay = idx >= 0 ? idx * 80 : 0;

                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            const id = this.getAttribute('href');
            if (id === '#') return;
            e.preventDefault();
            const target = document.querySelector(id);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== Active Nav Highlight =====
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.dataset.section === id);
                });
            }
        });
    }, { threshold: 0.15, rootMargin: '-80px 0px -50% 0px' });

    sections.forEach(s => observer.observe(s));
}

// ===== Curriculum Accordion =====
function initCurriculumAccordion() {
    const toggles = document.querySelectorAll('.timeline-toggle');
    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.closest('.timeline-content');
            const body = content.querySelector('.timeline-body');
            const isOpen = btn.getAttribute('aria-expanded') === 'true';

            // Close all
            toggles.forEach(other => {
                const oc = other.closest('.timeline-content');
                const ob = oc.querySelector('.timeline-body');
                other.setAttribute('aria-expanded', 'false');
                if (ob) {
                    ob.style.maxHeight = '0';
                    setTimeout(() => { ob.hidden = true; }, 350);
                }
            });

            // Open clicked
            if (!isOpen && body) {
                body.hidden = false;
                btn.setAttribute('aria-expanded', 'true');
                requestAnimationFrame(() => {
                    body.style.maxHeight = body.scrollHeight + 'px';
                });
            }
        });
    });

    // Initialize first item as open
    const firstBody = document.querySelector('.timeline-body');
    if (firstBody) {
        firstBody.hidden = false;
        firstBody.style.maxHeight = firstBody.scrollHeight + 'px';
    }
}

// ===== Testimonials Carousel =====
function initTestimonialsCarousel() {
    const carousel = document.getElementById('testimonials-carousel');
    if (!carousel) return;
    const track = carousel.querySelector('.testimonials-track');
    const cards = Array.from(track.querySelectorAll('.testimonial-card'));
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    if (!cards.length) return;

    let current = 0;
    const total = cards.length;

    // Create dots
    cards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    });
    const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));

    function goTo(idx) {
        current = ((idx % total) + total) % total;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Auto-advance
    let autoplay = setInterval(() => goTo(current + 1), 5000);
    carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
    carousel.addEventListener('mouseleave', () => { autoplay = setInterval(() => goTo(current + 1), 5000); });

    // Touch swipe
    let startX = 0;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
    });
}

// ===== Hero Load Animations =====
function initHeroAnimations() {
    const els = document.querySelectorAll('.animate-on-load');
    els.forEach(el => {
        const delay = parseInt(el.dataset.delay || 0) * 150;
        setTimeout(() => el.classList.add('loaded'), delay + 100);
    });
}

// ===== Subtle Parallax =====
function initParallax() {
    const orbs = document.querySelectorAll('.orb');
    if (!orbs.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const y = window.pageYOffset;
                orbs.forEach((orb, i) => {
                    const speed = (i + 1) * 0.03;
                    orb.style.transform = `translateY(${y * speed}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ===== Button Ripple Effect =====
function initButtonRipple() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'btn-ripple';
            ripple.style.left = (e.clientX - rect.left) + 'px';
            ripple.style.top = (e.clientY - rect.top) + 'px';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}
