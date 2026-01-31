// Header scroll effect
const header = document.querySelector('.header');

function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleScroll, { passive: true });

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('mobile-open');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navLinks?.classList.remove('mobile-open');
        }
    });
});

// Lightbox - Fotoğraflara tıklayınca büyütme
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.dataset.img;
        const title = item.dataset.title;
        if (imgSrc) {
            lightboxImg.src = imgSrc;
            lightboxImg.alt = title;
            lightboxTitle.textContent = title;
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    });
});

function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in effect
document.querySelectorAll('.about-content, .about-visual, .spec-card, .feature-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Ziyaretçi Takibi (IP + Cihaz Bilgisi) =====
// Formspree form ID'nizi aşağıya yazın: formspree.io/f/BURAYA_ID
const FORMSPREEE_FORM_ID = 'BURAYA_FORMPREE_ID';

async function trackVisitor() {
    try {
        // IP adresi (ipify üzerinden)
        const ipRes = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipRes.json();
        const visitorIP = ipData.ip;

        // Cihaz ve tarayıcı bilgisi
        const deviceInfo = {
            ip: visitorIP,
            userAgent: navigator.userAgent,
            dil: navigator.language,
            ekran: `${screen.width}x${screen.height}`,
            platform: navigator.platform,
            cihaz: /Mobile|Android|iPhone|iPad/.test(navigator.userAgent) ? 'Mobil' : 'Masaüstü',
            tarih: new Date().toLocaleString('tr-TR')
        };

        if (FORMSPREEE_FORM_ID && FORMSPREEE_FORM_ID !== 'BURAYA_FORMPREE_ID') {
            const formData = new FormData();
            formData.append('ip', deviceInfo.ip);
            formData.append('cihaz', deviceInfo.cihaz);
            formData.append('tarayici', deviceInfo.userAgent);
            formData.append('ekran', deviceInfo.ekran);
            formData.append('platform', deviceInfo.platform);
            formData.append('dil', deviceInfo.dil);
            formData.append('tarih', deviceInfo.tarih);
            await fetch(`https://formspree.io/f/${FORMSPREEE_FORM_ID}`, {
                method: 'POST',
                body: formData
            });
        }
    } catch (e) {
        console.log('Takip verisi gönderilemedi:', e);
    }
}
trackVisitor();
