# ראם ביטוח ופיננסים — כללי עבודה

## מבנה הפרויקט

```
site/
├─ index.html                       ← דף הבית (תמיד בשורש)
├─ pages/
│  ├─ about.html
│  ├─ contact.html
│  ├─ partners.html
│  ├─ privacy-policy.html
│  ├─ services/                     ← עמודי שירות (תבנית אחידה)
│  └─ articles/                     ← כתבות
├─ assets/
│  └─ images/
│     ├─ brand/                     ← logo.jpeg
│     ├─ hero/
│     ├─ partners/
│     ├─ services/
│     ├─ articles/
│     └─ ui/
├─ styles/
│  ├─ main.css                      ← tokens, reset, layout, nav, footer, buttons, forms
│  └─ pages/
│     ├─ home.css                   ← hero, service-cards, about, services-full, faq, blog
│     ├─ about.css                  ← page-hero, story, values, team, approach
│     └─ service.css                ← (עתידי — תבנית לעמודי שירות)
├─ scripts/
│  ├─ core.js                       ← nav, mobile-menu, dropdown, FAB, counter, form
│  └─ pages/
│     ├─ home.js                    ← SERVICES data, FAQ, tweaks panel
│     └─ about.js                   ← services dropdown data לעמוד אודות
├─ snippets/
│  ├─ nav.html                      ← תבנית nav+mobile-menu להעתקה
│  └─ footer.html                   ← תבנית footer+FAB להעתקה
└─ config/
   └─ site.json                     ← נתוני אתר מרכזיים
```

## כללי paths

| עמוד | CSS/JS | assets | links לעמודים אחרים |
|------|--------|--------|---------------------|
| `index.html` | `/styles/...` | `assets/...` | `pages/about.html` |
| `pages/*.html` | `../styles/...` | `../assets/...` | `about.html` / `../index.html` |
| `pages/services/*.html` | `../../styles/...` | `../../assets/...` | `../about.html` / `../../index.html` |

## כל עמוד HTML חדש — head טעינה

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&family=Assistant:wght@300;400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/styles/main.css">
<link rel="stylesheet" href="/styles/pages/{page}.css">
```

```html
<!-- לפני </body> -->
<script src="/scripts/core.js" defer></script>
<script src="/scripts/pages/{page}.js" defer></script>
```

## כללי CSS

- `main.css` — כל CSS שחוזר בשני עמודים או יותר
- `styles/pages/{page}.css` — CSS ייחודי לעמוד בלבד
- **אין** ליצור `<style>` inline בקבצי HTML
- שם קבצי CSS: kebab-case

## כללי JS

- `core.js` — `goto()`, `toggleDropdown()`, `toggleMobileMenu()`, `openWA()`, `submitForm()`, `initCounters()`
- `scripts/pages/home.js` — SERVICES data, renderCards, renderServicesFull, FAQ, tweaks
- `scripts/pages/about.js` — SERVICES_NAV data לדרופדאון בעמוד אודות
- **אין** `<script>` inline בקבצי HTML
- שם קבצים: kebab-case

## הוספת עמוד חדש

1. צור `pages/{name}.html`
2. העתק nav מ-`snippets/nav.html`, עדכן paths
3. העתק footer מ-`snippets/footer.html`, עדכן paths
4. צור `styles/pages/{name}.css` רק אם יש CSS ייחודי
5. צור `scripts/pages/{name}.js` רק אם יש JS ייחודי

## עמוד שירות (תבנית חוזרת)

כל `pages/services/{service}.html` משתמש ב-`styles/pages/service.css` (קובץ אחד משותף לכל עמודי שירות).

## Design Tokens

```
--navy:   #0A1628   --navy-2: #1C3057
--gold:   #C9A961   --gold-2: #E5C77E   --gold-3: #A68948
--bg:     #FFFFFF   --bg-soft: #F7F5EF
--text-dim: #4A5568  --text-muted: #8A93A6
```

## עקביות עיצובית בין עמודים

- כל סקשן שחוזר ביותר מעמוד אחד חייב לשמור על אותו עיצוב כמו בדף הבית, אלא אם הוגדר אחרת במפורש.
- אם מעצבים מחדש סקשן בעמוד אחר, יש להשתמש באותה שפה עיצובית של הסקשן המקביל ב-`index.html`.
- יש לשמור על עקביות מלאה ב:
  - מבנה HTML
  - class names עיקריים
  - spacing
  - typography
  - צבעים
  - כפתורים
  - cards
  - אייקונים
  - grid / layout
  - states כמו hover / active
- אין ליצור וריאציה עיצובית חדשה לסקשן קיים בלי סיבה ברורה.
- מותר לבצע רק התאמות מינוריות ל-content או ל-paths, אבל לא לשנות את השפה הוויזואלית.
- אם סקשן כבר קיים בדף הבית, יש להתייחס אליו כ-reference הראשי לכל עמוד אחר באתר.
- לפני יצירת סקשן חוזר בעמוד אחר, יש לבדוק קודם אם כבר קיימת גרסה שלו בדף הבית ולהתבסס עליה.