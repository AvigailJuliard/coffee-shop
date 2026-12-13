
# ☕ CoffeeShop

<div dir="rtl">

### חנות הקפה והמאפים שלך — Angular Edition

[![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white)](https://rxjs.dev)
[![Vitest](https://img.shields.io/badge/Vitest-4.0-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)

אפליקציית קפה אלגנטית ורספונסיבית, שנבנתה עם Angular 21.  
האתר מאפשר לחקור קטגוריות, לצפות במוצרים, לנהל סל קניות ולעקוב אחר היסטוריית הפעולות.

</div>

<p align="center">
  <img src="./public/assets/demo/coffee-shop-demo.gif" alt="Coffee Shop demo" width="800">
</p>

> **עברית / English:** This README is available in both Hebrew and English.  
> This guide applies equally to the RTL and LTR interfaces.

---

## ✨ Features / תכונות

| Feature / תכונה | Description / תיאור |
|---|---|
| 🧭 **Navigation** / ניווט | חיבור חלק בין אזור אודות, מוצרים, סל, תשלום והיסטוריה |
| ☕ **Product categories** / קטגוריות | קפה, מאפים ושילובי קפה ומאפה |
| 🔎 **Category filtering** / סינון קטגוריות | הצגת מוצרים לפי הקטגוריה הנבחרת |
| 🛒 **Shopping cart** / סל קניות | הוספה, עדכון, הסרה וסיכום הפריטים |
| 💳 **Checkout flow** / תשלום | מסך תשלום ייעודי להזמנה |
| 🧾 **User action history** / היסטוריית פעולות | מעקב וצפייה בפעולות המשתמש |
| 💱 **Price formatting** / תמחור | Pipes מותאמים להצגת מחירים והמרות מטבע |
| 🖼️ **Product gallery** / גלריית מוצרים | תמונות, שם מוצר ותיאור דרך קטלוג תמונות מבוסס נתונים |
| 🧪 **Unit testing** / בדיקות יחידה | תבניות בדיקות עם Vitest ומסגרת Angular |

---

## 🖥️ Preview / תצוגה מקדימה

Start the app locally and open:

```text
http://localhost:4200
```

<div dir="rtl">

**נתיב ראשי:** `/about` נפתח כברירת מחדל.

</div>

| Route / נתיב | Screen / מסך |
|---|---|
| `/about` | אודות / About |
| `/products` | כל המוצרים / All products |
| `/products/:category` | מוצרים לפי קטגוריה / Category view |
| `/cart` | סל הקניות / Shopping cart |
| `/checkout` | תשלום / Checkout |
| `/user-actions` | היסטוריית פעולות / Activity history |

---

## 🚀 Getting Started / התקנה והרצה

### Prerequisites / דרישות מקדימות

- [Node.js](https://nodejs.org/) LTS
- npm
- Angular CLI 21

```bash
npm install -g @angular/cli
```

### Run locally / הרצה מקומית

```bash
git clone <repository-url>
cd coffee-shop
npm install
npm start
```

The development server will be available at:  
לאחר ההפעלה האתר זמין בכתובת:

**http://localhost:4200/**

> The browser reloads automatically when source files change.  
> הדפדפן מתעדכן אוטומטית לאחר שינוי בקבצי המקור.

---

## 🛠️ Available Scripts / פקודות זמינות

| Command / פקודה | Purpose / שימוש |
|---|---|
| `npm start` | מפעיל את שרת פיתוח Angular |
| `npm run build` | בונה גרסת פרודקשן לתיקיית `dist/` |
| `npm run watch` | בונה מחדש בעת שינוי קבצים |
| `npm test` | מריץ בדיקות יחידה עם Vitest |

---

## 🧱 Tech Stack / טכנולוגיות

- **Angular 21** — Standalone Components and Angular Router
- **TypeScript 5.9** — Typed application logic
- **RxJS 7.8** — Reactive patterns
- **Angular Pipes** — Category, price and currency formatting
- **Vitest** — Fast unit testing
- **CSS** — Responsive project styling

---

## 📁 Project Structure / מבנה הפרויקט

```text
src/
├── app/
│   ├── components/
│   │   ├── about/       # About page / אודות
│   │   ├── products/    # Catalog and categories / קטלוג וקטגוריות
│   │   ├── cart/        # Shopping cart / סל קניות
│   │   ├── checkout/    # Checkout flow / תשלום
│   │   └── history/     # Activity history / היסטוריה
│   ├── model/           # Data models / מודלים
│   ├── api.ts           # API-related logic / לוגיקה לשרת
│   ├── cart.ts          # Cart state and operations / ניהול סל
│   ├── products.ts      # Product data and operations / ניהול מוצרים
│   ├── tracking.ts      # User action tracking / מעקב פעולות
│   └── app.routes.ts    # Application routes / מסלולי האתר
├── public/assets/       # Images and menu assets / תמונות ומידע
├── styles.css           # Global styles / עיצובים גלובליים
└── main.ts              # Application bootstrap / טעינת האפליקציה
```

---

## 🌍 RTL & LTR / תמיכה עברית ואנגלית

The project is ready to support bilingual content.  
אפליקציית הפרויקט מוכנה לתמוך בתוכן בשתי שפות:

- Hebrew interface direction: `dir="rtl"`
- English interface direction: `dir="ltr"`
- Hebrew and English labels should be kept in the same data models or language resource files
- CSS can use logical properties such as `margin-inline`, `padding-inline`, `inset-inline` for better RTL support

---

## 🧪 Testing / בדיקות

Run all unit tests:

```bash
npm test
```

Specs are colocated with application components and services for easy maintenance.

---

## 🏗️ Production Build / בניית פרודקשן

```bash
npm run build
```

The optimized build is generated in `dist/`.  
קבצי ההפצה האופטימליים נכתבים לתיקיית `dist/`.

Deploy the contents of the generated output directory to a static host or Angular-compatible server.

---

## 📚 Learn More / המשך לימוד

- [Angular Documentation](https://angular.dev)
- [Angular CLI Reference](https://angular.dev/tools/cli)
- [RxJS Documentation](https://rxjs.dev)
- [Vitest Documentation](https://vitest.dev)

---

<div align="center">

**Built with Angular and a lot of coffee** ☕  
**נבנה עם Angular והרבה קפה** ☕

</div>
