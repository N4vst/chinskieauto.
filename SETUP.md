# ChińskieAuto.pl - Setup Guide

## ✅ Status Ukończenia

**Etap 1: Konfiguracja Bazy Danych - UKOŃCZONY ✅**

Utworzone pliki:
- `src/db/schema.ts` - Schemat Drizzle ORM (2 tabele: cars, newsletter_subscribers)
- `src/db/index.ts` - Konfiguracja połączenia z bazą danych
- `drizzle.config.ts` - Konfiguracja Drizzle Kit do migracji
- `scripts/seed.ts` - Skrypt z 60 modelami aut chińskich
- `package.json` - Wszystkie zależności (Next.js 15, Drizzle, TypeScript)
- `tsconfig.json` - TypeScript strict mode
- `.env.example` - Szablon zmiennych środowiskowych
- `.gitignore` - Konfiguracja Git

---

## 🚀 Quick Start (5 minut)

### 1. Instalacja Zależności

```bash
npm install
```

### 2. Konfiguracja Bazy Danych (Supabase)

1. **Załóż konto na Supabase:**
   - Przejdź do [supabase.com](https://supabase.com)
   - Kliknij "Start your project" (darmowy tier wystarczy)
   - Utwórz nowy projekt (np. `chinskie-auto-pl`)

2. **Pobierz connection string:**
   - W dashboardzie Supabase → Settings → Database
   - Znajdź sekcję "Connection string" → "URI"
   - Skopiuj wartość (format: `postgresql://postgres:[PASSWORD]@...`)

3. **Utwórz plik `.env.local`:**

```bash
# Skopiuj .env.example
cp .env.example .env.local

# Edytuj .env.local i wklej swój connection string
DATABASE_URL="postgresql://postgres:twoje_hasło@db.xyz.supabase.co:5432/postgres"
```

### 3. Migracja Bazy Danych

```bash
# Wygeneruj tabele w bazie danych
npm run db:push
```

**Oczekiwany output:**
```
✅ Everything's fine
```

### 4. Seed Danych (60 Aut)

```bash
npm run db:seed
```

**Oczekiwany output:**
```
🌱 Starting database seed...
📊 Inserting 60 cars into database...
✅ Database seeded successfully!

📈 Summary:
   - Total cars: 60
   - BEV: 35
   - PHEV: 9
   - HEV: 1
   - ICE: 15
   - Featured: 3
   - LPG-ready: 10
```

### 5. Weryfikacja w Drizzle Studio

```bash
npm run db:studio
```

Otwórz https://local.drizzle.studio i sprawdź, czy tabela `cars` ma 60 wierszy! 🎉

---

## 📊 Struktura Bazy Danych

### Tabela: `cars`

| Kolumna | Typ | Opis |
|:--------|:----|:-----|
| `id` | UUID | Primary key (auto-generated) |
| `slug` | VARCHAR(100) | URL-friendly ID (unikalne) |
| `brand` | VARCHAR(50) | Marka (MG, BYD, Omoda...) |
| `model` | VARCHAR(100) | Model (np. "ZS Hybrid+") |
| `segment` | VARCHAR(20) | SUV / Sedan / Kombi / Hatchback |
| `drive_type` | VARCHAR(10) | BEV / PHEV / HEV / ICE / ICE+LPG |
| `price_pln` | INTEGER | Cena (PLN) |
| `power_hp` | INTEGER | Moc (KM) |
| `torque_nm` | INTEGER | Moment obrotowy (Nm) |
| `range_km` | INTEGER | Zasięg elektryczny (km) - tylko BEV/PHEV |
| `battery_kwh` | DECIMAL(5,2) | Pojemność baterii (kWh) |
| `acceleration_0_100` | DECIMAL(4,2) | 0-100 km/h (s) |
| `has_lpg` | BOOLEAN | Możliwość instalacji LPG |
| `dealer_url` | TEXT | Link do dealera |
| `image_url` | TEXT | URL zdjęcia (null w MVP) |
| `is_featured` | BOOLEAN | Wyróżnione (dla Fazy 2) |
| `created_at` | TIMESTAMP | Data utworzenia |
| `updated_at` | TIMESTAMP | Data aktualizacji |

**Indeksy dla wydajności:**
- `idx_price` → szybkie wyszukiwanie po cenie
- `idx_drive_type` → filtrowanie po typie napędu
- `idx_brand` → filtrowanie po marce

### Tabela: `newsletter_subscribers`

| Kolumna | Typ | Opis |
|:--------|:----|:-----|
| `id` | UUID | Primary key (auto-generated) |
| `email` | VARCHAR(255) | Adres email (unikalne) |
| `subscribed_at` | TIMESTAMP | Data zapisu |
| `gdpr_consent` | BOOLEAN | Zgoda RODO |
| `preferences` | JSONB | Preferencje (np. price alerts) |

---

## 🎯 Następne Kroki

### Tydzień 2: Frontend (Next.js + Tailwind)

1. **Konfiguracja Next.js 15:**
   ```bash
   # Utwórz podstawową strukturę
   mkdir -p src/app src/components src/lib
   ```

2. **Tailwind CSS + shadcn/ui:**
   ```bash
   npx shadcn@latest init
   ```

3. **Pierwsze komponenty:**
   - HomePage (`src/app/page.tsx`)
   - CarCard (`src/components/CarCard.tsx`)
   - CompareTable (`src/components/CompareTable.tsx`)

4. **API Endpoints:**
   - `GET /api/cars` - lista wszystkich aut
   - `GET /api/cars/[slug]` - szczegóły pojedynczego auta
   - `POST /api/compare` - porównaj wybrane auta

---

## 🔧 Przydatne Komendy

| Komenda | Opis |
|:--------|:-----|
| `npm run dev` | Start dev server (localhost:3000) |
| `npm run build` | Build produkcyjny |
| `npm run lint` | ESLint check |
| `npm run type-check` | TypeScript validation |
| `npm run db:studio` | Drizzle Studio (GUI) |
| `npm run db:push` | Push schema do bazy (dev) |
| `npm run db:generate` | Generuj migracje |
| `npm run db:migrate` | Aplikuj migracje (prod) |

---

## 📚 TypeScript Types

Eksportowane typy z `src/db/schema.ts`:

```typescript
import { Car, NewCar, DriveType, Segment, Brand } from '@/db/schema';

// Przykład użycia:
const car: Car = {
  id: '...',
  slug: 'mg-zs-hybrid',
  brand: 'MG',
  model: 'ZS Hybrid+',
  driveType: 'HEV',
  pricePln: 119900,
  // ... reszta pól
};

// Filtrowanie po DriveType:
const driveTypes: DriveType[] = ['BEV', 'PHEV', 'HEV'];
```

---

## ❓ FAQ

### 1. Jak dodać nowy model auta?

```typescript
import { db } from '@/db';
import { cars } from '@/db/schema';

await db.insert(cars).values({
  slug: 'nowe-auto',
  brand: 'MG',
  model: 'MG6 Hybrid',
  driveType: 'HEV',
  pricePln: 139900,
  // ... inne pola
});
```

### 2. Jak wykonać zapytanie z filtrowaniem?

```typescript
import { db } from '@/db';
import { cars } from '@/db/schema';
import { eq, and, gte, lte } from 'drizzle-orm';

// Znajdź wszystkie BEV do 150 000 PLN
const evCars = await db
  .select()
  .from(cars)
  .where(
    and(
      eq(cars.driveType, 'BEV'),
      lte(cars.pricePln, 150000)
    )
  )
  .orderBy(cars.pricePln);
```

### 3. Jak zaktualizować dane auta?

```typescript
import { db } from '@/db';
import { cars } from '@/db/schema';
import { eq } from 'drizzle-orm';

await db
  .update(cars)
  .set({ pricePln: 129900, updatedAt: new Date() })
  .where(eq(cars.slug, 'mg-zs-hybrid'));
```

---

## 🔒 Bezpieczeństwo

✅ **Zaimplementowane:**
- PostgreSQL prepared statements (Drizzle ORM)
- TypeScript strict mode (no `any`)
- Environment variables dla sekretów
- HTTPS enforced (Vercel)

⏳ **Do zrobienia w Fazie 2:**
- Rate limiting dla API
- Input validation (Zod schemas)
- CSRF protection
- SQL injection tests

---

## 📞 Support

**Dokumentacja:**
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)

**Issues?**
Zgłoś w repozytorium lub napisz na Slack projektu.

---

**Gotowe! 🎉 Baza danych jest w pełni skonfigurowana i zaseedowana 60 autami.**

**Następny etap:** Stworzenie frontendu z Next.js 15 i Tailwind CSS.
