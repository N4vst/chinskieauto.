# ChińskieAuto.pl - Porównywarka Aut Chińskich

## 🚀 O Projekcie

Platforma B2C do porównywania specyfikacji, cen i opinii o chińskich markach samochodów dostępnych w Polsce. 

**Target:** Polscy kierowcy rozważający zakup auta z Chin (MG, BYD, Omoda, Maxus, etc.)

---

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + shadcn/ui
- **State:** Zustand
- **Database:** PostgreSQL (Supabase)
- **ORM:** Drizzle ORM
- **i18n:** next-intl (PL, EN, DE, CZ)
- **Hosting:** Vercel
- **Image Processing:** API4.AI Background Removal
- **Email:** Resend.com

---

## 📂 Struktura Projektu

```
chinskie-auto/
├── src/
│   ├── app/              # Next.js 15 App Router
│   │   ├── api/         # API endpoints
│   │   ├── layout.tsx   # Root layout ✅
│   │   └── page.tsx     # Homepage ✅
│   ├── components/       # React components
│   ├── db/              # Database schema & connection ✅
│   ├── lib/             # Utilities ✅
│   ├── types/           # TypeScript types ✅
│   └── styles/          # Global CSS ✅
├── public/              # Static assets
├── docs/                # Documentation
├── scripts/             # Seed scripts ✅
└── drizzle/             # Migrations
```

---

## ⚡ Quick Start

```bash
# 1. Instalacja zależności
npm install

# 2. Konfiguracja bazy (patrz SETUP.md)
cp .env.example .env.local
# Dodaj DATABASE_URL

# 3. Migracja i seed
npm run db:push
npm run db:seed

# 4. Development server
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000)

---

## 📊 Aktualny Status

| Faza | Postęp | Status |
|:-----|:-------|:-------|
| **✅ Week 1: Database** | 100% | Complete |
| **🔄 Week 2: Frontend** | 60% | In Progress |
| **⏳ Week 3: SEO** | 0% | Pending |
| **⏳ Week 4: Testing** | 0% | Pending |

**Ukończone:**
- [x] Schemat bazy danych Drizzle ORM
- [x] Seed 60 aut z 15 marek
- [x] Next.js 15 konfiguracja
- [x] Tailwind CSS + brand colors
- [x] Homepage z hero i statystykami
- [x] API endpoints (GET /api/cars, /api/compare)
- [x] TypeScript strict mode

**W trakcie:**
- [ ] Strona listy aut (/cars)
- [ ] Komponenty UI (CarCard, FilterSidebar)
- [ ] Porównywarka (/compare)

---

## 🎨 Design System

### Kolory
- **Primary:** #E63946 (czerwony - dynamizm)
- **Secondary:** #457B9D (niebieski - zaufanie)
- **Neutral Light:** #F1FAEE
- **Neutral Dark:** #1D3557

### Typografia
- **Font:** Inter (Google Fonts)
- **Weights:** 400, 500, 600, 700

---

## 📝 API Endpoints

### GET /api/cars
Lista wszystkich aut z filtrami.

**Query params:**
- `brand` - Filtry marki (np. `MG,BYD`)
- `driveType` - BEV, PHEV, HEV, ICE, ICE+LPG
- `minPrice`, `maxPrice` - Zakres cenowy (PLN)
- `segment` - SUV, Sedan, Kombi
- `sortBy` - price, power, range, acceleration
- `sortOrder` - asc, desc
- `limit`, `offset` - Paginacja

**Przykład:**
```
GET /api/cars?driveType=BEV&maxPrice=150000&sortBy=price
```

### GET /api/cars/[slug]
Szczegóły pojedynczego auta.

**Przykład:**
```
GET /api/cars/mg-zs-hybrid
```

### GET /api/compare
Porównaj 2-4 auta.

**Query params:**
- `slugs` - Slugi oddzielone przecinkami (min. 2, max. 4)

**Przykład:**
```
GET /api/compare?slugs=mg-zs-hybrid,byd-seal,omoda-5-ev
```

---

## 🧠 Zasady Rozwoju

- **DRY Principle**: Wydzielaj komponenty
- **Type Safety**: TypeScript strict, zero `any`
- **Mobile-First**: Responsywność od 375px
- **SEO-Ready**: Meta-tagi na każdej stronie
- **Security**: Drizzle ORM (SQL injection prevention)
- **Testing:** Min. 70% coverage

---

## 👨‍💻 Development Commands

```bash
npm run dev           # Dev server
npm run build         # Production build
npm run lint          # ESLint
npm run type-check    # TypeScript validation
npm run db:studio     # Drizzle Studio GUI
npm run db:push       # Push schema to DB
npm run db:seed       # Seed data
npm test              # Jest tests
```

---

## 🔒 Bezpieczeństwo

- ✅ SQL Injection (Drizzle ORM)
- ✅ XSS Prevention (React auto-escape)
- ✅ HTTPS enforced (Vercel)
- ✅ Security headers (Next.js config)
- ✅ GDPR consent (newsletter)

---

## 📈 KPI (Target: 3 miesiące)

| Metryka | Target |
|:--------|:-------|
| Unikalni użytkownicy | 1000/mies. |
| Średni czas na stronie | > 3 min |
| Współczynnik porównawczy | 40% |
| Kliknięcia dealerów | 15% |

---

## 🌍 Wspierane Marki (15)

MG • BYD • Omoda • Jaecoo • Maxus • BAIC • Exlantix • Jetour • Chery • Leapmotor • NIO • Hongqi • Seres • XPeng • Denza

---

Zbudowany z ❤️ i **Google Antigravity**
