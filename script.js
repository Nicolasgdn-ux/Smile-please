/* ============================
   NAV — scroll + burger
   ============================ */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
});

burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ============================
   SCROLL ANIMATIONS
   ============================ */
const animEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

animEls.forEach(el => observer.observe(el));

/* ============================
   COUNTER ANIMATION
   ============================ */
function animateCounter(el, target, duration = 1800) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) { start = target; clearInterval(timer); }
        el.textContent = Math.floor(start).toLocaleString();
    }, 16);
}

const statsSection = document.querySelector('.stats');
let countersStarted = false;

const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        document.querySelectorAll('.stats__num').forEach(el => {
            animateCounter(el, parseInt(el.dataset.target));
        });
    }
}, { threshold: 0.5 });

statsObserver.observe(statsSection);

/* ============================
   GALLERY LIGHTBOX
   ============================ */
const galleryItems = Array.from(document.querySelectorAll('.gallery__item'));
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    const item = galleryItems[index];
    lbImg.src = item.querySelector('img').src;
    lbImg.alt = item.querySelector('img').alt;
    lbCaption.textContent = item.querySelector('.gallery__overlay span').textContent;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

function showPrev() {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
}

function showNext() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
}

galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', showPrev);
lbNext.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
});

/* ============================
   TESTIMONIALS SLIDER (mobile)
   ============================ */
const testiTrack = document.getElementById('testiTrack');
const testiDots = document.getElementById('testiDots');
const cards = Array.from(testiTrack.querySelectorAll('.testi__card'));
let currentSlide = 0;
let testiInterval;

function isMobile() { return window.innerWidth < 768; }

function buildDots() {
    testiDots.innerHTML = '';
    if (!isMobile()) return;
    cards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === currentSlide ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        testiDots.appendChild(dot);
    });
}

function goToSlide(index) {
    currentSlide = index;
    if (isMobile()) {
        cards.forEach((c, i) => {
            c.style.display = i === index ? 'block' : 'none';
        });
        testiDots.querySelectorAll('.dot').forEach((d, i) => {
            d.classList.toggle('active', i === index);
        });
    } else {
        cards.forEach(c => (c.style.display = ''));
    }
}

function startAutoSlide() {
    clearInterval(testiInterval);
    if (!isMobile()) return;
    testiInterval = setInterval(() => {
        goToSlide((currentSlide + 1) % cards.length);
    }, 4000);
}

function initTesti() {
    buildDots();
    goToSlide(0);
    startAutoSlide();
}

initTesti();
window.addEventListener('resize', initTesti);

/* ============================
   CONTACT FORM
   ============================ */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate async submission — replace with real endpoint
    setTimeout(() => {
        formSuccess.classList.add('visible');
        contactForm.reset();
        btn.textContent = 'Send Enquiry';
        btn.disabled = false;
        setTimeout(() => formSuccess.classList.remove('visible'), 5000);
    }, 1200);
});

/* ============================
   SMOOTH ANCHOR SCROLL
   ============================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offset, behavior: 'smooth' });
    });
});
