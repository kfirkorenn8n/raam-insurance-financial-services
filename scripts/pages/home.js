/* ============================================================
   HOME.JS — Logic specific to index.html
   Covers: SERVICES data, render functions, FAQ, tweaks panel
   ============================================================ */

const SERVICES = [
  { id:'life',       name:'ביטוח חיים',     short:'ביטחון למשפחה',        desc:'ביטחון כלכלי למשפחתך בכל תרחיש — תוכניות גמישות המותאמות לשלב החיים ולצרכיך האישיים.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>' },
  { id:'health',     name:'ביטוח בריאות',   short:'הגנה מקיפה',            desc:'הגנה מקיפה על בריאותך ומשפחתך — כיסויים לניתוחים, תרופות וטיפולים מתקדמים בארץ ובחו״ל.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>' },
  { id:'critical',   name:'מחלות קשות',     short:'פיצוי חד-פעמי',         desc:'כיסוי מקיף למגוון רחב של מחלות קשות המספק תמיכה כלכלית בעת הצורך ומאפשר התמקדות בהחלמה.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4.5L6 21l1.5-7.5L2 9h7z"/></svg>' },
  { id:'mortgage',   name:'ביטוח משכנתא',   short:'הגנה על הנכס',           desc:'הגנה על הנכס היקר ביותר שלך — פוליסות מותאמות לתנאי המשכנתא, בעלויות נמוכות משמעותית מהצעות הבנק.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10a2 2 0 002 2h10a2 2 0 002-2V10"/></svg>' },
  { id:'retirement', name:'תכנון פרישה',    short:'תכנון לגיל הזהב',        desc:'תכנון מדויק לגיל הזהב — ניתוח צרכים עתידיים, בניית תיק השקעות מאוזן וייעוץ לגבי קצבאות ופנסיה.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' },
  { id:'financial',  name:'תכנון פיננסי',   short:'ניהול חכם של הון',        desc:'מנהלים את הכסף בצורה נכונה — ייעוץ מקצועי להשקעות, חסכונות ותכנון לטווח הקצר, הבינוני והארוך.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M9 17V9m4 8v-5m4 5V7"/></svg>' },
  { id:'pension',    name:'תכנון פנסיוני',  short:'אופטימיזציה פנסיונית',   desc:'בחינת מסלול חיסכון, אופטימיזציית דמי ניהול, והתאמת רכיבי כיסוי — נכות, שארים והפקדות נוספות.',
    icon:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>' }
];

const FAQS = [
  { q:'איך אוכל להתאים את הביטוח שלי לשינויים בחיי?',
    a:'אנו ממליצים לערוך סקירה שנתית של הכיסויים. בכל אירוע משמעותי — נישואין, לידה, שינוי בקריירה — כדאי ליצור קשר עם הסוכן. נדאג להתאים את הפוליסות לנסיבות החדשות, להוסיף או להסיר כיסויים ולוודא שאתה מוגן בצורה הטובה ביותר.' },
  { q:'האם אני יכול לשנות את הפוליסה באמצע תקופת הביטוח?',
    a:'בהחלט. ניתן לבצע שינויים בפוליסה בכל עת. צרו איתנו קשר ונשמח לעזור להתאים את הכיסוי לצרכים המשתנים שלכם. לרוב השינויים נכנסים לתוקף תוך מספר ימי עבודה.' },
  { q:'מה היתרונות של עבודה עם סוכן ביטוח לעומת רכישה ישירה?',
    a:'סוכן ביטוח מספק ייעוץ אובייקטיבי, משווה בין חברות שונות, ומתאים את הפוליסה לצרכיכם האישיים. בנוסף, הסוכן מלווה אתכם לאורך כל חיי הפוליסה ומסייע בעת הגשת תביעות — ללא עלות נוספת.' },
  { q:'תוך כמה זמן אקבל הצעת מחיר?',
    a:'לאחר פגישת היכרות ראשונית (עד 45 דקות), נשלח הצעת מחיר מלאה תוך 48 שעות עסקיות — כולל השוואה בין חברות ביטוח והסבר מפורט על כל סעיף.' },
  { q:'מה קורה במקרה של תביעה?',
    a:'אנו מלווים את בעל הפוליסה לכל אורך תהליך התביעה: הגשת המסמכים, התכתבות עם חברת הביטוח, מיצוי זכויות ובמידת הצורך הפניה ליועץ משפטי או שמאי רפואי. ליווי זה כלול בשירות.' }
];

let servicesOrder = [...SERVICES];

/* ---- Render helpers ---- */

function renderCards() {
  const el = document.getElementById('service-cards');
  if (!el) return;
  el.innerHTML = servicesOrder.slice(0, 6).map((s, i) => `
    <a class="service-card-mini ${i === 0 ? 'featured' : ''}" onclick="goto('services')">
      <div class="service-card-mini-icon">${s.icon}</div>
      <div class="service-card-mini-title">${s.name}</div>
      <div class="service-card-mini-desc">${s.short}</div>
    </a>
  `).join('');
}

function renderServicesFull() {
  const el = document.getElementById('services-full');
  if (!el) return;
  el.innerHTML = servicesOrder.map((s, i) => `
    <a class="service-full" href="pages/services/${s.id}.html">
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

function renderDropdown() {
  const el = document.getElementById('services-dropdown');
  if (!el) return;
  el.innerHTML = servicesOrder.map(s => `
    <a class="nav-dropdown-item" href="pages/services/${s.id}.html">
      <div class="nav-dropdown-icon">${s.icon.replace('width="28" height="28"', 'width="18" height="18"')}</div>
      <div><div class="nav-dropdown-title">${s.name}</div></div>
    </a>
  `).join('');
}

function renderFooterServices() {
  const el = document.getElementById('footer-services');
  if (!el) return;
  el.innerHTML = servicesOrder.map(s => `
    <li><a onclick="goto('services')">${s.name}</a></li>
  `).join('');
}

function renderMobileServices() {
  const el = document.getElementById('mobile-services-list');
  if (!el) return;
  el.innerHTML = servicesOrder.map(s => `
    <div class="mobile-menu-sub" onclick="mobileGoto('services')">${s.name}</div>
  `).join('');
}

/* ---- FAQ ---- */

function renderFaq() {
  const el = document.getElementById('faq-list');
  if (!el) return;
  el.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" data-i="${i}">
      <div class="faq-q" onclick="toggleFaq(${i})">
        <span>${f.q}</span>
        <span class="faq-toggle">+</span>
      </div>
      <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
    </div>
  `).join('');
}

function toggleFaq(i) {
  document.querySelectorAll('.faq-item').forEach((el, idx) => {
    if (idx === i) el.classList.toggle('open');
    else el.classList.remove('open');
  });
}

/* ---- Tweaks Panel ---- */

const TWEAK_DEFAULTS = { palette: 'navy', order: 'default', animations: true };
let tweaks = { ...TWEAK_DEFAULTS };

function applyPalette(p) {
  const r = document.documentElement;
  if (p === 'forest') {
    r.style.setProperty('--navy',   '#0F2A21');
    r.style.setProperty('--navy-2', '#1B4434');
    r.style.setProperty('--gold',   '#C9A961');
    r.style.setProperty('--gold-2', '#E5C77E');
    r.style.setProperty('--gold-3', '#A68948');
  } else if (p === 'plum') {
    r.style.setProperty('--navy',   '#2A1029');
    r.style.setProperty('--navy-2', '#472149');
    r.style.setProperty('--gold',   '#D4B572');
    r.style.setProperty('--gold-2', '#E8CD91');
    r.style.setProperty('--gold-3', '#B09255');
  } else {
    r.style.setProperty('--navy',   '#0A1628');
    r.style.setProperty('--navy-2', '#1C3057');
    r.style.setProperty('--gold',   '#C9A961');
    r.style.setProperty('--gold-2', '#E5C77E');
    r.style.setProperty('--gold-3', '#A68948');
  }
}

function applyTweaks() {
  applyPalette(tweaks.palette);

  document.body.classList.toggle('reduce-motion', !tweaks.animations);

  if (tweaks.order === 'lifecycle') {
    const ids = ['life','mortgage','critical','health','pension','financial','retirement'];
    servicesOrder = ids.map(id => SERVICES.find(s => s.id === id));
  } else if (tweaks.order === 'priority') {
    const ids = ['mortgage','life','health','retirement','pension','financial','critical'];
    servicesOrder = ids.map(id => SERVICES.find(s => s.id === id));
  } else {
    servicesOrder = [...SERVICES];
  }

  renderCards();
  renderServicesFull();
  renderDropdown();
  renderFooterServices();
  renderMobileServices();

  document.querySelectorAll('#palette-opts .tweak-opt').forEach(el => {
    el.classList.toggle('active', el.dataset.palette === tweaks.palette);
  });
  document.querySelectorAll('#order-opts .tweak-opt').forEach(el => {
    el.classList.toggle('active', el.dataset.order === tweaks.order);
  });
  const sw = document.getElementById('anim-switch');
  if (sw) sw.classList.toggle('on', tweaks.animations);
}

function setTweak(key, value) {
  tweaks[key] = value;
  applyTweaks();
  try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: value } }, '*'); } catch(e) {}
}

function initTweaks() {
  const paletteOpts = document.getElementById('palette-opts');
  const orderOpts   = document.getElementById('order-opts');
  const animSwitch  = document.getElementById('anim-switch');

  if (paletteOpts) paletteOpts.addEventListener('click', (e) => {
    const opt = e.target.closest('.tweak-opt');
    if (opt) setTweak('palette', opt.dataset.palette);
  });
  if (orderOpts) orderOpts.addEventListener('click', (e) => {
    const opt = e.target.closest('.tweak-opt');
    if (opt) setTweak('order', opt.dataset.order);
  });
  if (animSwitch) animSwitch.addEventListener('click', () => {
    setTweak('animations', !tweaks.animations);
  });

  window.addEventListener('message', (e) => {
    if (!e.data || typeof e.data !== 'object') return;
    const panel = document.getElementById('tweaks-panel');
    if (!panel) return;
    if (e.data.type === '__activate_edit_mode')   panel.classList.add('visible');
    if (e.data.type === '__deactivate_edit_mode') panel.classList.remove('visible');
  });

  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch(e) {}
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderFaq();
  applyTweaks();
  initTweaks();
});
