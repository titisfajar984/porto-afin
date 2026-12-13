# PRD.md - Website Portofolio Interaktif Muhammad Afin, S.Si

## 1. Ringkasan Produk & Tujuan
- **Nama Produk:** Muhammad Afin Portfolio Web App (`porto-apin2`)
- **Pemilik Data:** **Muhammad Afin, S.Si** (Sarjana Biologi Universitas Airlangga, IPK 3.55/4.00)
- **Tujuan Utama:** Menyajikan portofolio digital interaktif bertaraf profesional untuk kebutuhan rekrutmen industri (QA/QC, R&D Bioteknologi, Kultur Jaringan, Konsultan Lingkungan/AMDAL), kolaborasi riset akademik, dan dokumentasi proyek lapangan/laboratorium.
- **Referensi Desain Utama:** `DESIGN.md` di folder ini (berdasarkan Dribbble Shot #27267876 oleh Arif Mahmud), ditingkatkan dengan **iPhone-style Frosted Glass Navbar**, **Light & Night Mode kontras tinggi**, **full Framer Motion choreography & parallax hover**, serta **objek 3D interaktif (Three.js / React Three Fiber)** yang diunduh secara lokal.

---

## 2. Aturan Konsistensi Wajib (System & Content Constraints)
1. **Dilarang Menggunakan Tanda Em Dash:** Seluruh teks UI, data JSON/TS, dokumen, komentar kode, dan label dilarang memakai karakter em dash. Gunakan tanda hubung biasa (`-`), titik tengah (`·`), garis miring (`/`), titik dua (`:`), atau koma (`,`).
2. **Fidelitas Data 100% dari Sumber PDF:** Semua data identitas, riwayat kerja, magang, asisten praktikum, riset skripsi, organisasi, sertifikat, keahlian, foto, dan kontak harus berasal persis dari `CV Muhammad Afin.pdf`, `Muhammad Afin_CV.pdf`, dan `Muhammad Afin.pdf`. Tidak boleh mengarang angka, proyek, atau testimoni fiktif.
3. **Tanpa Emoji sebagai Ikon UI:** Gunakan ikon vektor SVG dari `lucide-react` untuk seluruh ikon navigasi, status, tombol, dan kartu.
4. **Mobile-First & Semua Perangkat:** Desain disusun mulai dari layar ponsel (`360px-390px`), tablet (`768px`), laptop (`1024px-1280px`), hingga monitor lebar (`1440px+`), tanpa horizontal scroll dan dengan touch target minimal `44x44px`.
5. **Aksesibilitas & Kontras (WCAG AA+):** Kontras teks normal minimal `4.5:1` baik pada Light Mode maupun Night Mode. Hormati `prefers-reduced-motion` dan nonaktifkan pointer-tilt pada layar sentuh (`hover: none`).

---

## 3. Arsitektur Teknologi
- **Build & Core:** Vite + React 19 + TypeScript
- **Styling & Theme:** Tailwind CSS v4 + CSS Custom Properties (`light` & `dark` theme class pada `<html>` dengan persistensi `localStorage`)
- **Animasi & Parallax:** `framer-motion` (`useMotionValue`, `useSpring`, `useTransform`, `useScroll`, `AnimatePresence`, `MotionConfig reducedMotion="user"`)
- **3D Interactive Engine:** `three` + `@react-three/fiber` + `@react-three/drei` dengan `<Suspense>` + WebGL `<ErrorBoundary>` + procedural fallback
- **Ikon:** `lucide-react`

---

## 4. Sistem Tema: Light Mode & High-Contrast Night Mode

### 4.1 Light Mode (Editorial Architectural Wireframe)
- Background Utama: `#FFFFFF`
- Surface Kartu / Sekunder: `#F8FAFC` / `#F4F5F7`
- Border Wireframe (`1px`): `#E2E8F0`
- Teks Utama: `#0F172A` (kontras sangat tinggi di atas putih)
- Teks Sekunder / Two-Tone Contrast: `#525E70` (memenuhi WCAG AA >= 4.5:1 di atas `#FFFFFF`)
- Aksen 1 (Bio-Lime): `#E5FF00` dengan teks di atasnya selalu `#0F172A` (kontras > 16:1)
- Aksen 2 (Sunset Gradient CTA): `linear-gradient(135deg, #EC4899 0%, #F97316 55%, #FBBF24 100%)` dengan teks `#FFFFFF` yang diperkuat drop-shadow/overlay agar tetap mudah dibaca

### 4.2 Night Mode (High-Contrast Bio-Lab Dark)
- Background Utama: `#090D16` (deep obsidian navy-charcoal, bukan abu-abu pudar)
- Surface Kartu: `#111827` dan Elevated `#182235`
- Border Wireframe (`1px`): `rgba(255, 255, 255, 0.12)`
- Teks Utama: `#F8FAFC` (kontras ~17:1 di atas `#090D16`)
- Teks Sekunder / Two-Tone Contrast: `#94A3B8` (kontras > 6:1 di atas `#090D16` dan `#111827`)
- Aksen 1 (Bio-Lime Glow): `#E5FF00` untuk highlight teks/border/badge, dipadukan teks `#090D16` pada badge solid agar kontras tetap maksimal
- Aksen 2 (Sunset Gradient CTA): Sama, dengan border tipis `rgba(255,255,255,0.2)`

### 4.3 iPhone-Style Frosted Glass Navbar
- Floating sticky capsule / bar di bagian atas layar dengan posisi aman (`top-3` / `top-4`), sudut membulat penuh (`rounded-2xl` atau `rounded-full` di desktop), lebar mengikuti container maksimal `1280px`.
- Efek Kaca iOS:
  - Light: `background: rgba(255, 255, 255, 0.72)`, `backdrop-filter: blur(22px) saturate(185%)`, `border: 1px solid rgba(15, 23, 42, 0.09)`, `box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)`.
  - Night: `background: rgba(15, 23, 42, 0.72)`, `backdrop-filter: blur(22px) saturate(185%)`, `border: 1px solid rgba(255, 255, 255, 0.14)`, `box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)`.
- Isi Navbar:
  - Kiri: Foto profil mini berbingkai `#E5FF00` + nama `Afin.`
  - Tengah (Desktop): Tautan cepat (`About`, `Skills`, `Competencies`, `Projects`, `Experience`, `Certificates`) dengan indikator pill animasi `layoutId`.
  - Kanan: Tombol **Night/Light Mode Toggle** (`Sun`/`Moon`), tombol **Toggle Bahasa (`ID` / `EN`)**, dan CTA `Contact Me` (mobile menampilkan hamburger drawer iOS glass sheet).

---

## 5. Rencana Konten & Fitur Setiap Seksi (Data Riil)

1. **Hero Section (2-Column Grid + Interactive 3D + Parallax Stage):**
   - Badge Bio-Lime: `Muhammad Afin, S.Si` + status hijau `Open for Research, Lab & Industry` + lokasi `Surabaya, Indonesia`.
   - Two-tone display headline (ID & EN switchable) menyoroti fokus **Mikrobiologi, Bioteknologi, Botani, dan Survei Avifauna**.
   - Dual CTAs: `Hubungi Saya / Contact Me` (Sunset Gradient) & `Jelajahi Riset / Explore Projects` (High-contrast Solid) + tombol unduh CV (`CV Muhammad Afin.pdf`).
   - Kolom Kanan: Kanvas 3D interaktif (model `.glb` yang diunduh + DNA Double Helix / Bio-specimen interaktif) berpadu dengan foto potret Muhammad Afin yang diekstrak dari `Muhammad Afin.pdf`, dilengkapi dua floating glass cards dengan parallax hover (`IPK 3.55 / 4.00 UNAIR` & `120 Tanaman Wijen · 16S rRNA NGS`).
2. **Key Metrics Wireframe Strip (4-Column Grid):**
   - `3.55` (IPK / 4.00 - Sarjana Biologi UNAIR, 2022 - 2026)
   - `350+` (Dosen dipantau h-index Scopus di LPJPHKI UNAIR)
   - `30/hari` (Sampel kualitas air PT. Intiland & botol planlet PT. BISI)
   - `120+` (Tanaman wijen uji biofertilizer & 10+ stasiun survei lapangan)
3. **About, Interactive Skill Ring & Value-Prop Pill Cloud:**
   - Kiri: Diagram cincin interaktif (`Komposisi Kompetensi Lab, Lapangan, Data & Media`) dengan ikon mengambang (`Microscope`, `Dna`, `BarChart3`, `Camera`) yang merespons hover/klik.
   - Kanan: Ringkasan profil terpadu lapangan-ke-laboratorium serta 3 kartu kategori tools:
     - **Lab & Molekuler:** Ekstraksi DNA & akar, PCR, 16S rRNA NGS, kultur & peremajaan bakteri, formulasi biofertilizer PGPB/PGPR, kultur jaringan *in vitro*, preparat histologi, uji kualitas air WTP.
     - **Bioinformatika, Data & AI:** PyMOL, PyRx, SPSS, GraphPad Prism, Excel/Sheets, Notion, ChatGPT, Claude, Gemini.
     - **Dokumentasi Ilmiah & Media:** Canva, CapCut, VN, Adobe Lightroom, Snapseed, PicsArt, PixelLab.
   - Pita **Tilted Interactive Pill Cloud** (mengadaptasi Dribbble Image 2) berisi keunggulan kompetitif Muhammad Afin.
4. **Core Competencies Showcase (`01//` - `04//` Interactive Selector):**
   - `01// Mikrobiologi & Biofertilizer R&D`
   - `02// Kultur Jaringan & Agronomi`
   - `03// Survei Ekologi & Avifauna AMDAL`
   - `04// Analisis Data, HKI & Media Ilmiah`
   - Klik / pilih tab untuk memicu transisi `AnimatePresence` pada spotlight card di kanan beserta daftar kapabilitas `↳`.
5. **Academic & Industry Partners Strip (`3x2` Bordered Grid):**
   - Universitas Airlangga, PT. BISI International Tbk., PT. Intiland Development Tbk., PT. Kwarsa Hexagon, LPJPHKI UNAIR, HIMBIO & Sinematografi UNAIR.
6. **Featured Research & Projects Grid (Parallax Hover Cards + 3D Accent + Detail Modal):**
   - Filter kategori (`All`, `Research`, `Industry`, `Field Survey`).
   - 6 proyek utama lengkap dengan foto dokumentasi hasil ekstraksi PDF:
     1. *Skripsi & Proyek Dosen: Biofertilizer Bakteri Gumuk Pasir pada Wijen (Sesamum indicum L. var. Winas-1)* (Aug 2024 - May 2026)
     2. *PT. Kwarsa Hexagon: Survei Avifauna PLTA Grindulu Pump Storage, Pacitan* (Sep - Dec 2026)
     3. *PT. BISI International Tbk.: Produksi Planlet Kultur Jaringan Kentang, Kediri* (Jul - Aug 2026)
     4. *PT. Intiland Development Tbk.: Uji Kualitas Air WTP & Hidroponik DFT* (Oct 2024 - Jan 2025)
     5. *KP Xylaria (P3L HIMBIO UNAIR): Eksplorasi Makrofungi Taman Nasional Alas Purwo* (Jul 2024)
     6. *LPJPHKI UNAIR: Monitoring h-index Scopus 350 Dosen & Hak Cipta* (Aug - Sep 2026)
   - Setiap kartu memiliki efek **3D Tilt Parallax Hover** dan **floating `View Detail` pill**, serta membuka modal detail berisi deskripsi lengkap, metode, hasil angka, dan galeri foto dokumentasi dari `Muhammad Afin.pdf`.
7. **Experience, Teaching Assistant & Leadership Split (Light vs Dark Cards + Interactive Tabs):**
   - Dual Spotlight Cards:
     - **Asisten Dosen Praktikum UNAIR (4 Mata Kuliah):** Biologi Dasar (20 mhs), Metode Analisis Molekuler / MAM (20-22 mhs), Biodiversitas Hewan (15 mhs), Embriologi Tumbuhan (15 mhs).
     - **Organisasi & Konferensi Internasional:** Sekjen/Wakil Ketua HIMBIO UNAIR (13 departemen, 72 anggota, 6-7 proker), UKM Sinematografi UNAIR (Lunar Film Project & seminar editing), KAJS Bali (Jun 2026), ICB3 Surabaya (Oct 2025), Pengmas Airlangga Community Development Hub Banyuwangi (Oct 2025, 25 jenis burung).
   - Tab Pendidikan & Sertifikasi: Universitas Airlangga (S1 Biologi, IPK 3.55/4.00) & SMAN 2 Kota Blitar (MIPA, rata-rata 88/100), Bahasa (Indonesia Native, English Basic / ELPT), Soft Skills.
8. **Certificates & Field Documentation Gallery (Lightbox Viewer):**
   - Menampilkan seluruh 12 sertifikat dari halaman 14 `Muhammad Afin.pdf` dalam grid responsif interaktif dengan zoom/lightbox viewer + keterangan kategori.
9. **FAQ Accordion (`01//` - `04//`) & Contact Section + Dark Architectural Footer:**
   - 4 FAQ terarah untuk rekruter & kolaborator.
   - 4 Kartu Kontak & Sosial Media (`LinkedIn`, `Instagram`, `Email`, `WhatsApp`) dengan fitur salin cepat (`Click to copy`).
   - Footer gelap kontras tinggi dengan giant display wordmark `Muhammad Afin.`

---

## 6. Strategi Ekstraksi Aset & Pengadaan Model 3D
1. **Ekstraksi Gambar PDF (`Muhammad Afin.pdf` -> `public/images/`):**
   - Ekstrak foto potret (halaman 1-2), foto dokumentasi proyek (halaman 5-13), dan 12 sertifikat (halaman 14) menggunakan Python `pymupdf` + `Pillow` (atau konversi langsung ke `.webp` beresolusi optimal agar loading cepat di mobile).
2. **Pengadaan Aset 3D (`.glb` -> `public/models/`):**
   - Cari dan unduh model 3D CC0/open-source bertema sains/biologi/alam (seperti molekul/DNA, tumbuhan/daun, burung, atau instrumen lab) ke `public/models/` disertai `ATTRIBUTION.md`.
   - Sediakan juga komponen **Procedural 3D Biology Specimens** di React Three Fiber (DNA Double Helix animasi + Molekul/Mikrosfer glossy terinspirasi kartu `Dots.` & `Ongito`) sebagai pelengkap dan fallback terjamin 60fps.

---

## 7. Struktur Folder Aplikasi
Aplikasi React dibuat di `D:\project_vibecode\porto-apin2\web\` (terpisah rapi dari file PDF mentah di root `porto-apin2`, sementara `DESIGN.md` dan `PRD.md` berada di `D:\project_vibecode\porto-apin2\`).
