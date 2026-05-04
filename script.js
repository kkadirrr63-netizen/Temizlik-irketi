/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ===== SCROLL SPY ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => spyObserver.observe(s));

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('tr-TR') + (target >= 100 ? '+' : '');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, entry.target.dataset.delay || 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .why-feature, .pricing-card, .review-card, .step-card, .why-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  el.dataset.delay = (i % 3) * 80;
  revealObserver.observe(el);
});

/* ===== REVIEWS SLIDER ===== */
const slider = document.getElementById('reviewsSlider');
const cards = slider ? Array.from(slider.children) : [];
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
const visibleCount = () => window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;

function buildDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  const total = Math.ceil(cards.length / visibleCount());
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === currentSlide ? ' active' : '');
    dot.setAttribute('aria-label', `Sayfa ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(index) {
  const total = Math.ceil(cards.length / visibleCount());
  currentSlide = (index + total) % total;
  const vc = visibleCount();
  cards.forEach((card, i) => {
    const inView = i >= currentSlide * vc && i < (currentSlide + 1) * vc;
    card.style.display = inView ? '' : 'none';
  });
  dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function initSlider() {
  buildDots();
  goToSlide(0);
}

document.getElementById('sliderPrev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('sliderNext')?.addEventListener('click', () => goToSlide(currentSlide + 1));

// Auto-play
let autoPlay = setInterval(() => goToSlide(currentSlide + 1), 4000);
slider?.addEventListener('mouseenter', () => clearInterval(autoPlay));
slider?.addEventListener('mouseleave', () => { autoPlay = setInterval(() => goToSlide(currentSlide + 1), 4000); });

window.addEventListener('resize', initSlider);
initSlider();

/* ===== FAQ ===== */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    // Close all
    document.querySelectorAll('.faq-q').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });
    // Open clicked if was closed
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.classList.add('open');
    }
  });
});

/* ===== PRICING TOGGLE ===== */
const toggleSingle = document.getElementById('toggleSingle');
const toggleMonthly = document.getElementById('toggleMonthly');

function updatePrices(mode) {
  document.querySelectorAll('.price-amount').forEach(el => {
    const val = parseInt(el.dataset[mode]);
    el.textContent = '₺' + val.toLocaleString('tr-TR');
  });
  document.querySelector('.price-period').textContent = mode === 'monthly' ? '/ay' : '/ziyaret';
}

toggleSingle?.addEventListener('click', () => {
  toggleSingle.classList.add('active');
  toggleMonthly.classList.remove('active');
  updatePrices('single');
});

toggleMonthly?.addEventListener('click', () => {
  toggleMonthly.classList.add('active');
  toggleSingle.classList.remove('active');
  updatePrices('monthly');
});

/* ===== CONTACT FORM ===== */
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = 'Gönderiliyor...';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('formSuccess').classList.add('show');
    this.reset();
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg> Teklif Gönder';
    btn.disabled = false;
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 6000);
  }, 1200);
});

/* ===== SCROLL TO TOP ===== */
document.getElementById('scrollTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== BEFORE / AFTER SLIDER ===== */
document.querySelectorAll('.ba-slider-wrap').forEach(wrap => {
  const after = wrap.querySelector('.ba-after');
  const handle = wrap.querySelector('.ba-handle');
  let dragging = false;

  function setPos(x) {
    const rect = wrap.getBoundingClientRect();
    let pct = Math.min(Math.max((x - rect.left) / rect.width * 100, 2), 98);
    after.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = pct + '%';
  }

  handle.addEventListener('mousedown', e => { dragging = true; e.preventDefault(); });
  handle.addEventListener('touchstart', e => { dragging = true; }, { passive: true });
  document.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX); });
  document.addEventListener('touchmove', e => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
  document.addEventListener('mouseup', () => dragging = false);
  document.addEventListener('touchend', () => dragging = false);
  wrap.addEventListener('click', e => setPos(e.clientX));
});

/* ===== PRICE CALCULATOR ===== */
function calcUpdate() {
  const serviceBtn = document.querySelector('#calcService .calc-opt.active');
  const freqBtn = document.querySelector('#calcFreq .calc-opt.active');
  const area = parseInt(document.getElementById('areaSlider')?.value || 80);
  if (!serviceBtn || !freqBtn) return;

  const base = parseInt(serviceBtn.dataset.base);
  const mult = parseFloat(freqBtn.dataset.mult);
  const areaFactor = 1 + (area - 80) / 80 * 0.5;
  let extras = 0;
  const extraItems = [];

  document.querySelectorAll('#calcExtras input:checked').forEach(cb => {
    const price = parseInt(cb.dataset.price);
    extras += price;
    extraItems.push({ label: cb.parentElement.textContent.trim().replace(/\+₺\d+/, '').trim(), price });
  });

  const subtotal = Math.round(base * areaFactor * mult);
  const total = subtotal + extras;

  const priceEl = document.getElementById('calcPrice');
  if (priceEl) priceEl.textContent = '₺' + total.toLocaleString('tr-TR');

  const breakdown = document.getElementById('calcBreakdown');
  if (breakdown) {
    breakdown.innerHTML = `
      <div class="calc-breakdown-item"><span>Temel fiyat</span><span>₺${subtotal.toLocaleString('tr-TR')}</span></div>
      ${extraItems.map(e => `<div class="calc-breakdown-item"><span>${e.label}</span><span>+₺${e.price}</span></div>`).join('')}
    `;
  }

  // Update slider gradient
  const slider = document.getElementById('areaSlider');
  if (slider) {
    const pct = (area - 30) / (400 - 30) * 100;
    slider.style.background = `linear-gradient(to right, var(--blue) 0%, var(--blue) ${pct}%, var(--border) ${pct}%)`;
  }
}

document.querySelectorAll('#calcService .calc-opt, #calcFreq .calc-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.calc-options').querySelectorAll('.calc-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    calcUpdate();
  });
});

document.getElementById('areaSlider')?.addEventListener('input', function () {
  const v = document.getElementById('areaVal');
  if (v) v.textContent = this.value;
  calcUpdate();
});

document.querySelectorAll('#calcExtras input').forEach(cb => {
  cb.addEventListener('change', calcUpdate);
});

calcUpdate();

/* ===== BOOKING CALENDAR ===== */
let calDate = new Date();
let selectedDate = null;
let selectedTime = null;

function renderCalendar() {
  const titleEl = document.getElementById('calTitle');
  const daysEl = document.getElementById('calDays');
  if (!titleEl || !daysEl) return;

  const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  titleEl.textContent = `${months[calDate.getMonth()]} ${calDate.getFullYear()}`;

  const firstDay = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
  const lastDay = new Date(calDate.getFullYear(), calDate.getMonth() + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7; // Mon=0
  const today = new Date(); today.setHours(0,0,0,0);

  daysEl.innerHTML = '';

  for (let i = 0; i < startDow; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-day empty';
    daysEl.appendChild(empty);
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    const btn = document.createElement('button');
    btn.className = 'cal-day';
    btn.textContent = d;
    const thisDate = new Date(calDate.getFullYear(), calDate.getMonth(), d);
    const isPast = thisDate < today;
    const isSunday = thisDate.getDay() === 0;

    if (isPast || isSunday) {
      btn.classList.add(isPast ? 'past' : 'disabled');
      btn.disabled = true;
    } else {
      if (thisDate.getTime() === today.getTime()) btn.classList.add('today');
      if (selectedDate && thisDate.getTime() === selectedDate.getTime()) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        selectedDate = thisDate;
        selectedTime = null;
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        document.getElementById('bookingConfirm').style.display = 'none';
        renderCalendar();
      });
    }
    daysEl.appendChild(btn);
  }
}

document.getElementById('calPrev')?.addEventListener('click', () => {
  calDate.setMonth(calDate.getMonth() - 1);
  renderCalendar();
});
document.getElementById('calNext')?.addEventListener('click', () => {
  calDate.setMonth(calDate.getMonth() + 1);
  renderCalendar();
});

document.querySelectorAll('.time-slot:not(.disabled)').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!selectedDate) { alert('Lütfen önce bir tarih seçin.'); return; }
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    btn.classList.add('selected');
    selectedTime = btn.dataset.time;
    const confirm = document.getElementById('bookingConfirm');
    const selected = document.getElementById('bookingSelected');
    const days = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
    if (confirm && selected) {
      selected.textContent = `📅 ${days[selectedDate.getDay()]}, ${selectedDate.getDate()} — ⏰ ${selectedTime}`;
      confirm.style.display = 'flex';
    }
  });
});

document.getElementById('bookingSubmit')?.addEventListener('click', () => {
  const name = document.getElementById('bookingName')?.value.trim();
  const phone = document.getElementById('bookingPhone')?.value.trim();
  if (!name || !phone) { alert('Lütfen adınızı ve telefonunuzu girin.'); return; }
  const days = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  document.getElementById('bookingConfirm').style.display = 'none';
  const success = document.getElementById('bookingSuccess');
  const successText = document.getElementById('bookingSuccessText');
  if (success && successText) {
    successText.textContent = `${name}, ${days[selectedDate.getDay()]} ${selectedDate.getDate()} tarihinde saat ${selectedTime}'de randevunuz onaylandı. Sizi arayacağız!`;
    success.style.display = 'flex';
  }
});

renderCalendar();

/* ===== COOKIE BANNER ===== */
const cookieBanner = document.getElementById('cookieBanner');
if (!localStorage.getItem('cookieConsent') && cookieBanner) {
  setTimeout(() => cookieBanner.classList.add('show'), 1500);
}
document.getElementById('cookieAccept')?.addEventListener('click', () => {
  localStorage.setItem('cookieConsent', 'accepted');
  cookieBanner.classList.remove('show');
});
document.getElementById('cookieDecline')?.addEventListener('click', () => {
  localStorage.setItem('cookieConsent', 'declined');
  cookieBanner.classList.remove('show');
});

/* ===== EXIT INTENT POPUP ===== */
const exitPopup = document.getElementById('exitPopup');
let exitShown = false;

document.addEventListener('mouseleave', e => {
  if (e.clientY < 10 && !exitShown && !sessionStorage.getItem('exitShown')) {
    exitShown = true;
    sessionStorage.setItem('exitShown', '1');
    exitPopup?.classList.add('show');
  }
});

document.getElementById('exitPopupClose')?.addEventListener('click', () => exitPopup?.classList.remove('show'));
document.getElementById('exitPopupSkip')?.addEventListener('click', () => exitPopup?.classList.remove('show'));
exitPopup?.addEventListener('click', e => { if (e.target === exitPopup) exitPopup.classList.remove('show'); });

document.getElementById('popupSubmit')?.addEventListener('click', () => {
  const phone = document.getElementById('popupPhone')?.value.trim();
  if (!phone) return;
  document.querySelector('.popup-form').style.display = 'none';
  document.getElementById('popupSuccess').style.display = 'block';
  setTimeout(() => exitPopup?.classList.remove('show'), 3000);
});

/* ===== SOCIAL PROOF TOASTS ===== */
const toasts = [
  { initials: 'AY', name: 'Ayşe Y.', action: 'randevu aldı', location: 'Kadıköy' },
  { initials: 'MK', name: 'Murat K.', action: 'teklif istedi', location: 'Beşiktaş' },
  { initials: 'ZD', name: 'Zeynep D.', action: 'randevu aldı', location: 'Şişli' },
  { initials: 'EÖ', name: 'Emre Ö.', action: 'hizmet aldı', location: 'Ataşehir' },
];
let toastIndex = 0;
const spToast = document.getElementById('spToast');

function showToast() {
  if (!spToast) return;
  const t = toasts[toastIndex % toasts.length];
  toastIndex++;
  spToast.querySelector('.sp-avatar').textContent = t.initials;
  spToast.querySelector('.sp-text strong').textContent = t.name;
  spToast.querySelector('.sp-text span').textContent = `${t.location} • az önce ${t.action}`;
  spToast.classList.add('show');
  setTimeout(() => spToast.classList.remove('show'), 4000);
}

document.getElementById('spClose')?.addEventListener('click', () => spToast?.classList.remove('show'));
setTimeout(() => { showToast(); setInterval(showToast, 12000); }, 5000);
