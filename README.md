# SPORTZONE — sport mahsulotlari internet-do'koni

Zamonaviy, premium darajadagi sport e-commerce frontend. React + Vite asosida
qurilgan, glassmorphism (blur) effektlari, gradient yorug'liklar, silliq
animatsiyalar va to'liq mobil moslashuv bilan.

**Jonli sayt:** https://oyatulloh089-cmd.github.io/sportzone/
**Manba kodi:** https://github.com/oyatulloh089-cmd/sportzone

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` ni oching.

Ishlab chiqarish uchun yig'ish:

```bash
npm run build
npm run preview
```

## Imkoniyatlar

- **Hero** — katta tipografiya, animatsiyalangan glow/blob effektlar, suzuvchi
  glass kartalar va aylanuvchi badge.
- **Glassmorphism** — navbar, kartalar, drawer va modalda `backdrop-filter`
  blur effektlari.
- **Mahsulotlar katalogi** — toifa filtrlari, qidiruv, saralash, sevimlilar
  filtri va bo'sh natija holati.
- **Savat** — localStorage'da saqlanadi, miqdor boshqaruvi, bepul yetkazish
  progressi, jami hisob-kitob.
- **Quick view** — mahsulot tafsilotlari modali, o'lcham va miqdor tanlash.
- **Sevimlilar** — yurakcha tugmasi, navbar badge'i va alohida filtr.
- **Hafta tanlovi** — real vaqtda ishlaydigan countdown taymer.
- **Animatsiyalar** — IntersectionObserver bilan scroll-reveal, hover glow,
  marquee, counter animatsiyalari.
- **Moslashuv** — 1080 / 960 / 720 / 560 / 380px breakpointlari, mobil menyu.
- **Accessibility** — `aria` atributlari, klaviatura fokusi, ESC bilan yopish,
  `prefers-reduced-motion` qo'llab-quvvatlashi.

## Tuzilma

```
src/
  App.jsx              — asosiy holat (savat, sevimlilar, filtrlash)
  data.js              — mahsulotlar, toifalar, brendlar, narx formatlash
  components/
    Navbar.jsx         — glass navbar + mobil menyu
    Hero.jsx           — bosh sahifa bloki
    Marquee.jsx        — brendlar lentasi
    Categories.jsx     — bento toifalar
    Shop.jsx           — katalog, filtr, qidiruv, saralash
    ProductCard.jsx    — mahsulot kartasi
    Spotlight.jsx      — hafta tanlovi + countdown
    About.jsx          — biz haqimizda + counter statistikasi
    Testimonials.jsx   — mijoz sharhlari
    Newsletter.jsx     — obuna formasi
    Footer.jsx         — footer
    CartDrawer.jsx     — savat drawer
    QuickView.jsx      — mahsulot modali
    Toasts.jsx         — bildirishnomalar
    Reveal.jsx         — scroll-reveal wrapper
    ScrollProgress.jsx — scroll progress chizig'i
  styles/
    base.css           — tokenlar, reset, navbar, umumiy UI
    hero.css           — hero, marquee, toifalar
    shop.css           — katalog va mahsulot kartalari
    panels.css         — spotlight, about, sharhlar, CTA, footer
    ui.css             — savat, modal, toast
    responsive.css     — media queries
```

Eski, statik `index.html` nusxasi `legacy/index-old.html` da saqlangan.
