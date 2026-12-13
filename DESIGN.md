# DESIGN.md — Personal Portfolio Website Specification (Muhammad Afin, S.Si)

> **Purpose:** Blueprint desain & arsitektur front-end lengkap untuk membangun website portofolio personal **Muhammad Afin, S.Si** (Lulusan Sarjana Biologi Universitas Airlangga — Mikrobiologi, Bioteknologi, Botani, dan Survei Avifauna) menggunakan **React + TypeScript + Tailwind CSS + Framer Motion + React Three Fiber (3D)**.
>
> **Visual Reference:** [Dribbble Shot #27267876 — Personal Portfolio Website (Alex Travis Concept by Arif Mahmud)](https://dribbble.com/shots/27267876-Personal-Portfolio-Website)
> **Source Data Directory:** `D:\project_vibecode\porto-apin2\` (`CV Muhammad Afin.pdf`, `Muhammad Afin_CV.pdf`, `Muhammad Afin.pdf`)

---

## 1. Visual Philosophy & Aesthetic Direction

Website ini mengadaptasi estetika **Editorial Architectural Wireframe Grid** dari referensi Dribbble ke dalam identitas seorang **Biologist, Researcher, & Field-to-Lab Specialist**:

1. **Crisp Light Mode + High-Contrast Dark Anchors:** Permukaan utama berwarna putih bersih (`#FFFFFF` / `#FAFAFA`) dengan garis grid tipis `1px` (`#E5E7EB`) yang membingkai hampir setiap blok konten, dipadukan dengan *dark spotlight card* (`#111111`) dan *dark footer* penuh kontras.
2. **Dotted / Checkered Grid Spacer Bands:** Antar-seksi utama dipisahkan oleh pita pemisah tipis berpola titik/kotak halus (*architectural spacer*) untuk menjaga ritme visual yang lapang dan rapi.
3. **Electric Bio-Lime + Sunset Gradient Accents:** Menggunakan aksen **Electric Lime (`#E5FF00`)** untuk *pill badge*, bingkai avatar, dan indikator aktif (selaras dengan referensi Dribbble sekaligus relevan dengan tema biologi/botani), serta **Sunset Magenta-to-Amber Gradient** untuk tombol CTA utama.
4. **Two-Tone Scannable Headlines:** Hampir seluruh heading utama membagi kalimat menjadi dua warna/kontras: teks gelap (`#111111`) untuk kata kunci inti dan abu-abu redup (`#9CA3AF`) untuk frasa pendukung.
5. **Tactile 3D & Parallax Depth:** Setiap kartu proyek, *floating badge* di Hero, dan objek 3D biologi merespons pergerakan kursor (*parallax hover* + 3D tilt) serta *scroll depth*.

---

## 2. Design Tokens (Color, Typography, Spacing, Borders)

### 2.1 Color System

```css
:root {
  /* Surfaces */
  --bg-primary: #FFFFFF;
  --bg-subtle: #F9F9F9;
  --bg-dark: #111111;
  --bg-dark-elevated: #141414;

  /* Architectural Grid & Borders */
  --border-wireframe: #E5E7EB;
  --border-subtle: #EAEAEA;
  --border-dark: #262626;

  /* Text Hierarchy */
  --text-primary: #111111;
  --text-muted-heading: #9CA3AF;   /* Two-tone headline contrast */
  --text-body: #4B5563;
  --text-caption: #6B7280;
  --text-on-dark: #FFFFFF;
  --text-on-dark-muted: #9CA3AF;

  /* Brand & Reference Accents */
  --accent-lime: #E5FF00;          /* Pill badges, avatar ring, active dots */
  --accent-lime-alt: #D9F91B;      /* Hover / secondary lime */
  --accent-status-green: #22C55E;  /* Available / Open to Work dot */

  /* Primary Conversion CTA Gradient */
  --gradient-cta: linear-gradient(135deg, #EC4899 0%, #F97316 55%, #FBBF24 100%);
  --gradient-cta-hover: linear-gradient(135deg, #DB2777 0%, #EA580C 55%, #F59E0B 100%);
}
```

### 2.2 Typography

- **Primary Sans (Display & Body):** `'Plus Jakarta Sans'`, fallback `'Inter'`, `sans-serif`.
- **Technical Monospace (Index & Metrics):** `'JetBrains Mono'`, `monospace` — khusus untuk prefix bernomor gaya referensi (`01//`, `02//`, `03//`, `04//`), angka metrik, tanggal, dan kode koordinat/sampel.

| Token | Desktop Size | Mobile Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-hero` | `clamp(2.5rem, 4.5vw, 4rem)` | `2.25rem` | `600–700` | `1.08` | `-0.03em` | Two-tone Hero Headline |
| `--text-h2` | `clamp(1.875rem, 3vw, 2.75rem)` | `1.625rem` | `600` | `1.15` | `-0.025em` | Section Two-tone Headlines |
| `--text-h3` | `1.375rem` | `1.25rem` | `600` | `1.25` | `-0.015em` | Card & Spotlight Titles |
| `--text-body` | `1rem` | `0.9375rem` | `400` | `1.6` | `0` | Descriptions & Bio |
| `--text-pill` | `0.8125rem` | `0.75rem` | `600` | `1` | `0` | Electric Lime & Status Pills |
| `--text-mono-idx` | `0.875rem` | `0.8125rem` | `500` | `1.2` | `0.02em` | `01//`, `02//` List Prefixes |
| `--text-footer-wordmark` | `clamp(4rem, 13vw, 11rem)` | `3.25rem` | `700` | `0.9` | `-0.04em` | Giant Footer Wordmark |

### 2.3 Layout & Grid Rules

- **Max Container Width:** `1280px` (`max-w-7xl mx-auto`), dibingkai border kiri-kanan `1px solid var(--border-wireframe)` di desktop agar terasa seperti *architectural grid canvas*.
- **Border Radius:**
  - Wireframe grid cells & spacer: `0px`
  - Content cards (Projects, Tools, Spotlight, Testimonials): `16px` (`rounded-2xl`)
  - Buttons & Pill Badges: `9999px` (`rounded-full`)
- **Section Spacer Band:** Tinggi `40px–56px` full-width di dalam container dengan pola `radial-gradient(#D1D5DB 1px, transparent 1px)` (`background-size: 16px 16px`), dibatasi `border-y border-[#E5E7EB]`.

---

## 3. Recommended Tech Stack (React + Responsive + Parallax + 3D)

```json
{
  "framework": "React 18+ + TypeScript + Vite",
  "styling": "Tailwind CSS v4 (mobile-first responsive utilities + CSS custom properties)",
  "motion_parallax": "framer-motion (useMotionValue, useSpring, useTransform, useScroll)",
  "3d_engine": "three + @react-three/fiber + @react-three/drei",
  "icons": "lucide-react",
  "charts": "Custom SVG Segmented Donut / Recharts (untuk section Tools & Competency Split)"
}
```

### Responsive Breakpoints & Mobile Adaptation (Sesuai Mockup iPhone di Referensi)

| Breakpoint | Viewport | Layout Behavior |
| :--- | :--- | :--- |
| **Mobile (`default`)** | `< 640px` | Single-column stack. Navbar: avatar berbingkai `#E5FF00` di kiri, tombol quick-action + hamburger menu (`☰`) di kanan. Hero: pill sapaan, two-tone headline, bio singkat, dua CTA full-width bertumpuk, lalu kartu potret + 3D canvas di bawahnya. Grid stats `2×2` atau `1×4`. |
| **Tablet (`md`)** | `768px – 1023px` | Grid `2` kolom untuk stats (`2×2`), tools, dan project cards. Drawer menu responsif. |
| **Desktop (`lg` / `xl`)** | `>= 1024px` | Full 12-kolom architectural wireframe grid, `4` kolom stats, `3` kolom project & tool cards, horizontal 2-kolom Hero & Interactive Services Split. |

---

## 4. Motion, Parallax Hover & 3D Interaction Spec

> **Requirement:** User meminta **parallax hover** dan **aset 3D**. Semua efek gerak harus mulus (`60fps`), GPU-accelerated (`transform`, `opacity`), dan mematuhi aksesibilitas.

### 4.1 Multi-Layer Parallax Hover Card (`<ParallaxCard />`)

Diterapkan pada **Project Cards**, **Hero Portrait Stage**, **Floating Testimonial/Highlight Cards**, dan **Blog/Documentation Cards**:

1. **Cursor-Tracking 3D Tilt:**
   - Gunakan `useMotionValue` + `useSpring({ stiffness: 220, damping: 24 })` dari `framer-motion`.
   - Hitung offset kursor ter-normalisasi `[-0.5, 0.5]` relatif terhadap bounding box kartu.
   - Rotasi kartu maksimum: `rotateX: ±7deg`, `rotateY: ±7deg` dengan `transformStyle: "preserve-3d"` dan `perspective: 1000px`.
2. **Depth Layer Separation (Parallax Internal):**
   - **Layer 0 (Background / Border Glow):** `translateX/Y` bergeser `±4px`.
   - **Layer 1 (Thumbnail / Photo / 3D Canvas):** `translateX/Y` bergeser `±10px`, scale `1.03` saat hover.
   - **Layer 2 (Floating Pills — e.g. `→ View`, `• Available for Research`, `GPS / Method Tag`):** `translateZ(36px)` dan bergeser berlawanan/lebih jauh `±18px` untuk menciptakan ilusi kedalaman tiga dimensi nyata.
3. **Scroll-Linked Subtle Parallax:**
   - Pada Hero 3D specimen dan pita teks/badge miring (*tilted pill-tag cloud* dari referensi Dribbble Image 2), gunakan `useScroll` + `useTransform` untuk menggeser posisi vertikal/rotasi ringan saat di-scroll.
4. **Touch & Reduced Motion Guard:**
   - Nonaktifkan pointer tilt pada perangkat layar sentuh (`@media (hover: none)` / `pointer: coarse`) dan gunakan *press/tap scale* `0.98` yang ringan.
   - Hormati `@media (prefers-reduced-motion: reduce)` dengan mematikan rotasi/parallax dan hanya menyisakan transisi opacity.

### 4.2 Interactive 3D Scene Integration (React Three Fiber)

- **Hero Stage 3D Overlay / Backdrop:** Model 3D DNA Double Helix atau Mikroskop berputar perlahan (`autoRotate`), merespons posisi kursor dengan *damped lookAt/tilt* (`lerp`), serta bereaksi saat user melakukan hover pada CTA atau Hero portrait.
- **Project Card 3D Accent (Adapting kartu `Dots.` & `Ongito` pada referensi):**
  - Pada kartu proyek riset utama (misalnya *Biofertilizer Rhizosphere* atau *Tissue Culture*), render kanvas R3F ringan (atau *pre-rendered interactive 3D specimen*) dengan pencahayaan studio lembut (`<Environment preset="studio" />` + `directionalLight`).
- **Performance & Safety Budget:**
  - Bungkus setiap `<Canvas>` dalam `<Suspense>` + `ErrorBoundary` (jika WebGL tidak tersedia di browser tertentu, fallback otomatis ke ilustrasi SVG/PNG statis).
  - Gunakan `dpr={[1, 1.5]}`, batasi polygon count, dan hentikan render loop saat komponen berada di luar viewport (`IntersectionObserver` / `frameloop="demand"` saat idle).

---

## 5. Downloadable 3D Assets Guide (Untuk Dicari & Diunduh oleh Antigravity)

> Bagian ini dirancang agar ketika Anda menginstruksikan **Antigravity** untuk membangun website ini, agen tahu **aset 3D apa yang dicari, di mana mencarinya, format & lisensinya, serta bagaimana menyimpannya ke proyek**.

### 5.1 Daftar Kebutuhan Aset 3D (Tema Biologi & Riset)

| Slot Penempatan | Objek 3D yang Dicari | Target Filename (`public/models/`) | Ukuran Maks | Prioritas |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Centerpiece** | DNA Double Helix / Laboratory Microscope | `hero-dna-helix.glb` atau `microscope.glb` | `<= 2.0 MB` | Tinggi |
| **Botany & Biofertilizer Accent** | Plant Sprout / Leaf / Potted Seedling | `plant-sprout.glb` | `<= 1.0 MB` | Sedang |
| **Avifauna Survey Accent** | Low-Poly Bird / Eagle / Raptor | `avifauna-bird.glb` | `<= 1.0 MB` | Sedang |
| **Lab & Water Quality Accent** | Erlenmeyer Flask / Petri Dish / Molecule | `lab-flask.glb` | `<= 1.0 MB` | Opsional |

### 5.2 Sumber Aset 3D yang Dapat Dicari & Diunduh Otomatis

1. **Poly Pizza (`https://poly.pizza`) — Prioritas Utama untuk Unduhan Otomatis:**
   - Menyediakan model *low-poly* bersih dalam format `.glb` / `.gltf` dengan lisensi **CC0** atau **CC-BY**, ukuran ringan (< 1 MB), dan banyak aset dapat diunduh langsung tanpa login rumit.
   - **Kata kunci pencarian:** `"dna"`, `"microscope"`, `"plant"`, `"sprout"`, `"bird"`, `"flask"`, `"beaker"`, `"molecule"`.
2. **GitHub Open-Source CC0 3D Packs (Direct Raw Download via CLI):**
   - Repositori sampel publik seperti `KhronosGroup/glTF-Sample-Assets` atau aset CC0 (Quaternius / Kenney) dapat diunduh langsung dengan `curl` / `Invoke-WebRequest`.
3. **Sketchfab (`https://sketchfab.com/search?features=downloadable&type=models`) — Untuk Model Ilmiah Detail:**
   - **Filter wajib:** Centang **Downloadable** + format **glTF / GLB** + lisensi **CC0 / CC Attribution**.
   - **Kata kunci pencarian:** `"microscope"`, `"dna structure"`, `"plant cell"`, `"bacteria"`, `"petri dish"`, `"bird low poly"`.
   - *Catatan Agen:* Jika halaman unduhan Sketchfab membutuhkan autentikasi/browser login, gunakan subagent `browser` dengan izin user atau fallback ke Poly Pizza / procedural Three.js.

### 5.3 Alur Otomatisasi Unduhan & Fallback Wajib untuk Antigravity

Saat fase implementasi dimulai:
1. Cari aset `.glb` berlisensi **CC0 / CC-BY** dari daftar sumber di atas, unduh ke `public/models/<nama-file>.glb`, dan catat sumber + kredit lisensi (jika CC-BY) di `public/models/ATTRIBUTION.md`.
2. Optimalkan ukuran jika perlu (atau muat via `useGLTF('/models/...')` + `<Center>` dari `@react-three/drei`).
3. **Mandatory Procedural 3D Fallback:** Jika unduhan eksternal gagal, terblokir jaringan, atau saat render awal sebelum `.glb` selesai dimuat, sediakan komponen **Procedural R3F** (misalnya untaian *DNA Double Helix* atau molekul organik berputar yang dibangun murni dengan geometri Three.js `SphereGeometry`, `CylinderGeometry`, dan material *glossy* `#E5FF00` / `#EC4899` ala kartu `Ongito` & `Dots.` di Dribbble). Dengan begitu scene 3D **dijamin 100% tampil dan interaktif** tanpa bergantung mutlak pada jaringan eksternal.

---

## 6. Section-by-Section Content Mapping (Data Riil Muhammad Afin)

Seluruh konten di bawah ini diambil langsung dari dokumen sumber di `D:\project_vibecode\porto-apin2\` (tidak ada data fiktif/placeholder).

### Section 0: Navbar
- **Left:** Avatar foto profil Muhammad Afin dengan bingkai lingkaran `#E5FF00` + label brand `Afin.`
- **Center Links:** `About`, `Competencies`, `Research`, `Experience`, `Certificates`
- **Right Actions:** Toggle bahasa opsional (`ID | EN`), dropdown `More ▾` (Organizations, Publications, Resume PDF), dan tombol dark pill `Contact Me` (`#111111`).
- **Mobile (`< 768px`):** Avatar di kiri + ikon download CV / kontak + tombol `☰` di kanan yang membuka *slide-down architectural menu*.

### Section 1: Hero Section (2-Column Grid)
- **Left Column:**
  - Electric Lime Pill (`#E5FF00`): `Hi, Muhammad Afin Here 👋`
  - Two-Tone Display Headline:
    **"A Biology Graduate** turning **field & lab precision** into **sustainable impact."** *(atau versi ID: **"Lulusan Biologi** yang mengubah **presisi riset lapangan & lab** menjadi **solusi nyata."**)*
  - Intro Copy (3 baris): Sarjana Biologi Universitas Airlangga (IPK 3.55/4.00) dengan spesialisasi mikrobiologi, bioteknologi, kultur jaringan, ekstraksi DNA/NGS, dan survei avifauna AMDAL.
  - Dual CTAs:
    - Primary (Sunset Gradient): `Contact Me`
    - Secondary (`#111111` Solid): `Explore Research` (atau `Download CV`)
- **Right Column (Interactive Parallax + 3D Stage):**
  - **Potret Muhammad Afin** (diekstrak dari `Muhammad Afin.pdf` halaman 1/2) dengan **Kanvas 3D DNA/Mikroskop interaktif** di latar belakang/sisi objek.
  - Floating Status Pills (atas): `• Available for Research & QA/QC` (titik `#22C55E`) & `🇮🇩 Surabaya, Indonesia`.
  - Two Floating Highlight Cards (meniru 2 kartu *speech-bubble* di referensi Dribbble, bergerak dengan *parallax depth* saat hover):
    - Card Putih: *"UNAIR Biology · GPA 3.55 / 4.00 — Integrated Lab & Field Workflow"*
    - Card `#E5FF00`: *"Thesis: 120 Sesame Plants · 8L Biofertilizer/2wk · Scopus Publication"*

### Section 2: Key Metrics Strip (4-Column Wireframe Grid)
Menggantikan `90% / 200+ / 2018 / 80+` dari referensi dengan angka terverifikasi milik Afin:
1. **`3.55`** — *GPA / 4.00 · Bachelor of Biology Science (UNAIR, 2022–2026)*
2. **`350+`** — *Lecturers' Scopus h-index monitored at LPJPHKI UNAIR*
3. **`30/day`** — *Daily WTP water samples tested & tissue culture planlet bottles produced*
4. **`120+`** — *Sesame plants evaluated in biofertilizer trial & 10+ field survey stations*

### Section 3: About, Core Competency Ring & Tools Breakdown
- **Top 2-Column Split:**
  - **Left:** **Interactive Segmented Donut Chart** (`Lab & Tools Allocation`) dengan ikon mengambang di sekeliling ring (`DNA/PCR`, `PyMOL`, `SPSS`, `Lightroom`) — hover pada segmen menampilkan persentase dan detail alat.
  - **Right:** Two-tone headline (*"Bridging **molecular precision** with **field ecology** & **scientific storytelling.**"*), 2 paragraf ringkas *About Me* (alur kerja terpadu dari pengambilan sampel lapangan, uji kualitas air, kultur jaringan *in vitro*, hingga ekstraksi DNA/16S rRNA NGS & pelaporan ilmiah), serta tombol gradient `Full Background`.
- **Bottom 3-Column Tool & Skill Cards** (adaptasi `Webflow / Figma / ChatGPT` di referensi):
  1. **Molecular & Microbiology Lab** — DNA & Root DNA Extraction, PCR, 16S rRNA Amplicon Sequencing (NGS), Bacterial Culture & Biofertilizer (PGPB/PGPR), In-Vitro Tissue Culture, Histology.
  2. **Bioinformatics, Data & AI** — PyMOL & PyRx (Protein Visualization), SPSS, GraphPad Prism, Excel/Sheets, Notion, AI-Assisted Analysis (ChatGPT, Claude, Gemini).
  3. **Scientific Documentation & Media** — Canva, CapCut, VN, Adobe Lightroom, Snapseed, PicsArt, PixelLab (pengalaman desain modul & *after movie* ICB3, KAJS, UKM Sinematografi).
- *(Opsional dari Dribbble Image 2)* **Tilted Value-Prop Pill Cloud:** Pita interaktif berisi pill positif (`#E5FF00` / `#111111` / `#FFFFFF`) vs pill kontras (`"Field-to-Lab Integrated"`, `"Procedural Precision"`, `"DNA & NGS Ready"`, `"AMDAL Avifauna Survey"`, `"30 Bottles/Day Tissue Culture"`).

### Section 4: Core Competencies / What I Do (`01//`–`04//` Interactive Showcase)
Adaptasi seksi *Services* di referensi Dribbble:
- **Left Selector List:**
  - `01// Microbiology & Biofertilizer R&D` *(default active)*
  - `02// Plant Tissue Culture & Agronomy`
  - `03// Field Ecology & Avifauna AMDAL`
  - `04// Data Analysis, HKI & Scientific Media`
- **Right Spotlight Card** (berubah dinamis saat selector diklik/di-hover):
  - Yellow Pill tag (misal: `Lab & Molecular`, `In-Vitro Lab`, `Field Survey`, `Data & Creative`).
  - Judul kompetensi + deskripsi singkat.
  - 2-kolom daftar kapabilitas dengan prefix `↳` (misal untuk `01//`: `↳ Bacterial Isolation & Culturing`, `↳ PGPR/PGPB Biofertilizer Formulation`, `↳ DNA Extraction & PCR`, `↳ 16S rRNA NGS Analysis`, `↳ Water Quality Testing (WTP)`, `↳ Scientific Manuscript Writing`).
  - Full-width gradient CTA button: `Discuss a Role or Project`.

### Section 5: Institutions, Industry & Academic Partners (3×2 Grid)
Adaptasi seksi *Client Trust & Logos*:
- **Left Cell:** 3 ikon/foto dokumentasi melingkar bertumpuk + *"Experienced across Academic Labs, Agribusiness & Environmental Consulting"* + badge `4 Lab Assistantships | 4 Internships & Projects`.
- **Right 3×2 Monochrome Bordered Grid:**
  1. **Universitas Airlangga** (S1 Biologi, 4x Lab Assistant, Research)
  2. **PT. BISI International Tbk.** (Planlet Production — Tissue Culture)
  3. **PT. Intiland Development Tbk.** (Environment Dept & Water Quality Test)
  4. **PT. Kwarsa Hexagon** (Avifauna Surveyor — PLTA Grindulu AMDAL)
  5. **LPJPHKI UNAIR** (Data Entry — Scopus h-index & Hak Cipta)
  6. **HIMBIO & Sinematografi UNAIR** (Sekjen/Wakil Ketua & Div. Produksi)

### Section 6: Featured Research & Projects Showcase (`Parallax Hover + 3D Cards`)
Adaptasi seksi *Projects 24' ↳ 26'* dengan 3 kolom card bergaya referensi (`thumbnail square/4:3 + judul + kategori/tahun + floating pill → View` saat *parallax hover*). Klik kartu membuka **Project Detail Modal / Drawer** berisi metrik, metode, dan foto dokumentasi dari PDF:

1. **Biofertilizer Bakteri Gumuk Pasir & Mikrobioma Rizosfer Wijen** *(Tugas Akhir / Skripsi)*
   - *Tags:* `Microbiology, 16S rRNA NGS, Biofertilizer | Aug 2025–May 2026`
   - *Detail:* Formulasi 8 L biofertilizer / 2 minggu untuk 120 tanaman *Sesamum indicum* L. var. Winas-1, ekstraksi DNA rizosfer, serta proyek dosen pendamping (Aug 2024–Jan 2025, artikel tahap revisi reviewer & target jurnal terindeks Scopus).
   - *Visual:* Model/render 3D tunas wijen + mikroba stilistik atau foto dokumentasi riset + badge `→ View`.
2. **Survei Avifauna Proyek PLTA Grindulu Pump Storage (PT. Kwarsa Hexagon)**
   - *Tags:* `Field Ecology, AMDAL Survey | Sep–Dec 2026`
   - *Detail:* Pengamatan keanekaragaman burung di Pacitan menggunakan metode *transect*, *point count*, dan *vantage point* (jangkauan ±2 km, fokus raptor & burung air) pada 10 titik pengamatan beserta penulisan laporan survei.
3. **Produksi Planlet Kultur Jaringan Kentang (PT. BISI International Tbk.)**
   - *Tags:* `Plant Tissue Culture, Agribusiness | Jul–Aug 2026`
   - *Detail:* Produksi *in vitro* 30 botol/hari (@ 20 planlet/botol), formulasi media kultur 20 liter per 2 hari, evaluasi pertumbuhan, serta sortasi kontaminasi di Kediri.
4. **Uji Kualitas Air WTP & Hidroponik DFT (PT. Intiland Development Tbk.)**
   - *Tags:* `Water Quality, Environment Dept | Oct 2024–Jan 2025`
   - *Detail:* Evaluasi 30 sampel kualitas air setiap hari, pengelolaan kebun hidroponik sistem DFT, dan penyelenggaraan program HKN (50 pack wedang uwuh & tanaman mint).
5. **Eksplorasi Makrofungi KP Xylaria — Taman Nasional Alas Purwo (P3L HIMBIO)**
   - *Tags:* `Mycology, Field Research | Jul 2024`
   - *Detail:* Sampling & identifikasi makrofungi di 10 stasiun Taman Nasional Alas Purwo Banyuwangi, dokumentasi spesimen, laporan ilmiah, dan seminar hasil.
6. **Monitoring Scopus & Hak Cipta 350 Dosen (LPJPHKI UNAIR)**
   - *Tags:* `Data Analysis, Academic Publishing | Aug–Sep 2026`
   - *Detail:* Pendaftaran HKI/publikasi dosen, pemantauan *h-index* Scopus 350 dosen dari 4 fakultas, dokumentasi acara, dan konten apresiasi Instagram.

### Section 7: Experience, Teaching & Leadership (Interactive Light/Dark Contrast & Tabs)
Mengadaptasi struktur **2-Card Light/Dark Contrast** dan **Tabbed Spotlight Card** dari referensi Dribbble:
- **Dual Highlight Cards (Light vs Dark `#111111`):**
  - **Light Card (`For Lab & Teaching` — Pill `#E5FF00`):** **4x Laboratory Teaching Assistant at UNAIR** — *Biologi Dasar* (Feb–Jul 2025, 20 mhs), *Metode Analisis Molekuler / MAM* (Feb–Jul 2025, 20–22 mhs, ekstraksi DNA/protein), *Biodiversitas Hewan* (Mar–May 2026, 15 mhs, lapangan vertebrata), *Embriologi Tumbuhan* (Mar–May 2026, 15 mhs).
  - **Dark Card (`#111111` — `Leadership & International Events`):** **HIMBIO UNAIR & Conferences** — *Sekretaris Jendral / Wakil Ketua HIMBIO* (Jan–Dec 2024, koordinasi 13 departemen & 72 anggota, monitoring 6–7 proker), *KAJS Bali* (Jun 2026, 3 ruang @ 20 peserta), *ICB3 Surabaya* (Oct 2025, desain & sponsor), *Pengmas Airlangga Community Development Hub* (Oct 2025, 25 jenis burung di Desa Wringin Putih), *UKM Sinematografi* (Jan 2023–Feb 2024, Lunar Film Project).
- **Tab Strip + Education Card:** Tab interaktif untuk berpindah cepat antara `Education (UNAIR 3.55 & SMAN 2 Blitar 88/100)`, `Soft Skills (Analytical, Team Collaboration, Time Mgmt, Critical Thinking)`, dan `Languages & Certification (ID Native, EN Basic — ELPT)`.

### Section 8: Field Documentation & Certificates Gallery
Adaptasi seksi *Blog* di referensi (kiri: *featured card* foto + pill `#E5FF00`; kanan: daftar *stacked items* dengan `→ View`):
- **Left Featured Card:** Dokumentasi lapangan survei avifauna / praktikum molekuler dengan pill `#E5FF00` (`Field & Lab Docs`).
- **Right Stacked List:** Daftar sertifikat & kredensial yang diekstrak dari halaman 14 `Muhammad Afin.pdf` & `Muhammad Afin_CV.pdf` (klik membuka *lightbox preview*):
  1. `English Language Proficiency Test (ELPT)`
  2. `Sertifikat Asisten Dosen Praktikum (Biologi Dasar, MAM, Biodiversitas Hewan, Embriologi Tumbuhan)`
  3. `Sertifikat Magang Industri & Riset (PT. Intiland, PT. BISI International, LPJPHKI)`
  4. `Sertifikat Konferensi & Pengabdian (ICB3, KAJS Bali, P3L Alas Purwo)`

### Section 9: Recruiter & Collaborator FAQ (`01//`–`04//` Accordion)
1. `01// Teknik laboratorium & molekuler apa saja yang dikuasai secara mandiri?` (Ekstraksi DNA tanaman/bakteri, PCR, persiapan analisis 16S rRNA NGS, kultur & peremajaan bakteri, formulasi biofertilizer, kultur jaringan *in vitro*, preparat histologi, dan uji kualitas air).
2. `02// Apakah siap ditempatkan untuk survei lapangan maupun posisi QA/QC industri?` (Ya — berpengalaman di survei avifauna PLTA Pacitan, pengabdian Banyuwangi, WTP Intiland, hingga kultur jaringan PT. BISI Kediri).
3. `03// Perangkat lunak analisis data, bioinformatika, dan media apa yang digunakan?` (PyMOL, PyRx, SPSS, GraphPad Prism, Excel/Sheets, Notion, AI Tools, serta Canva, CapCut, Lightroom, VN).
4. `04// Bagaimana cara mengunduh CV lengkap dan memverifikasi sertifikat?` (Tersedia tombol unduh CV resmi & *lightbox* sertifikat di website).

### Section 10: Social & Contact Grid (4-Column Bordered Row)
4 kotak berbingkai `1px` dengan ikon & deskripsi singkat + efek hover:
1. **LinkedIn** — `linkedin.com/in/m-afin` (Professional & academic network)
2. **Instagram** — `@mhmd.afin` (Visual documentation & creative work)
3. **Email** — `afin12blitar@gmail.com` (Research, QA/QC, & project inquiries)
4. **WhatsApp** — `+62 878-6449-6190` (Fast direct contact — Surabaya / Blitar)

### Section 11: Dark Footer (`#111111`)
- **4-Column Layout:**
  - Col 1: Avatar lingkaran `#E5FF00`, badge `• Available for Work`, tombol gradient `Hire / Contact Me`, dan `afin12blitar@gmail.com` disertai tombol interaktif **`Click to copy`** (dengan toast `"Copied!"`).
  - Col 2 (`Sections`): About, Competencies, Research, Experience, Certificates.
  - Col 3 (`Documents`): Download CV (ID), Portfolio PDF, ELPT Certificate.
  - Col 4 (`Connect`): LinkedIn, Instagram, WhatsApp, Surabaya — Indonesia.
- **Display Wordmark:** Teks raksasa penuh lebar bernuansa abu-abu gelap kontras rendah: **`Muhammad Afin.`**
- **Bottom Bar:** `© 2026 Muhammad Afin, S.Si — Built with React, Three.js & Tailwind CSS.`

---

## 7. Asset Extraction Checklist (Dari PDF Sumber di Folder Ini)

Sebelum mulai coding UI, ekstrak aset gambar dari `Muhammad Afin.pdf` menggunakan Python (`pymupdf`) ke folder `public/images/` agar ukuran aset optimal untuk web (jangan memuat PDF 30,98 MB secara langsung di frontend):

- `Page 1 / Page 2` (`1802x2400` / `2703x3600`): Foto potret profil Muhammad Afin -> crop & kompres ke WebP (`public/images/afin-portrait.webp`) untuk Hero & Navbar avatar.
- `Page 5`: Foto Asisten Dosen Praktikum & Organisasi -> `public/images/exp-teaching-*.webp`.
- `Page 6–7`: Foto penelitian biofertilizer wijen & ekstraksi DNA -> `public/images/proj-wijen-*.webp`.
- `Page 8`: Foto magang PT. Intiland Development Tbk. (WTP & hidroponik DFT) -> `public/images/proj-intiland-*.webp`.
- `Page 9`: Foto magang PT. BISI International Tbk. (kultur jaringan planlet) -> `public/images/proj-bisi-*.webp`.
- `Page 10`: Foto magang LPJPHKI UNAIR -> `public/images/proj-lpjphki-*.webp`.
- `Page 11–13`: Foto survei avifauna PT. Kwarsa Hexagon (PLTA Grindulu) -> `public/images/proj-kwarsa-*.webp`.
- `Page 14`: 12 gambar sertifikat -> `public/images/certs/cert-*.webp`.

---

## 8. Suggested Project Structure & Verification Checklist

```text
porto-apin2-web/
├── public/
│   ├── models/              # Downloaded .glb 3D assets (<= 2MB each) + ATTRIBUTION.md
│   ├── images/              # Extracted & WebP-optimized portrait, project photos, certs
│   └── docs/                # Optional lightweight CV PDF for Download CV button
├── src/
│   ├── styles/tokens.css    # CSS variables from Section 2
│   ├── data/portfolio.ts    # Typed dataset Muhammad Afin (CV + Research + Experience)
│   ├── components/
│   │   ├── layout/          # Navbar, WireframeSection, DottedSpacer, Footer
│   │   ├── motion/          # ParallaxCard, TiltBadge, ScrollProgress
│   │   ├── three/           # HeroScene3D, BioSpecimen3D, ProceduralDNAFallback
│   │   └── sections/        # Hero, StatsRow, AboutToolsChart, Competencies, Partners,
│   │                        # ProjectsGrid, ExperienceSplit, CertsGallery, FaqAccordion
│   └── App.tsx
└── package.json
```

### Verification Checklist Saat Build Website
- [ ] **Responsiveness:** Uji di viewport `375px` (iPhone mobile), `768px` (Tablet), dan `1440px` (Desktop architectural wireframe) tanpa *horizontal overflow*.
- [ ] **Parallax Hover:** Verifikasi 3D tilt (`rotateX/Y`) & multi-layer depth bergeser mulus di desktop, dan otomatis nonaktif pada perangkat sentuh (`hover: none`) atau `prefers-reduced-motion: reduce`.
- [ ] **3D Assets:** Pastikan minimal 1 model `.glb` berhasil diunduh ke `public/models/` (atau fallback prosedural R3F aktif), terbungkus `<Suspense>` + `ErrorBoundary`, dan berjalan stabil tanpa error WebGL di konsol.
- [ ] **Data Fidelity:** Seluruh nama institusi, tahun, IPK (`3.55/4.00`), judul skripsi, kontak, dan metrik riset sesuai dengan PDF sumber di `D:\project_vibecode\porto-apin2\`.
