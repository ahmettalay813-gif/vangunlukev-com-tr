/* ==========================================================================
   VAN GÜNLÜK EV (vangünlükev.com.tr) — İnteraktif Rezervasyon, Galeri & UX
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header subtle elevation
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile drawer navigation
  const menuToggle = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero photo showcase with smooth switch & auto-advance
  const heroMainImg = document.getElementById('hero-main-img');
  const heroCaption = document.getElementById('hero-photo-caption');
  const heroCounter = document.getElementById('hero-photo-counter');
  const heroThumbs = Array.from(document.querySelectorAll('.showcase__thumb'));
  let heroIdx = 0;

  function setHeroSlide(idx) {
    if (!heroMainImg || !heroThumbs.length) return;
    heroIdx = (idx + heroThumbs.length) % heroThumbs.length;
    const btn = heroThumbs[heroIdx];
    const src = btn.dataset.src;
    const caption = btn.dataset.caption;

    heroMainImg.style.opacity = '0.35';
    setTimeout(() => {
      heroMainImg.src = src;
      heroMainImg.alt = caption;
      if (heroCaption) heroCaption.textContent = caption;
      if (heroCounter) heroCounter.textContent = `${heroIdx + 1} / ${heroThumbs.length}`;
      heroMainImg.style.opacity = '1';
    }, 150);

    heroThumbs.forEach((t, i) => t.classList.toggle('active', i === heroIdx));
  }

  if (heroThumbs.length) {
    let heroTimer = setInterval(() => setHeroSlide(heroIdx + 1), 5200);
    const resetHeroTimer = () => {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => setHeroSlide(heroIdx + 1), 5200);
    };
    heroThumbs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        setHeroSlide(idx);
        resetHeroTimer();
      });
    });
  }

  // 4. Smart Instant WhatsApp Reservation Builder (with Date Picker)
  const resType = document.getElementById('res-type');
  const resDuration = document.getElementById('res-duration');
  const resDate = document.getElementById('res-date');
  const resGuests = document.getElementById('res-guests');
  const resWaBtn = document.getElementById('res-whatsapp-btn');

  if (resDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    resDate.min = `${yyyy}-${mm}-${dd}`;
    if (!resDate.value) resDate.value = `${yyyy}-${mm}-${dd}`;
  }

  function updateWhatsAppQuoteLink() {
    if (!resWaBtn) return;
    const typeVal = resType ? resType.value : '2+1 Aile Evi';
    const durVal = resDuration ? resDuration.value : 'Günlük Kiralama';
    const guestsVal = resGuests ? resGuests.value : '3-4 Kişi';
    const datePart = resDate && resDate.value ? ` Giriş tarihi: ${resDate.value.split('-').reverse().join('.')}.` : '';
    const msg = `Merhaba, vangünlükev.com.tr sitesinden yazıyorum. ${durVal} için ${typeVal} (${guestsVal}) müsaitlik ve fiyat bilgisi alabilir miyim?${datePart}`;
    resWaBtn.href = `https://wa.me/905523992065?text=${encodeURIComponent(msg)}`;
  }

  [resType, resDuration, resDate, resGuests].forEach((el) => {
    if (el) el.addEventListener('change', updateWhatsAppQuoteLink);
  });
  updateWhatsAppQuoteLink();

  // 5. Room filter pills (1+1 / 2+1 / 3+1)
  const roomFilters = document.querySelectorAll('[data-room-filter]');
  const roomCards = document.querySelectorAll('.room-card[data-room]');
  roomFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.roomFilter;
      roomFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      roomCards.forEach((card) => {
        const show = target === 'all' || card.dataset.room === target;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 6. Gallery category filter pills
  const galleryFilters = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  galleryFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.galleryFilter;
      galleryFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      galleryItems.forEach((item) => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  // 7. Fullscreen Lightbox Gallery (Click + Keyboard + Swipe)
  const lightbox = document.getElementById('gallery-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  let activeGalleryList = galleryItems;
  let currentLbIdx = 0;

  function openLightbox(idx) {
    if (!lightbox || !activeGalleryList.length) return;
    currentLbIdx = (idx + activeGalleryList.length) % activeGalleryList.length;
    const item = activeGalleryList[currentLbIdx];
    lbImg.src = item.dataset.src;
    lbImg.alt = item.dataset.caption;
    lbCaption.textContent = item.dataset.caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      activeGalleryList = galleryItems.filter((el) => !el.classList.contains('is-hidden'));
      const idx = activeGalleryList.indexOf(item);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(currentLbIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(currentLbIdx + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentLbIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentLbIdx + 1);
  });

  // 8. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const t = other.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
