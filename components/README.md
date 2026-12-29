# Component Library — Triandi Kreasi Utama

Arsitektur komponen dibagi menjadi 3 lapisan (`primitives`, `patterns`, `sections`) dengan seluruh konten dipisahkan di folder `data/` dan seluruh nilai visual diatur melalui design token di `app/styles/tokens.css` + `tailwind.config.ts`.

---

## 1. Primitives (`components/primitives/`)

| Komponen | Props Utama | Variants | Contoh Pakai |
|---|---|---|---|
| `Container` | `size`, `className` | `default` (1280px), `narrow` (896px), `wide` (1440px) | `<Container size="default">...</Container>` |
| `Button` | `variant`, `size`, `href`, `external`, `fullWidth`, `isLoading` | `primary`, `secondary`, `outline`, `ghost`, `inverse`, `inverse-outline` · sizes `sm`, `md`, `lg` | `<Button href="/contactus" variant="inverse-outline" size="lg">Isi Form Kontak</Button>` |
| `Badge` | `variant` | `brand`, `neutral`, `inverse` | `<Badge variant="brand">Konstruksi</Badge>` |
| `Card` | `variant`, `padding` | `elevated`, `bordered`, `subtle`, `dark` · padding `none`, `sm`, `md`, `lg` | `<Card variant="elevated" padding="lg">...</Card>` |
| `Heading` | `as`, `size`, `inverse` | `as`: `h1`–`h4` · `size`: `display`, `xl`, `lg`, `md`, `sm` | `<Heading as="h1" size="display">Judul</Heading>` |
| `Input` / `Select` / `Textarea` | `id`, `label`, `required`, `helperText`, `error` | Default & Error state (`aria-invalid`, `role="alert"`) | `<Input id="name" label="Nama Anda" required error={err} />` |
| `Reveal` / `StaggerGroup` / `StaggerItem` | `delay`, `direction`, `stagger`, `delayChildren`, `margin` | Framer Motion `useInView` scroll triggers (`up`, `down`, `left`, `right`, `scale`) | `<StaggerGroup><StaggerItem>...</StaggerItem></StaggerGroup>` |
| `MotionProvider` | `children` | Global `<MotionConfig>` | Dipakai di `app/layout.tsx` bersama `app/template.tsx` untuk transisi halaman |

---

## 2. Patterns (`components/patterns/`)

| Komponen | Fungsi | Props Utama |
|---|---|---|
| `SectionHeader` | Header section konsisten dengan Framer Motion `useInView` | `eyebrow`, `title`, `description`, `align`, `inverse`, `action` |
| `PageHero` | Header sub-halaman tunggal dengan Breadcrumb, H1, & staggered entrance | `title`, `description`, `breadcrumbLabel`, `eyebrow` |
| `ServiceCard` | Kartu layanan dengan rasio foto terjaga, hover lift, & daftar lingkup kerja | `service`, `variant` (`compact` \| `detailed`), `featured` |
| `ProjectCard` | Kartu proyek interaktif (`whileHover` / `whileTap`) dengan indikator expand | `project`, `variant` (`light` \| `dark`), `featured`, `onSelect` |
| `LightboxModal` | Dialog pratinjau foto proyek dengan animasi spring & slide arah (`direction`) saat berpindah foto | `project`, `direction`, `currentIndex`, `totalCount`, `onClose`, `onPrev`, `onNext` |
| `Accordion` | FAQ interaktif dengan `aria-expanded` & transisi buka/tutup halus | `items` |
| `ConsultationForm` | Formulir konsultasi 4 field dengan sliding channel pill, validasi inline & output WhatsApp/Email | `compact` |
| `VideoShowcaseCard` | Kartu video *click-to-play* dengan poster agar tidak auto-download 92.7 MB | — |
| `CTABanner` | Banner ajakan konsultasi penutup halaman dengan tombol kontras tinggi | `title`, `description` |

---

## 3. Sections (`components/sections/`)

`SiteHeader` (dengan Framer Motion `layoutId` active page marker & hover follower), `HeroSection`, `TrustSection`, `ServicesSection`, `PortfolioSection` (sliding category filter pill + `AnimatePresence` layout transitions), `ProcessSection`, `AboutSection`, `WhyUsSection`, `FAQSection`, `ContactSection`, `SiteFooter`.
