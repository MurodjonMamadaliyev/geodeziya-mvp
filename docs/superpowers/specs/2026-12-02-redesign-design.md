# Geodeziya sayti: dizaynni noldan yangilash (design)

Sana: 2026-12-02. Repo: MurodjonMamadaliyev/geodeziya-mvp (CRA + React 19, react-router 7, i18next, Leaflet, Vercel).

## Intent va sabab
Sayt egasi hozirgi dizaynni o'zgartirmoqchi. Aniq nima yoqmasligini aytmadi, lekin ikkita narsani aniq talab qildi: (1) dizayn geodeziya / texnik ruhda bo'lsin, (2) navbar muammosi tuzatilsin va sayt har qanday ekranda mukammal responsiv bo'lsin. Variantlardan "hamma sahifani noldan yangilash" (C) tanlandi.

Kodda topilgan muammolar (dizaynni shu asosda yozamiz):
- Matnlarning ko'pi 7-10px (yorliqlar 7-8px, asosiy matn 10-12px): o'qish qiyin.
- Umumiy rang/shrift tizimi yo'q: 7 sahifaning har biri o'z CSS'ida o'z ranglariga ega; Header ko'k `#007791`, sahifalar yashil `#405d52`.
- Navbar: 7 ta havola + uzun logo ("GEODESY & GEOINFORMATICS") + til tanlagich bitta qatorda, mobil menyuga o'tish chegarasi 768px. 768-1100px oralig'ida qatorga sig'maydi. Mobil ochilgan menyu `max-height: 440px` bilan kesilishi mumkin (7 havola + til tanlash balandroq, ayniqsa landscape). "Xarita" va "Nomenklatura" bir xil Globe ikonkasida. Menyu ochilganda sahifa skroll qilinadi, Esc bilan yopilmaydi.
- `public/index.html`: sarlavha "React App", `lang="en"`, standart tavsif.

## Maqsadlar
- Yagona dizayn tizimi (CSS o'zgaruvchilar: rang, shrift, oraliq, radius, soya) va hamma sahifalar shu tizimdan foydalanadi.
- Geodeziya ruhi: o'lchov asbobi / topografik xarita estetikasi (kontur chiziqlar, koordinata to'ri, monospace raqamlar, belgi va chizg'ich elementlari).
- O'qiladigan matn: asosiy matn >= 16px (mobil >= 15px), yorliq/mono >= 12px, hech qayerda 12px dan kichik matn yo'q.
- Mukammal responsiv: 320px dan 1920px+ gacha gorizontal skrollsiz; tegiladigan elementlar >= 44px.
- Navbar qayta yozilgan: desktop (>= 1180px) bitta qator; undan kichikda hamburger va to'liq balandlikdagi panel (drawer).
- Uchta tilda (uz, ru, en) matn sig'adi (ruscha so'zlar uzun; layout buzilmasligi kerak).
- Hozirgi funksiyalar buzilmaydi: til almashtirish, Aloqa formasi, Xarita sahifasi, Nomenklatura kalkulyatori.

## Maqsad emas (non-goals)
- Yangi funksiya yoki yangi sahifa qo'shish; kontent/matnni qayta yozish (mavjud tarjimalar saqlanadi, faqat dizayn sig'dirish uchun juda zarur bo'lsa qisqa o'zgartirish).
- Backend (`API/contact.js`, `server.js`), Telegram integratsiyasi, Overpass so'rovlari mantig'ini o'zgartirish.
- TypeScript, Tailwind, yangi UI kutubxona yoki framework'ga o'tish (CRA saqlanadi).
- Production'ni to'g'ridan-to'g'ri o'zgartirish: ish alohida branch'da.

## Anti-maqsad (shu bo'lsa, texnik jihatdan ishlasa ham muvaffaqiyatsizlik)
- Sayt "shablon" ko'rinishida: umumiy gradient, bir xil kartochkalar, ma'nosiz bezak.
- Tushunarsiz yoki o'qib bo'lmaydigan kichik matn, past kontrast (WCAG AA dan past).
- Mobilda gorizontal skroll, kesilgan menyu, sig'masdan chiqib ketgan matn.
- Xarita sahifasi mobilda ishlamay qolishi.

## Cheklovlar
- CRA (react-scripts 5), React 19; build `npm run build` xatosiz o'tishi shart. Vercel `vercel.json` rewrite saqlanadi.
- Shrift yuklash: Google Fonts (tashqi) yoki lokal; uz harflari (oʻ, gʻ), kirill va lotin qo'llanishi shart.
- Mavjud i18n kalitlari (`homePage.*`, `geodesyPage.*`, `gisPage.*`, `projectsPage.*`, `contactPage.*`, `nomenclaturePage.*`, `mapPage.*`) saqlanadi; yangi kalit kerak bo'lsa uchala tilga qo'shiladi.
- Joriy production deploy: branch `update-geografiya`, commit d704908. Ish `redesign-geodeziya` branch'ida.

## Yondashuvlar (ko'rib chiqildi)
- A: umumiy dizayn tizimi + hamma sahifani yangilash (tavsiya etilgan edi).
- B: faqat Header + Bosh sahifa (ichki sahifalar eski qoladi, sayt ikki xil bo'ladi).
- C: noldan qayta yozish. **Egasi tanladi: C.**
- Talqin (mening qarorim, tasdiqlash kerak): C ni "UI qatlamini noldan yozish" deb tushundim. Ya'ni hamma JSX markup va CSS yangidan yoziladi, lekin ishlayotgan mantiq (i18n resurslari, Leaflet/Overpass, nomenklatura hisobi, formani yuborish, API) ko'chirib olinadi, qayta ixtiro qilinmaydi.

## Dizayn qarorlari
Egasi hal qilgan:
- Yo'nalish: texnik, geodeziya ruhida.
- Navbar tuzatilsin; responsiv mukammal bo'lsin.

Mening qarorlarim (egasi o'zgartirishi mumkin):
1. **Mavzu:** qorong'i (graphite/to'q yashil-ko'k fon) asosiy; uzun matnli bo'limlar ("qog'oz" rangidagi och bo'lim) bilan almashadi, shunda o'qish yengil bo'ladi. Och/qorong'i almashtirgich qo'shilmaydi.
2. **Ranglar:** fon `#0c1411` atrofida, matn `#e8efe9`, asosiy urg'u signal-to'q sariq `#f2a93b` (o'lchov belgilari rangi), ikkinchi urg'u `#4fd1b5` (teal). Hammasi `:root` o'zgaruvchilarida, kontrast AA.
3. **Shrift:** Inter (sarlavha va matn; lotin + kirill), JetBrains Mono (koordinata, raqam, yorliqlar). Faqat kerakli vazn va `font-display: swap`.
4. **Geodeziya elementlari:** kontur chiziqlar naqshi (SVG, fon), burchaklardagi kesishma belgilari (crosshair), koordinata yorliqlari (mono), chizg'ich/masshtab chizig'i bo'lim ajratgichlarida. Bezak `aria-hidden`, animatsiya `prefers-reduced-motion` ga bo'ysunadi.
5. **Navbar:** sticky; chap tomonda qisqa logo ("GEO·INFO" belgisi + kichik ekranda faqat belgi, keng ekranda to'liq nom); >= 1180px: 7 havola + UZ/RU/EN bitta qatorda; < 1180px: hamburger, ochilganda to'liq balandlikdagi panel (`100dvh`), ichida katta havolalar (>= 48px), til tanlagich, ochiq paytda sahifa skrolli qulflanadi, Esc va tashqariga bosish yopadi, marshrut o'zgarsa yopiladi, fokus panelga o'tadi va hamburgerga qaytadi. "Xarita" va "Nomenklatura" ikonkalari farqlanadi.
6. **Layout:** yagona `Container` (max 1280px, yon bo'shliq `clamp`), 12 ustunli grid desktopda, 1 ustun mobilda; breakpoint'lar: 480, 768, 1024, 1180, 1440.
7. **Tuzilma:** umumiy komponentlar (`Container`, `Section`, `SectionHeading`, `Button`, `Footer`, `PageHero`) `src/components/` ga; sahifa CSS'lari tokenlarga tayanadi, qiymatlar qayta yozilmaydi. Footer hozir faqat Home'da; yangi dizaynda hamma sahifada umumiy Footer.
8. **Rasmlar:** mavjud Unsplash havolalari va `src/assete/*` saqlanadi, `loading="lazy"`, `width/height` yoki aspect-ratio bilan layout sakramasin.
9. **Index.html:** sarlavha, tavsif, `lang`, `theme-color` yangi dizaynga moslashtiriladi (sarlavha matni uchun mavjud tarjimadagi sayt nomi ishlatiladi).
10. **Tekshiruv:** `npm run build` xatosiz; 360, 390, 768, 1024, 1280, 1536px kengliklarda skrinshot bilan har sahifa (uchala til, ayniqsa RU) ko'zdan kechiriladi; gorizontal skroll yo'qligi avtomatik tekshiriladi. Agar brauzer o'rnatib bo'lmasa, qo'lda tekshirish uchun deploy preview beriladi va shu aytiladi.
11. **Joylash:** branch push qilinsa Vercel preview yaratadi; production'ga faqat egasi tasdiqlagandan keyin (merge) o'tadi.

## Quruvchi tekshiruvidan keyin qo'shilgan qarorlar (mening qarorlarim)
12. **Xarita sahifasi:** to'liq ekranli xarita saqlanadi, umumiy Footer bu sahifada ko'rsatilmaydi (xarita ekranning pastigacha). Xarita plitkalari (basemap) mavjud tanlov bo'yicha qoladi (foydalanuvchi o'zi almashtiradi), lekin xarita ustidagi panel, tugmalar, qidiruv, Leaflet popup va zoom boshqaruvi yangi dizaynga (qorong'i, o'qiladigan shrift) moslashtiriladi. Mobilda panel pastdan chiqadigan varaq (bottom sheet) yoki yig'iladigan panel bo'ladi, xaritani to'sib qo'ymaydi.
13. **Logo belgisi:** yangi rasm fayli kerak emas: SVG belgi (crosshair + "G") komponent ichida chiziladi. Keng ekranda belgi yoniga mavjud `brand` tarjimasi (til bo'yicha) yoziladi, tor ekranda faqat belgi. Yangi i18n kaliti kerak emas.
14. **Sarlavha/tavsif:** `index.html` da o'zbekcha (asosiy til) sarlavha va tavsif turadi; til almashganda `document.title` va `<html lang>` JS orqali yangilanadi.
15. **Git:** ish `/home/claude/geodeziya-mvp` repo'sida, `redesign-geodeziya` branch'i `update-geografiya` (d704908) dan ochilgan va hujjat commit qilingan. Push (Vercel preview) faqat egasi so'raganda yoki rozi bo'lganda qilinadi; production'ga merge'ni ega o'zi qiladi.
16. **Tekshirish vositasi:** Playwright + Chromium o'rnatishga urinib ko'riladi (npm devDependency emas, `/tmp` ichida, repo'ga qo'shilmaydi). O'rnatilmasa, `npm run build` + CSS tekshiruvi qilinadi va egasiga preview havolasi beriladi, buni aniq aytiladi.

## Quruvchiga qoldirilgan
- Aniq piksel o'lchamlari, oraliqlar, animatsiya vaqtlari, kontur naqshining aniq ko'rinishi.
- Komponent nomlari va fayl joylashuvi (yuqoridagi tuzilma doirasida).
- Har sahifaning ichki bo'limlar tartibi (mavjud kontentni saqlagan holda).
- Tarjimadagi juda uzun satrlarni dizaynga moslash usuli.
