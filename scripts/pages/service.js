/* ============================================================
   SERVICE.JS — Shared logic for all pages/services/*.html
   ============================================================ */

const SERVICES_NAV = [
  { id:'life',       name:'ביטוח חיים',    href:'life.html',       icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>' },
  { id:'health',     name:'ביטוח בריאות',  href:'health.html',     icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>' },
  { id:'critical',   name:'מחלות קשות',    href:'critical.html',   icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4.5L6 21l1.5-7.5L2 9h7z"/></svg>' },
  { id:'mortgage',   name:'ביטוח משכנתא',  href:'mortgage.html',   icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a2 2 0 002 2h10a2 2 0 002-2V10"/></svg>' },
  { id:'retirement', name:'תכנון פרישה',   href:'retirement.html', icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' },
  { id:'financial',  name:'תכנון פיננסי',  href:'financial.html',  icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M9 17V9m4 8v-5m4 5V7"/></svg>' },
  { id:'pension',    name:'תכנון פנסיוני', href:'pension.html',    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>' }
];

const SERVICES_FULL = [
  { id:'life',       name:'ביטוח חיים',     desc:'ביטחון כלכלי למשפחתך בכל תרחיש — תוכניות גמישות המותאמות לשלב החיים ולצרכיך האישיים.',          href:'life.html',       icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>' },
  { id:'health',     name:'ביטוח בריאות',   desc:'הגנה מקיפה על בריאותך ומשפחתך — כיסויים לניתוחים, תרופות וטיפולים מתקדמים בארץ ובחו״ל.',          href:'health.html',     icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>' },
  { id:'critical',   name:'מחלות קשות',     desc:'כיסוי מקיף למגוון רחב של מחלות קשות המספק תמיכה כלכלית בעת הצורך ומאפשר התמקדות בהחלמה.',        href:'critical.html',   icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4.5L6 21l1.5-7.5L2 9h7z"/></svg>' },
  { id:'mortgage',   name:'ביטוח משכנתא',   desc:'הגנה על הנכס היקר ביותר שלך — פוליסות מותאמות לתנאי המשכנתא, בעלויות נמוכות משמעותית מהצעות הבנק.', href:'mortgage.html',   icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a2 2 0 002 2h10a2 2 0 002-2V10"/></svg>' },
  { id:'retirement', name:'תכנון פרישה',    desc:'תכנון מדויק לגיל הזהב — ניתוח צרכים עתידיים, בניית תיק השקעות מאוזן וייעוץ לגבי קצבאות ופנסיה.',  href:'retirement.html', icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' },
  { id:'financial',  name:'תכנון פיננסי',   desc:'מנהלים את הכסף בצורה נכונה — ייעוץ מקצועי להשקעות, חסכונות ותכנון לטווח הקצר, הבינוני והארוך.',   href:'financial.html',  icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M9 17V9m4 8v-5m4 5V7"/></svg>' },
  { id:'pension',    name:'תכנון פנסיוני',  desc:'בחינת מסלול חיסכון, אופטימיזציית דמי ניהול, והתאמת רכיבי כיסוי — נכות, שארים והפקדות נוספות.',    href:'pension.html',    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>' }
];

/* derive current page id from filename */
const CURRENT_ID = location.pathname.split('/').pop().replace('.html', '');

function renderDropdown() {
  const el = document.getElementById('services-dropdown');
  if (!el) return;
  el.innerHTML = SERVICES_NAV.map(s => `
    <a class="nav-dropdown-item" href="${s.href}">
      <div class="nav-dropdown-icon">${s.icon}</div>
      <div><div class="nav-dropdown-title">${s.name}</div></div>
    </a>
  `).join('');
}

function renderMobileServices() {
  const el = document.getElementById('mobile-services-list');
  if (!el) return;
  el.innerHTML = SERVICES_NAV.map(s => `
    <a class="mobile-menu-sub" href="${s.href}">${s.name}</a>
  `).join('');
}

function renderServicesFull() {
  const el = document.getElementById('services-full');
  if (!el) return;
  el.innerHTML = SERVICES_FULL.map((s, i) => `
    <a class="service-full ${s.id === CURRENT_ID ? 'active-service' : ''}" href="${s.href}">
      <div class="service-full-num">${String(i + 1).padStart(2, '0')}</div>
      <div class="service-full-icon">${s.icon}</div>
      <div class="service-full-title">${s.name}</div>
      <div class="service-full-desc">${s.desc}</div>
      <div class="service-full-more">למידע נוסף
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      </div>
    </a>
  `).join('');
}

function renderFooterServices() {
  const el = document.getElementById('footer-services');
  if (!el) return;
  el.innerHTML = SERVICES_NAV.map(s => `
    <li><a href="${s.href}">${s.name}</a></li>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderDropdown();
  renderMobileServices();
  renderServicesFull();
  renderFooterServices();
});
