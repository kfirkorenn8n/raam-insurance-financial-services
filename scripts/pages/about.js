/* ============================================================
   ABOUT.JS — Logic specific to pages/about.html
   Covers: services dropdown data (shared with core), counter
   ============================================================ */

const SERVICES_NAV = [
  { name:'ביטוח חיים',    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>' },
  { name:'ביטוח בריאות',  icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>' },
  { name:'מחלות קשות',    icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4.5L6 21l1.5-7.5L2 9h7z"/></svg>' },
  { name:'ביטוח משכנתא',  icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a2 2 0 002 2h10a2 2 0 002-2V10"/></svg>' },
  { name:'תכנון פרישה',   icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' },
  { name:'תכנון פיננסי',  icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M9 17V9m4 8v-5m4 5V7"/></svg>' },
  { name:'תכנון פנסיוני', icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>' }
];

function renderDropdown() {
  const el = document.getElementById('services-dropdown');
  if (!el) return;
  el.innerHTML = SERVICES_NAV.map(s => `
    <a class="nav-dropdown-item" href="../index.html#services">
      <div class="nav-dropdown-icon">${s.icon}</div>
      <div><div class="nav-dropdown-title">${s.name}</div></div>
    </a>
  `).join('');
}

function renderMobileServices() {
  const el = document.getElementById('mobile-services-list');
  if (!el) return;
  el.innerHTML = SERVICES_NAV.map(s => `
    <a class="mobile-menu-sub" href="../index.html#services">${s.name}</a>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderDropdown();
  renderMobileServices();
});
