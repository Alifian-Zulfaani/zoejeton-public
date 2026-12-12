# 💍 Zoejeton — Premium Digital Wedding Invitation

Zoejeton adalah platform undangan pernikahan digital premium dengan estetika desain **neo-brutalist editorial** yang clean, berani, dan berkelas untuk target peluncuran di tahun 2026. 

Desain ini menggabungkan layout editorial modern, garis tepi tebal khas brutalism, typography kontras tinggi, serta skema warna hangat yang elegan untuk menciptakan impresi pertama yang mendalam bagi tamu undangan Anda.

---

## ✨ Fitur Utama

- 🎨 **Premium Wedding Brutalist Palette** — Skema warna yang dikurasi khusus dengan perpaduan *Deep Forest Green*, *Warm Terracotta*, *Champagne Gold*, dan *Soft Warm Paper*.
- 📱 **Interactive Live Mockup** — Simulasi undangan digital pada frame smartphone di halaman utama, lengkap dengan hitung mundur (countdown) waktu nyata, tombol RSVP, dan indikator audio.
- 🖼️ **Live Demo Device Switcher** — Preview interaktif untuk setiap tema undangan (*Sage Ethereal*, *Terracotta Bold*, dan *Champagne Royal*) dengan mode tampilan **Mobile** dan **Desktop** di `/demo/:id`.
- ⚙️ **Smooth FAQ Accordion** — Transisi accordion modern berbasis CSS `grid-rows` untuk ekspansi tinggi yang mulus.
- 💳 **Rupiah (IDR) Pricing System** — Paket harga transparan untuk pasar Indonesia (*Standard Gratis*, *Premium Rp 149k*, dan *Eksklusif Rp 399k*).
- 🧭 **Dynamic Active Section Tracker** — Navigasi sticky yang otomatis mendeteksi section aktif saat scroll (`useScrollSpy`).
- ⚡ **Modular, Ringan & Aksesibel** — Route dan template dimuat dengan `React.lazy`, ikon menggunakan inline SVG ringan (`Icon.jsx`), serta mendukung `prefers-reduced-motion` dan struktur heading/kontras WCAG.

---

## 🛠️ Tech Stack & Font

Aplikasi ini dibangun menggunakan teknologi modern:
- **Core**: React 19, React Router DOM, Vite (HMR + code-splitting)
- **Styling**: Tailwind CSS + Custom Neo-Brutalist Utilities
- **Iconography**: Custom Inline SVG Component (`src/components/ui/Icon.jsx`)
- **Code Quality**: ESLint (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Typography**:
  - **Anybody** (Headline & Display font)
  - **Hanken Grotesk** (Body font)
  - **Space Grotesk** (Label & Button font)

---

## 🚀 Memulai Project

### 1. Kloning Repositori
```bash
git clone https://github.com/Alifian-Zulfaani/zoejeton-public.git
cd zoejeton-public
```

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Menjalankan Server Pengembangan Lokal
```bash
npm run dev
```
Aplikasi dapat diakses secara default di `http://localhost:5173`.

### 4. Lint & Build Produksi
```bash
npm run lint
npm run build
npm run preview
```

---

## 🗺️ Route & Menambah Tema Baru

- `/` — Landing page utama (`Home.jsx`)
- `/demo/:id` — Halaman preview interaktif Mobile/Desktop (`LiveDemo.jsx`)
- `/template/:id` — Tampilan langsung template undangan (`TemplateViewer.jsx`)

Untuk menambahkan tema undangan baru:
1. Buat komponen template di `src/templates/` (dapat memakai wrapper `InvitationShell` dan `MapEmbed`).
2. Daftarkan metadata tema di `src/data/templates.js`.
3. Daftarkan komponen lazy-nya di `src/data/templatesRegistry.js`.

---

## 📂 Struktur Folder
```text
zoejeton/
├── public/                 # Aset statis public (favicon.svg, robots.txt)
├── src/
│   ├── components/         # Komponen Modular Landing Page & UI Reusable
│   │   ├── templates/      # Wrapper & komponen bersama untuk template undangan
│   │   ├── ui/             # Primitif UI reusable (Icon, SectionHeader, PhoneFrame, StatusState)
│   │   ├── FAQ.jsx         # Accordion Pertanyaan Umum
│   │   ├── Features.jsx    # Fitur-fitur Aplikasi
│   │   ├── Footer.jsx      # Logo branding & copyright
│   │   ├── Header.jsx      # Navigation Bar & Mobile Drawer
│   │   ├── Hero.jsx        # Landing Hero & Phone Preview Mockup
│   │   ├── Pricing.jsx     # Paket Harga Rupiah
│   │   ├── ScrollToTop.jsx # Tombol kembali ke atas
│   │   ├── Testimonials.jsx# Kumpulan Kisah Sukses Pengguna
│   │   └── Themes.jsx      # Galeri Pilihan Tema Premium
│   ├── data/               # Data terpusat landing page, katalog tema & registry
│   ├── hooks/              # Custom React Hooks / Composables (useScrollSpy, useCountdown, dll)
│   ├── pages/              # Halaman route (Home, LiveDemo, TemplateViewer)
│   ├── templates/          # Desain template undangan (lazy-loaded)
│   ├── App.jsx             # Root router & code-splitting Suspense
│   ├── index.css           # Custom CSS & keyframes brutalist
│   └── main.jsx            # Entry point React
├── index.html              # Main HTML template
├── tailwind.config.js      # Konfigurasi Tema & Desain System
└── vite.config.js          # Konfigurasi bundler Vite
```

---
*Zoejeton — Brutally crafted for beautiful milestones.*
