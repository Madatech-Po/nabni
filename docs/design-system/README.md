# يَنبوع — Brand Guidelines & Design System
**v2.0 — Material Design 3 Foundation**

---

## 1. المشروع

**يَنبوع** (Yanboo) منصة تعليمية تربط الأسر الخليجية بالمعلمين والمدرسين المختصين.  
الاسم مستوحى من "الينبوع" — مصدر التعلم الأصيل.

| التفصيل | القيمة |
|---------|--------|
| الجمهور | الأسر في دول الخليج العربي |
| اللهجة | خليجي عام (محايد) |
| دول الإطلاق | السعودية · الإمارات · الكويت · قطر · البحرين · عُمان |
| المنصة | Next.js 14 · MUI v5 · Supabase |

---

## 2. نظام الألوان — Material Design 3

يَنبوع يعتمد نظام **Material Design 3 Color System** بالكامل.  
كل لون له "دور" (Role) محدد — لا تستخدم ألوان البراند الخام مباشرة في الكود.

### 2.1 الأدوار الأساسية (Core Color Roles)

| الدور | Dark | Light | الاستخدام |
|-------|------|-------|-----------|
| `primary` | `#7dd3c8` | `#157a68` | CTA buttons, FAB, active states |
| `on-primary` | `#003731` | `#ffffff` | نص فوق primary |
| `primary-container` | `#1a8f7a` | `#a8f0e6` | Chips, selected cards |
| `on-primary-container` | `#ccfaf4` | `#002420` | نص فوق primary-container |
| `secondary` | `#b2cbc7` | `#4a6762` | Secondary buttons, filters |
| `on-secondary` | `#1d3532` | `#ffffff` | نص فوق secondary |
| `secondary-container` | `#334b48` | `#cde8e3` | Badges, tags |
| `on-secondary-container` | `#cde8e3` | `#05201d` | نص فوق secondary-container |
| `tertiary` | `#f5c97d` | `#7a5900` | Gold accent، highlights، نقطة اللوجو |
| `on-tertiary` | `#402d00` | `#ffffff` | نص فوق tertiary |
| `tertiary-container` | `#5a3f00` | `#ffefc4` | Gold backgrounds |
| `on-tertiary-container` | `#ffefc4` | `#261900` | نص فوق tertiary-container |
| `error` | `#ffb4ab` | `#ba1a1a` | Errors, destructive actions |
| `on-error` | `#690005` | `#ffffff` | نص فوق error |
| `error-container` | `#93000a` | `#ffdad6` | Error backgrounds |
| `on-error-container` | `#ffdad6` | `#410002` | نص فوق error-container |

### 2.2 أدوار السطح (Surface Roles)

| الدور | Dark | Light | الاستخدام |
|-------|------|-------|-----------|
| `surface` | `#0f1a24` | `#f5faf9` | الخلفية الرئيسية للصفحة |
| `on-surface` | `#dde4e2` | `#171d1c` | النص الرئيسي |
| `surface-variant` | `#3f4947` | `#dbe5e2` | حدود، dividers |
| `on-surface-variant` | `#bec9c6` | `#3f4947` | نصوص ثانوية، placeholders |
| `surface-container-lowest` | `#0a1520` | `#ffffff` | أعمق خلفية |
| `surface-container-low` | `#162130` | `#eff5f3` | بطاقات خفيفة |
| `surface-container` | `#1a2730` | `#e9f0ee` | البطاقات الرئيسية |
| `surface-container-high` | `#243036` | `#e3eae8` | Dialogs, bottom sheets |
| `surface-container-highest` | `#2e3b40` | `#dde4e2` | Navigation bar |
| `outline` | `#899390` | `#6f7977` | حدود inputs |
| `outline-variant` | `#3f4947` | `#bec9c6` | Dividers خفيفة |
| `inverse-surface` | `#dde4e2` | `#2b3230` | Snackbars |
| `inverse-on-surface` | `#2b3230` | `#eff5f3` | نص فوق inverse surface |
| `inverse-primary` | `#1a8f7a` | `#7dd3c8` | نص على inverse surface |
| `scrim` | `#000000` | `#000000` | Modal overlays |

### 2.3 ألوان البراند الخام (للمرجع فقط)

> ⚠️ لا تستخدم هذه الألوان مباشرة في الكود — استخدم الأدوار أعلاه.

| الاسم | Hex | الملاحظة |
|-------|-----|----------|
| Teal (Primary Source) | `#1a8f7a` | مصدر لون primary |
| Navy | `#0f2d45` | مصدر surface-container-lowest (dark) |
| Gold (Tertiary Source) | `#e8a435` | مصدر tertiary |

---

## 3. الطباعة — M3 Type Scale

### 3.1 الخطوط

| الغرض | الخط | الوزن |
|--------|------|-------|
| اللوجو | Playpen Sans Arabic | 800 |
| الواجهة | Cairo | 400 / 600 / 700 |

**تحميل الخطوط (next/font):**
```ts
import { Cairo } from 'next/font/google';
import localFont from 'next/font/local';

export const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-ui',
});
```

### 3.2 سلم الحجوم (M3 Type Scale)

| الدور | الحجم | الارتفاع | الوزن | الاستخدام |
|-------|--------|----------|-------|-----------|
| Display Large | 57px | 64px | 400 | Hero sections — نادر |
| Display Medium | 45px | 52px | 400 | Landing page headlines |
| Display Small | 36px | 44px | 400 | Section intros |
| Headline Large | 32px | 40px | 700 | عناوين الصفحات |
| Headline Medium | 28px | 36px | 700 | عناوين الأقسام |
| Headline Small | 24px | 32px | 700 | Card titles |
| Title Large | 22px | 28px | 700 | App bar titles |
| Title Medium | 16px | 24px | 600 | List item headers |
| Title Small | 14px | 20px | 600 | Chip labels |
| Body Large | 16px | 24px | 400 | النص الرئيسي |
| Body Medium | 14px | 20px | 400 | نص ثانوي |
| Body Small | 12px | 16px | 400 | Captions |
| Label Large | 14px | 20px | 700 | Button text |
| Label Medium | 12px | 16px | 600 | Overlines |
| Label Small | 11px | 16px | 600 | Badge text |

---

## 4. الشكل — M3 Shape Scale

| الدور | القيمة | الاستخدام |
|-------|--------|-----------|
| None | 0px | عناصر بلا radius |
| Extra Small | 4px | Chips صغيرة |
| Small | 8px | Text fields, inputs |
| Medium | 12px | Cards, dialogs |
| Large | 16px | Bottom sheets, side sheets |
| Extra Large | 28px | FAB, navigation drawer |
| Full | 999px | Buttons, chips دائرية |

---

## 5. الارتفاع — M3 Elevation (Tonal)

M3 يعبر عن الارتفاع بـ **tonal overlay** (طبقة لون primary) لا بالظل فقط.

| المستوى | Overlay | الاستخدام |
|---------|---------|-----------|
| Level 0 | 0% | Surface عادي |
| Level 1 | 5% | Cards, navigation bar |
| Level 2 | 8% | FAB, top app bar |
| Level 3 | 11% | Navigation drawer |
| Level 4 | 12% | Dialogs |
| Level 5 | 14% | Modals |

---

## 6. MUI Theme — كود كامل

```ts
// theme.ts
import { createTheme } from '@mui/material/styles';

// M3 Color Tokens — Dark Mode (Default)
const m3Dark = {
  primary:                '#7dd3c8',
  onPrimary:              '#003731',
  primaryContainer:       '#1a8f7a',
  onPrimaryContainer:     '#ccfaf4',
  secondary:              '#b2cbc7',
  onSecondary:            '#1d3532',
  secondaryContainer:     '#334b48',
  onSecondaryContainer:   '#cde8e3',
  tertiary:               '#f5c97d',
  onTertiary:             '#402d00',
  tertiaryContainer:      '#5a3f00',
  onTertiaryContainer:    '#ffefc4',
  error:                  '#ffb4ab',
  onError:                '#690005',
  errorContainer:         '#93000a',
  onErrorContainer:       '#ffdad6',
  background:             '#0f1a24',
  onBackground:           '#dde4e2',
  surface:                '#0f1a24',
  onSurface:              '#dde4e2',
  surfaceVariant:         '#3f4947',
  onSurfaceVariant:       '#bec9c6',
  outline:                '#899390',
  outlineVariant:         '#3f4947',
  inverseSurface:         '#dde4e2',
  inverseOnSurface:       '#2b3230',
  inversePrimary:         '#1a8f7a',
  surfaceContainerLowest: '#0a1520',
  surfaceContainerLow:    '#162130',
  surfaceContainer:       '#1a2730',
  surfaceContainerHigh:   '#243036',
  surfaceContainerHighest:'#2e3b40',
};

export const theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'dark',
    primary:   { main: m3Dark.primary,   contrastText: m3Dark.onPrimary },
    secondary: { main: m3Dark.secondary, contrastText: m3Dark.onSecondary },
    error:     { main: m3Dark.error,     contrastText: m3Dark.onError },
    background:{ default: m3Dark.background, paper: m3Dark.surfaceContainer },
    text: {
      primary:   m3Dark.onSurface,
      secondary: m3Dark.onSurfaceVariant,
    },
    divider: m3Dark.outlineVariant,
  },
  typography: {
    fontFamily: '"Cairo", "Helvetica Neue", Arial, sans-serif',
    // M3 Type Scale
    displayLarge:   { fontSize: '57px', lineHeight: '64px', fontWeight: 400 },
    displayMedium:  { fontSize: '45px', lineHeight: '52px', fontWeight: 400 },
    displaySmall:   { fontSize: '36px', lineHeight: '44px', fontWeight: 400 },
    h1: { fontSize: '32px', lineHeight: '40px', fontWeight: 700 }, // Headline Large
    h2: { fontSize: '28px', lineHeight: '36px', fontWeight: 700 }, // Headline Medium
    h3: { fontSize: '24px', lineHeight: '32px', fontWeight: 700 }, // Headline Small
    h4: { fontSize: '22px', lineHeight: '28px', fontWeight: 700 }, // Title Large
    h5: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 }, // Title Medium
    h6: { fontSize: '14px', lineHeight: '20px', fontWeight: 600 }, // Title Small
    body1:   { fontSize: '16px', lineHeight: '24px', fontWeight: 400 },
    body2:   { fontSize: '14px', lineHeight: '20px', fontWeight: 400 },
    caption: { fontSize: '12px', lineHeight: '16px', fontWeight: 400 },
    button:  { fontSize: '14px', lineHeight: '20px', fontWeight: 700 },
    overline:{ fontSize: '12px', lineHeight: '16px', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12, // M3 Medium (default for cards)
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999, // M3 Full
          textTransform: 'none',
          fontWeight: 700,
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12, // M3 Medium
          backgroundColor: m3Dark.surfaceContainer,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8 }, // M3 Small
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 8 } }, // M3 Small
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 28 }, // M3 Extra Large
      },
    },
    MuiFab: {
      styleOverrides: {
        root: { borderRadius: 16 }, // M3 Large
      },
    },
  },
});
```

---

## 7. CSS Custom Properties

```css
/* globals.css */
:root {
  /* M3 Color Roles — Dark (Default) */
  --md-sys-color-primary:                  #7dd3c8;
  --md-sys-color-on-primary:               #003731;
  --md-sys-color-primary-container:        #1a8f7a;
  --md-sys-color-on-primary-container:     #ccfaf4;
  --md-sys-color-secondary:                #b2cbc7;
  --md-sys-color-on-secondary:             #1d3532;
  --md-sys-color-secondary-container:      #334b48;
  --md-sys-color-on-secondary-container:   #cde8e3;
  --md-sys-color-tertiary:                 #f5c97d;
  --md-sys-color-on-tertiary:              #402d00;
  --md-sys-color-tertiary-container:       #5a3f00;
  --md-sys-color-on-tertiary-container:    #ffefc4;
  --md-sys-color-error:                    #ffb4ab;
  --md-sys-color-on-error:                 #690005;
  --md-sys-color-error-container:          #93000a;
  --md-sys-color-on-error-container:       #ffdad6;
  --md-sys-color-surface:                  #0f1a24;
  --md-sys-color-on-surface:               #dde4e2;
  --md-sys-color-surface-variant:          #3f4947;
  --md-sys-color-on-surface-variant:       #bec9c6;
  --md-sys-color-surface-container-lowest: #0a1520;
  --md-sys-color-surface-container-low:    #162130;
  --md-sys-color-surface-container:        #1a2730;
  --md-sys-color-surface-container-high:   #243036;
  --md-sys-color-surface-container-highest:#2e3b40;
  --md-sys-color-outline:                  #899390;
  --md-sys-color-outline-variant:          #3f4947;
  --md-sys-color-inverse-surface:          #dde4e2;
  --md-sys-color-inverse-on-surface:       #2b3230;
  --md-sys-color-inverse-primary:          #1a8f7a;
  --md-sys-color-scrim:                    #000000;

  /* M3 Shape Scale */
  --md-sys-shape-none:         0px;
  --md-sys-shape-extra-small:  4px;
  --md-sys-shape-small:        8px;
  --md-sys-shape-medium:       12px;
  --md-sys-shape-large:        16px;
  --md-sys-shape-extra-large:  28px;
  --md-sys-shape-full:         999px;

  /* M3 Spacing */
  --md-sys-spacing-1:  4px;
  --md-sys-spacing-2:  8px;
  --md-sys-spacing-3:  12px;
  --md-sys-spacing-4:  16px;
  --md-sys-spacing-5:  20px;
  --md-sys-spacing-6:  24px;
  --md-sys-spacing-8:  32px;
  --md-sys-spacing-10: 40px;
  --md-sys-spacing-12: 48px;

  /* Typography */
  --font-logo: "Playpen Sans Arabic", cursive;
  --font-ui:   "Cairo", "Helvetica Neue", Arial, sans-serif;
}

[data-theme="light"] {
  --md-sys-color-primary:                  #157a68;
  --md-sys-color-on-primary:               #ffffff;
  --md-sys-color-primary-container:        #a8f0e6;
  --md-sys-color-on-primary-container:     #002420;
  --md-sys-color-secondary:                #4a6762;
  --md-sys-color-on-secondary:             #ffffff;
  --md-sys-color-secondary-container:      #cde8e3;
  --md-sys-color-on-secondary-container:   #05201d;
  --md-sys-color-tertiary:                 #7a5900;
  --md-sys-color-on-tertiary:              #ffffff;
  --md-sys-color-tertiary-container:       #ffefc4;
  --md-sys-color-on-tertiary-container:    #261900;
  --md-sys-color-error:                    #ba1a1a;
  --md-sys-color-on-error:                 #ffffff;
  --md-sys-color-error-container:          #ffdad6;
  --md-sys-color-on-error-container:       #410002;
  --md-sys-color-surface:                  #f5faf9;
  --md-sys-color-on-surface:               #171d1c;
  --md-sys-color-surface-variant:          #dbe5e2;
  --md-sys-color-on-surface-variant:       #3f4947;
  --md-sys-color-surface-container-lowest: #ffffff;
  --md-sys-color-surface-container-low:    #eff5f3;
  --md-sys-color-surface-container:        #e9f0ee;
  --md-sys-color-surface-container-high:   #e3eae8;
  --md-sys-color-surface-container-highest:#dde4e2;
  --md-sys-color-outline:                  #6f7977;
  --md-sys-color-outline-variant:          #bec9c6;
  --md-sys-color-inverse-surface:          #2b3230;
  --md-sys-color-inverse-on-surface:       #eff5f3;
  --md-sys-color-inverse-primary:          #7dd3c8;
}
```

---

## 8. اللوجو

### الوصف
الكلمة "يَنبوع" مكتوبة بخط **Playpen Sans Arabic** (وزن 800) + نقطة ذهبية (`tertiary`) تحت حرف النون أو بجانبها كنقطة مياه.

### قواعد الاستخدام
| القاعدة | التفصيل |
|---------|---------|
| الحد الأدنى للحجم | 32px ارتفاعاً |
| مساحة الحماية | ½ ارتفاع اللوجو من كل الجهات |
| خلفيات مسموحة | `surface` / `surface-container` / `primary-container` |
| لا تعدّل | الوزن أو اللون أو النسبة |
| النقطة الذهبية | دائماً `var(--md-sys-color-tertiary)` |

### أحجام قياسية
```
logo-xl: 64px — صفحة البداية (hero)
logo-lg: 48px — header / navbar
logo-md: 42px — email header
logo-sm: 32px — favicon backdrop
```

---

## 9. الأيقونات

**المكتبة:** Material Symbols Rounded (Google)  
**السبب:** متوافق تماماً مع M3 — يدعم Optical Size و Grade و Fill

```tsx
// تثبيت
// npm i @mui/icons-material
// أو Material Symbols variable font عبر Google Fonts

// مثال استخدام
import SchoolRounded from '@mui/icons-material/SchoolRounded';
<SchoolRounded sx={{ color: 'var(--md-sys-color-primary)' }} />
```

---

## 10. المكونات — أنماط M3

### الأزرار

| النوع | الاستخدام | لون الخلفية | لون النص |
|-------|-----------|-------------|---------|
| Filled | الإجراء الرئيسي | `primary` | `on-primary` |
| Filled Tonal | الإجراء الثانوي | `secondary-container` | `on-secondary-container` |
| Outlined | إجراء محايد | شفاف | `primary` |
| Text | إجراء خفيف | شفاف | `primary` |
| Elevated | FAB, featured | `surface-container-low` | `primary` |

### البطاقات (Cards)

| النوع | الخلفية | الحدود |
|-------|---------|--------|
| Filled | `surface-container-highest` | لا |
| Elevated | `surface-container-low` + elevation 1 | لا |
| Outlined | `surface` | `outline` |

---

## 11. الأسلوب والصوت

### الشخصية
دافئ · موثوق · خليجي أصيل · حديث بدون تكلّف

### المبادئ
1. **الوضوح أولاً** — جملة واحدة تكفي
2. **الخليجي العام** — لهجة محايدة مفهومة في كل الخليج
3. **الإيجابية** — نركز على الفرصة لا المشكلة
4. **الاحترام** — نخاطب الأهل كشركاء لا عملاء

### أمثلة على النسخ

| السياق | ✗ لا | ✓ نعم |
|--------|-------|-------|
| CTA | "اشترك الآن" | "ابدأ رحلة طفلك" |
| خطأ | "حدث خطأ" | "ما اشتغلت الصفحة، جرّب مرة ثانية" |
| نجاح | "تمت العملية" | "تم الحجز، المعلم بيتواصل معك قريباً" |
| onboarding | "أدخل بياناتك" | "عرّفنا على طفلك" |

---

## 12. سجل التغييرات

| الإصدار | التاريخ | الملاحظة |
|---------|---------|---------|
| v1.0 | 2026-11-18 | النسخة الأولى — توجه الخليج |
| v2.0 | 2026-11-18 | ترقية كاملة لـ Material Design 3 |
