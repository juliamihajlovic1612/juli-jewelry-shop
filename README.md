# Julia Jewelry — Next.js Shop (RSD + Admin Panel)

Live-ready Next.js (App Router) + Tailwind projekat sa jednostavnim **Admin panelom** za ručno ubacivanje fotki i cena (RSD). Podaci se čuvaju u **localStorage**.

## Quick Start (Lokalno)
```bash
npm install
npm run dev
# Otvori http://localhost:3000
```

## Deploy na Vercel (Import Git Repository)
1. Napravi novi GitHub repo i otpremi ove fajlove (ili koristi ZIP).
2. Na https://vercel.com klikni **New Project** → **Import Git Repository** i izaberi repo.
3. **Framework Preset: Next.js** (automatski prepoznaje).
4. Deploy → dobijaš link `https://tvojeime.vercel.app`.

## Struktura
- `app/page.tsx` — glavna stranica, kolekcije, featured, Admin panel (Add/Edit/Delete)
- `components/ui/button.tsx`, `components/ui/card.tsx` — jednostavne UI komponente
- `app/globals.css` + Tailwind config

## Napomene
- Cene su u **RSD** (`Intl.NumberFormat('sr-RS', { currency: 'RSD' })`).
- Admin panel čuva proizvode u **localStorage** (bez servera).
- Za upload slika možeš koristiti direktne URL-ove (Instagram CDN, Imgur, Cloudinary...).

Srećna prodaja! 💎
