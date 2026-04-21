/* ============================================================
   CORE.JS — Shared logic for all pages
   Covers: nav dropdown, mobile menu, WhatsApp FAB,
           scroll-to-section helper, counter animation
   ============================================================ */

/* ========== SCROLL HELPER ========== */
function goto(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ========== NAV DROPDOWN ========== */
function toggleDropdown(e) {
  e.stopPropagation();
  document.getElementById('services-nav-item').classList.toggle('open');
}

document.addEventListener('click', (e) => {
  const item = document.getElementById('services-nav-item');
  if (item && !e.target.closest('#services-nav-item')) item.classList.remove('open');
});

/* ========== MOBILE MENU ========== */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn  = document.getElementById('nav-hamburger');
  const isOpen = menu.classList.contains('open');
  menu.classList.toggle('open', !isOpen);
  btn.classList.toggle('open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function toggleMobileServices() {
  const list  = document.getElementById('mobile-services-list');
  const arrow = document.getElementById('mobile-services-arrow');
  list.classList.toggle('open');
  if (arrow) arrow.style.transform = list.classList.contains('open') ? 'rotate(180deg)' : '';
}

function mobileGoto(id) {
  toggleMobileMenu();
  setTimeout(() => goto(id), 320);
}

/* ========== WHATSAPP FAB ========== */
function openWA() {
  window.open('https://wa.me/972500000000?text=' + encodeURIComponent('שלום, אשמח לפגישת ייעוץ'), '_blank');
}

/* ========== CONTACT FORM ========== */
function submitForm(e) {
  e.preventDefault();
  const btn  = e.target.querySelector('button[type=submit]');
  const orig = btn.innerHTML;
  btn.innerHTML = '✓ הפנייה נשלחה — נחזור אליכם בהקדם';
  btn.disabled = true;
  btn.style.background = '#2FA960';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.innerHTML = orig;
    btn.disabled = false;
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 4000);
}

/* ========== COUNTER ANIMATION ========== */
function animateCounter(el) {
  const target   = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals) || 0;
  const duration = 1800;
  const start    = performance.now();
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3);
    el.textContent = (ease * target).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toFixed(decimals);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const grid = document.querySelector('.stats-grid');
  if (!grid) return;
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.counter').forEach(animateCounter);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 }).observe(grid);
}

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', initCounters);
