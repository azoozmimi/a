- خطة بناء موقع "أبو نواف IPTV"

موقع Landing Page فاخر بتجربة One-Page Scroll، تصميم سينمائي، RTL عربي، مع Framer Motion وأنميشن ثلاثية الأبعاد.

## الهوية البصرية

- **الألوان**: أسود فاخر `#05030D`, بنفسجي نيون `#8B5CF6`, أزرق كهربائي `#00D4FF`, ذهبي خفيف للتمييز
- **التأثيرات**: Glassmorphism, Glow, Animated Gradients, Blur Layers
- **الخطوط**: Cairo / Tajawal للعربية + Orbitron للعناوين الإنجليزية الفخمة
- **الاتجاه**: RTL كامل

## التقنيات (متوافقة مع منصة Lovable)

- **Framework**: TanStack Start (الموجود حالياً) — بديل ممتاز عن Next.js مع SSR
- **Styling**: Tailwind v4 + Design Tokens في `src/styles.css`
- **Animation**: Framer Motion (الأساسي)
- **3D / Particles**: CSS 3D transforms + SVG animated + canvas particles خفيف (بدون Three.js لتفادي ثقل التحميل، يمكن إضافته لاحقاً عند الحاجة)
- **Smooth Scroll**: Lenis
- **الصور**: توليد AI لكل سيرفر/قسم/محادثة واتساب

> ملاحظة: المشروع حالياً على TanStack Start وليس Next.js. هذا أفضل أداءً ويعمل تماماً نفس الفكرة. إن كنت تصرّ على Next.js أخبرني.

## بنية الصفحة (One Page)

```text
┌──────────────────────────────────────┐
│  Navbar ثابت مع Smooth Scroll       │
├──────────────────────────────────────┤
│  1. Hero — فيديو/أنميشن سينمائي     │
│     عنوان ضخم + زرّا CTA + واتساب  │
├──────────────────────────────────────┤
│  2. Features — 8 مميزات متحركة      │
├──────────────────────────────────────┤
│  3. Servers — 8 سيرفرات بصور AI     │
│     (Falcon, Hulk, Vulture, Alfa…)  │
├──────────────────────────────────────┤
│  4. Content Categories — 8 أقسام    │
│     (أفلام/رياضة/مسلسلات/أطفال…)    │
├──────────────────────────────────────┤
│  5. Sports Showcase — لاعبين/مباريات│
├──────────────────────────────────────┤
│  6. Live Streaming — شبيه Netflix   │
├──────────────────────────────────────┤
│  7. Packages — 4 باقات بدون أسعار   │
├──────────────────────────────────────┤
│  8. Testimonials — صور محادثات WA   │
├──────────────────────────────────────┤
│  9. Payment Methods — بنوك ومحافظ   │
├──────────────────────────────────────┤
│  Footer + زر واتساب عائم ثابت       │
└──────────────────────────────────────┘
```

## ملفات المشروع

```text
src/
  styles.css                 # Design tokens (oklch) + RTL + glow utilities
  routes/
    __root.tsx               # SEO عربي + خط Cairo + dir="rtl"
    index.tsx                # تجميع كل الأقسام
  components/
    layout/
      Navbar.tsx             # Glassmorphism + smooth scroll
      Footer.tsx
      WhatsAppFloat.tsx      # زر عائم نابض
      SmoothScroll.tsx       # Lenis wrapper
    sections/
      Hero.tsx               # فيديو + 3D floating screens
      Features.tsx
      Servers.tsx
      Categories.tsx
      SportsShowcase.tsx
      LiveStreaming.tsx
      Packages.tsx
      Testimonials.tsx
      Payments.tsx
    ui/
      GlowCard.tsx
      AnimatedGradient.tsx
      ParticlesBackground.tsx
      SectionHeading.tsx
  assets/
    servers/                 # 8 صور AI للسيرفرات
    categories/              # 8 صور AI للأقسام
    sports/                  # 4-6 صور لاعبين/مباريات
    hero/                    # خلفية hero سينمائية
    testimonials/            # 4-6 صور محادثات واتساب
```

## توليد الصور بالذكاء الاصطناعي

- **Hero**: لقطة سينمائية ملعب + شاشات بث عائمة (premium)
- **8 سيرفرات**: شعار/أيقونة 3D فخمة لكل سيرفر بأسلوب نيون
- **8 فئات محتوى**: بوسترات سينمائية (أفلام/رياضة/مسلسلات/أطفال/عالمية/4K/أنمي/بث مباشر)
- **رياضة**: 4 صور لاعبين بأسلوب dramatic lighting
- **محادثات واتساب**: 4-6 لقطات شاشة واقعية بالعربية تمدح الخدمة

## التفاصيل التقنية الرئيسية

**Design Tokens في `src/styles.css`:**

```css
--background: oklch(0.08 0.02 280);      /* أسود بنفسجي */
--primary: oklch(0.65 0.25 295);         /* بنفسجي نيون */
--accent: oklch(0.75 0.18 230);          /* أزرق كهربائي */
--gold: oklch(0.85 0.12 85);
--gradient-hero: linear-gradient(...);
--glow-primary: 0 0 60px oklch(...);
--glass: backdrop-blur + transparency
```

**أنميشن مفتاحية:**

- Hero: parallax + typewriter + floating cards بـ Framer Motion
- Scroll reveal على كل الأقسام (`whileInView`)
- Server cards: 3D tilt على hover
- Packages: glassmorphism + neon border animation
- Testimonials: محاكاة دخول رسائل واتساب
- Particles خفيفة في الخلفية (canvas)

**واتساب**: كل أزرار CTA + الزر العائم → `https://wa.me/966541689323`

**الأداء والجوال**:

- Mobile-first
- صور مضغوطة + lazy loading
- تقليل Particles على الجوال
- Touch-friendly

**SEO**:

- Title: "أبو نواف IPTV — أقوى اشتراك IPTV عربي وعالمي"
- Meta description عربية
- OG tags + JSON-LD
- H1 واحد، semantic HTML

## نقاط للتأكيد قبل البدء

سأبدأ مباشرة بهذه الافتراضات إلا إذا صحّحتني:

1. الموقع كله عربي RTL (مع بعض المصطلحات الإنجليزية)
2. لا توجد صفحة دفع فعلية — الدفع عبر التواصل بواتساب فقط
3. لا حاجة لـ Backend/قاعدة بيانات الآن
4. سأستخدم TanStack Start بدلاً من Next.js (موجود وأفضل لـ Lovable)

اضغط "Implement plan" لأبدأ التنفيذ.