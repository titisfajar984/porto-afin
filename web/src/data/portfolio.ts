export type Lang = 'id' | 'en';

export interface BiText {
  id: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  category: 'research' | 'industry' | 'field';
  categoryLabel: BiText;
  title: BiText;
  organization: string;
  period: string;
  location: string;
  shortDesc: BiText;
  fullDesc: BiText;
  highlights: BiText[];
  tags: string[];
  thumbnail: string;
  gallery: string[];
  badge3D?: 'dna' | 'bacteria' | 'cell';
}

export interface CompetencyItem {
  code: string;
  title: BiText;
  pill: BiText;
  summary: BiText;
  deliverables: BiText[];
}

export interface TeachingItem {
  role: BiText;
  period: string;
  students: string;
  focus: BiText;
}

export interface OrgItem {
  org: string;
  role: BiText;
  period: string;
  location: string;
  summary: BiText;
}

export interface CertItem {
  id: string;
  title: BiText;
  category: BiText;
  image: string;
}

export interface FaqItem {
  code: string;
  question: BiText;
  answer: BiText;
}

export const PROFILE = {
  name: 'Muhammad Afin, S.Si',
  shortName: 'Muhammad Afin',
  brand: 'Afin.',
  greeting: {
    id: 'Halo, Saya Muhammad Afin',
    en: 'Hi, Muhammad Afin Here',
  },
  availability: {
    id: 'Terbuka untuk Riset, Lab & Industri',
    en: 'Open for Research, Lab & Industry',
  },
  location: 'Surabaya, Indonesia',
  address: 'Jojoran gang V Timur Blok B no 34a, Mojo, Gubeng, Surabaya',
  email: 'afin12blitar@gmail.com',
  phoneDisplay: '+62 878-6449-6190',
  phoneHref: 'https://wa.me/6287864496190',
  linkedinUrl: 'https://www.linkedin.com/in/m-afin',
  linkedinAltUrl: 'https://www.linkedin.com/in/muhammad-afin-6288862b0',
  linkedinHandle: 'linkedin.com/in/m-afin',
  instagramUrl: 'https://www.instagram.com/mhmd.afin',
  instagramHandle: '@mhmd.afin',
  avatar: '/images/portrait/avatar-headshot.webp',
  portraitMain: '/images/portrait/hero-halfbody.webp',
  portraitAlt: '/images/portrait/p1_img1_1802x2400.webp',
  unairLogo: '/images/projects/p3_img3_1684x1684.webp',
  cvIdUrl: '/docs/CV-Muhammad-Afin-ID.pdf',
  cvCompactUrl: '/docs/Muhammad-Afin-CV.pdf',
  heroHeadline: {
    id: {
      strong1: 'Sarjana Biologi',
      muted1: 'yang memadukan',
      strong2: 'presisi laboratorium & riset lapangan',
      muted2: 'menjadi dampak nyata.',
    },
    en: {
      strong1: 'A Biology Graduate',
      muted1: 'blending',
      strong2: 'laboratory & field precision',
      muted2: 'into real-world scientific impact.',
    },
  },
  heroBio: {
    id: 'Lulusan Biologi Universitas Airlangga (IPK 3.55/4.00) dengan fokus mikrobiologi, bioteknologi, botani, kultur jaringan, ekstraksi DNA/NGS, serta survei avifauna untuk kajian AMDAL.',
    en: 'Biology graduate from Universitas Airlangga (GPA 3.55/4.00) specializing in microbiology, biotechnology, botany, plant tissue culture, DNA/NGS workflows, and AMDAL avifauna field surveys.',
  },
  aboutHeadline: {
    id: {
      strong1: 'Alur kerja terpadu dari lapangan ke laboratorium,',
      muted1: 'didukung ketelitian analitis dan dokumentasi ilmiah yang sistematis.',
    },
    en: {
      strong1: 'An integrated field-to-lab workflow,',
      muted1: 'backed by analytical rigor and systematic scientific documentation.',
    },
  },
  aboutParagraphs: {
    id: [
      'Berpengalaman dalam isolasi dan peremajaan bakteri, formulasi biofertilizer berbasis PGPR/PGPB, kultur jaringan tanaman in vitro, pembuatan preparat histologi, hingga ekstraksi DNA dan analisis komunitas mikroba berbasis 16S rRNA NGS.',
      'Terbiasa bekerja lintas lingkungan akademik maupun industri: mulai dari uji kualitas air WTP harian, produksi planlet komersial, survei avifauna metode transect dan vantage point, hingga pengelolaan data publikasi ilmiah.',
    ],
    en: [
      'Experienced across bacterial isolation and cultivation, PGPR/PGPB biofertilizer formulation, in-vitro plant tissue culture, animal and plant histology preparation, DNA extraction, and 16S rRNA amplicon sequencing analysis.',
      'Proven across academic labs, industry, and fieldwork: daily WTP water quality evaluation, commercial tissue-culture planlet production, transect and vantage-point avifauna surveys, and Scopus publication tracking.',
    ],
  },
};

export const STATS = [
  {
    value: '3.55',
    suffix: '/4.0',
    label: {
      id: 'IPK Sarjana Biologi Universitas Airlangga (2022 - 2026)',
      en: 'GPA Bachelor of Biology Science, Universitas Airlangga',
    },
  },
  {
    value: '350',
    suffix: '+',
    label: {
      id: 'Dosen dipantau h-index Scopus di LPJPHKI UNAIR',
      en: 'Lecturers tracked for Scopus h-index at LPJPHKI UNAIR',
    },
  },
  {
    value: '30',
    suffix: '/day',
    label: {
      id: 'Sampel kualitas air harian & botol kultur jaringan planlet',
      en: 'Daily WTP water samples & tissue-culture planlet bottles',
    },
  },
  {
    value: '120',
    suffix: '+',
    label: {
      id: 'Tanaman wijen uji biofertilizer & 10+ titik survei lapangan',
      en: 'Sesame plants in biofertilizer trial & 10+ survey stations',
    },
  },
];

export const TOOL_SEGMENTS = [
  {
    id: 'microbiology',
    pct: 38,
    color: '#E5FF00',
    label: { id: 'Mikrobiologi & Molekuler', en: 'Microbiology & Molecular' },
    desc: {
      id: 'Ekstraksi DNA & akar, PCR, 16S rRNA NGS, kultur & peremajaan bakteri, formulasi biofertilizer PGPR.',
      en: 'DNA & root DNA extraction, PCR, 16S rRNA NGS, bacterial culture & PGPR biofertilizer formulation.',
    },
  },
  {
    id: 'botany',
    pct: 24,
    color: '#EC4899',
    label: { id: 'Botani & Kultur Jaringan', en: 'Botany & Tissue Culture' },
    desc: {
      id: 'Kultur jaringan in vitro (media 20L/2 hari, 30 botol/hari), penanaman eksplan, sortasi kontaminasi.',
      en: 'In-vitro plant tissue culture (20L media/2 days, 30 bottles/day), explant planting, QC sorting.',
    },
  },
  {
    id: 'field',
    pct: 20,
    color: '#F97316',
    label: { id: 'Survei Ekologi & Lingkungan', en: 'Field Ecology & Environment' },
    desc: {
      id: 'Survei avifauna AMDAL (transect, point count, vantage point 2km), makrofungi & uji kualitas air WTP.',
      en: 'AMDAL avifauna survey (transect, point count, 2km vantage point), macrofungi & WTP water testing.',
    },
  },
  {
    id: 'data',
    pct: 18,
    color: '#38BDF8',
    label: { id: 'Bioinformatika, Data & Media', en: 'Bioinformatics, Data & Media' },
    desc: {
      id: 'PyMOL, PyRx, SPSS, GraphPad Prism, Excel, Notion, AI Tools, serta Canva, CapCut & Lightroom.',
      en: 'PyMOL, PyRx, SPSS, GraphPad Prism, Excel, Notion, AI Tools, plus Canva, CapCut & Lightroom.',
    },
  },
];

export const TOOL_CARDS = [
  {
    title: { id: 'Laboratorium & Molekuler', en: 'Laboratory & Molecular' },
    badge: 'Lab Core',
    items: [
      'DNA & Root Extraction',
      'PCR & 16S rRNA NGS',
      'Bacterial Culture & PGPR',
      'In-Vitro Tissue Culture',
      'Plant & Animal Histology',
      'WTP Water Quality Test',
    ],
  },
  {
    title: { id: 'Bioinformatika, Data & AI', en: 'Bioinformatics, Data & AI' },
    badge: 'Analytics',
    items: [
      'PyMOL (Protein Viz)',
      'PyRx (Docking)',
      'SPSS & GraphPad Prism',
      'Microsoft Excel & Word',
      'Google Docs, Sheets & Notion',
      'AI-Assisted Analysis (Claude, ChatGPT, Gemini)',
    ],
  },
  {
    title: { id: 'Dokumentasi Ilmiah & Media', en: 'Scientific Media & Editing' },
    badge: 'Creative',
    items: [
      'Canva (Modules & Posters)',
      'CapCut & VN (After Movie)',
      'Adobe Lightroom & Snapseed',
      'PicsArt & PixelLab',
      'Conference Design (ICB3)',
      'Production & Editing Mentor',
    ],
  },
];

export const VALUE_PILLS = [
  { text: { id: 'Alur Terpadu Lapangan ke Lab', en: 'Field-to-Lab Integrated' }, tone: 'lime' as const, tilt: -2 },
  { text: { id: 'Ekstraksi DNA, PCR & NGS', en: 'DNA Extraction, PCR & NGS' }, tone: 'dark' as const, tilt: 1.5 },
  { text: { id: 'Kultur Jaringan 30 Botol/Hari', en: '30 Bottles/Day Tissue Culture' }, tone: 'light' as const, tilt: -1 },
  { text: { id: 'Survei Avifauna AMDAL (2km)', en: 'AMDAL Avifauna Survey (2km)' }, tone: 'lime' as const, tilt: 2 },
  { text: { id: 'Biofertilizer Bakteri Gumuk Pasir', en: 'Sand-Dune PGPR Biofertilizer' }, tone: 'light' as const, tilt: -1.5 },
  { text: { id: 'PyMOL, PyRx, SPSS & GraphPad', en: 'PyMOL, PyRx, SPSS & GraphPad' }, tone: 'dark' as const, tilt: 1 },
  { text: { id: 'Uji Kualitas Air 30 Sampel/Hari', en: '30 Samples/Day Water Quality' }, tone: 'light' as const, tilt: -2 },
  { text: { id: '4x Asisten Praktikum UNAIR', en: '4x UNAIR Lab Assistant' }, tone: 'lime' as const, tilt: 1.5 },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    code: '01//',
    title: { id: 'Mikrobiologi & Biofertilizer R&D', en: 'Microbiology & Biofertilizer R&D' },
    pill: { id: 'Lab & Molekuler', en: 'Lab & Molecular' },
    summary: {
      id: 'Riset lengkap mulai dari isolasi bakteri pemacu pertumbuhan tanaman, peremajaan kultur, formulasi biofertilizer cair, hingga ekstraksi DNA rizosfer dan analisis sekuensing 16S rRNA.',
      en: 'End-to-end microbiology research from PGPB/PGPR isolation, bacterial cultivation, and liquid biofertilizer formulation to rhizosphere DNA extraction and 16S rRNA amplicon analysis.',
    },
    deliverables: [
      { id: 'Isolasi & Peremajaan Kultur Bakteri', en: 'Bacterial Isolation & Rejuvenation' },
      { id: 'Formulasi Biofertilizer (8L / 2 Minggu)', en: 'Biofertilizer Formulation (8L / 2 Weeks)' },
      { id: 'Ekstraksi DNA & Protein serta PCR', en: 'DNA & Protein Extraction and PCR' },
      { id: 'Analisis Komunitas Mikroba 16S rRNA NGS', en: '16S rRNA NGS Microbial Community Analysis' },
      { id: 'Pembuatan Preparat Histologi Hewan & Tumbuhan', en: 'Animal & Plant Histology Slide Prep' },
      { id: 'Penyusunan Manuskrip & Publikasi Scopus', en: 'Scientific Manuscript & Scopus Revision' },
    ],
  },
  {
    code: '02//',
    title: { id: 'Kultur Jaringan & Agronomi', en: 'Plant Tissue Culture & Agronomy' },
    pill: { id: 'Produksi In Vitro', en: 'In-Vitro Production' },
    summary: {
      id: 'Pengalaman industri kultur jaringan tanaman pangan di PT. BISI International Tbk. serta budidaya hidroponik NFT/DFT dan uji pertumbuhan agronomi di greenhouse.',
      en: 'Industrial plant tissue culture workflow at PT. BISI International Tbk. alongside DFT hydroponic setup and controlled greenhouse crop evaluation.',
    },
    deliverables: [
      { id: 'Produksi Planlet 30 Botol/Hari (@ 20 Planlet)', en: '30 Bottles/Day Planlet Production (20/bottle)' },
      { id: 'Pembuatan Media Kultur Jaringan (20L / 2 Hari)', en: 'Tissue Culture Media Prep (20L / 2 Days)' },
      { id: 'Penanaman Eksplan & Teknik Aseptik', en: 'Explant Inoculation & Aseptic Technique' },
      { id: 'Sortasi & Pengendalian Kontaminasi', en: 'Contamination Screening & QC Sorting' },
      { id: 'Pengukuran Pertumbuhan Berkala (120 Tanaman)', en: 'Bi-weekly Growth Monitoring (120 Plants)' },
      { id: 'Instalasi & Pemeliharaan Hidroponik DFT', en: 'DFT Hydroponic Garden Implementation' },
    ],
  },
  {
    code: '03//',
    title: { id: 'Survei Ekologi & Avifauna AMDAL', en: 'Field Ecology & AMDAL Surveys' },
    pill: { id: 'Survei Lapangan', en: 'Field Survey' },
    summary: {
      id: 'Eksekusi survei keanekaragaman hayati di berbagai bentang alam untuk proyek infrastruktur energi (PLTA Grindulu), taman nasional, dan pengembangan ekowisata desa.',
      en: 'Biodiversity field surveys for energy infrastructure environmental impact assessments (PLTA Grindulu), national parks, and community ecotourism.',
    },
    deliverables: [
      { id: 'Metode Transect & Point Count (10 Titik)', en: 'Transect & Point Count (10 Stations)' },
      { id: 'Vantage Point Raptor & Burung Air (±2 km)', en: 'Vantage Point for Raptors & Waterbirds (±2 km)' },
      { id: 'Metode Jelajah Ekowisata (25 Jenis Burung)', en: 'Exploratory Survey (25 Bird Species)' },
      { id: 'Sampling & Identifikasi Makrofungi (10 Stasiun)', en: 'Macrofungi Sampling & ID (10 Stations)' },
      { id: 'Uji Kualitas Air Harian WTP (30 Sampel/Hari)', en: 'Daily WTP Water Quality Evaluation (30/day)' },
      { id: 'Pelaporan Data & Dokumentasi AMDAL', en: 'Survey Data Synthesis & AMDAL Reporting' },
    ],
  },
  {
    code: '04//',
    title: { id: 'Analisis Data, HKI & Media Ilmiah', en: 'Data Analysis, IP & Scientific Media' },
    pill: { id: 'Data & Kreatif', en: 'Data & Creative' },
    summary: {
      id: 'Menggabungkan pengolahan data statistik dan visualisasi protein dengan kemampuan dokumentasi acara internasional, desain modul, serta produksi video.',
      en: 'Combining statistical analysis and molecular visualization with international symposium documentation, graphic module design, and video post-production.',
    },
    deliverables: [
      { id: 'Visualisasi Protein (PyMOL & PyRx)', en: 'Protein Visualization (PyMOL & PyRx)' },
      { id: 'Analisis Statistik (SPSS, GraphPad, Excel)', en: 'Statistical Analysis (SPSS, GraphPad, Excel)' },
      { id: 'Monitoring h-index Scopus (350 Dosen / 4 Fakultas)', en: 'Scopus h-index Monitoring (350 Lecturers)' },
      { id: 'Pendaftaran Hak Cipta & Publikasi Karya Ilmiah', en: 'Copyright Registration & Publication Records' },
      { id: 'Desain Perlengkapan Konferensi (ICB3 & KAJS)', en: 'Conference Branding & Modules (ICB3 & KAJS)' },
      { id: 'Produksi After Movie & Seminar Editing', en: 'Video After-Movie Production & Editing' },
    ],
  },
];

export const PARTNERS = [
  {
    name: 'Universitas Airlangga',
    role: { id: 'S1 Biologi · 4x Asisten Lab · Riset', en: 'B.Sc Biology · 4x Lab Assistant · Research' },
  },
  {
    name: 'PT. BISI International Tbk.',
    role: { id: 'Produksi Planlet Kultur Jaringan', en: 'Plant Tissue Culture Planlet Production' },
  },
  {
    name: 'PT. Intiland Development Tbk.',
    role: { id: 'Environment Dept & Water Quality Test', en: 'Environment Dept & Water Quality Test' },
  },
  {
    name: 'PT. Kwarsa Hexagon',
    role: { id: 'Avifauna Surveyor (PLTA Grindulu)', en: 'Avifauna Surveyor (PLTA Grindulu)' },
  },
  {
    name: 'LPJPHKI UNAIR',
    role: { id: 'Data Entry · Scopus h-index & HKI', en: 'Data Entry · Scopus h-index & IP' },
  },
  {
    name: 'HIMBIO & Sinematografi UNAIR',
    role: { id: 'Sekretaris Jendral & Divisi Produksi', en: 'Secretary General & Production Div.' },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wijen-biofertilizer',
    category: 'research',
    categoryLabel: { id: 'Riset Skripsi & Dosen', en: 'Thesis & Faculty Research' },
    title: {
      id: 'Biofertilizer Bakteri Gumuk Pasir & Mikrobioma Rizosfer Wijen',
      en: 'Sand-Dune Bacterial Biofertilizer & Sesame Rhizosphere Microbiome',
    },
    organization: 'Universitas Airlangga (Skripsi & Proyek S2 Biologi)',
    period: 'Aug 2024 - May 2026',
    location: 'Surabaya, Indonesia',
    shortDesc: {
      id: 'Uji kombinasi biofertilizer berbasis bakteri gumuk pasir (8L/2 minggu) pada 120 tanaman wijen (Sesamum indicum L. var. Winas-1) dan analisis komunitas bakteri rizosfer.',
      en: 'Combined sand-dune bacterial biofertilizer (8L/2 weeks) trial across 120 sesame plants (Sesamum indicum L. var. Winas-1) paired with rhizosphere DNA and 16S rRNA NGS analysis.',
    },
    fullDesc: {
      id: 'Penelitian terpadu yang mencakup proyek kolaborasi dosen & mahasiswa S2 (Aug 2024 - Jan 2025) serta Proyek Tugas Akhir (Aug 2025 - May 2026). Meliputi formulasi 8 liter biofertilizer per 2 minggu, perlakuan dan pengukuran pertumbuhan 120 tanaman wijen secara berkala tiap 2 minggu, ekstraksi DNA bakteri rizosfer dari 8 tanaman sampel, hingga penulisan artikel ilmiah (tahap revisi reviewer dan target publikasi jurnal terindeks Scopus).',
      en: 'Integrated research spanning a lecturer-postgraduate collaboration (Aug 2024 - Jan 2025) and undergraduate thesis (Aug 2025 - May 2026). Covered 8L/2-week biofertilizer formulation, bi-weekly growth/yield measurements on 120 sesame plants, rhizosphere bacterial DNA extraction across 8 sampled plants, and manuscript preparation for Scopus-indexed journal submission.',
    },
    highlights: [
      { id: 'Produksi 8 liter biofertilizer berbasis bakteri setiap 2 minggu', en: 'Formulated 8L bacterial biofertilizer every 2 weeks' },
      { id: 'Monitoring pertumbuhan & produktivitas 120 tanaman wijen di greenhouse', en: 'Evaluated growth & yield of 120 sesame plants in greenhouse' },
      { id: 'Ekstraksi DNA rizosfer 8 tanaman untuk analisis komunitas bakteri (16S rRNA)', en: 'Extracted rhizosphere DNA from 8 plants for 16S rRNA community analysis' },
      { id: 'Penyusunan artikel ilmiah tahap revisi reviewer & target Scopus', en: 'Co-authored manuscript under reviewer revision & Scopus target' },
    ],
    tags: ['Microbiology', '16S rRNA NGS', 'Biofertilizer', 'DNA Extraction'],
    thumbnail: '/images/projects/p7_img1_675x900.webp',
    gallery: [
      '/images/projects/p7_img1_675x900.webp',
      '/images/projects/p6_img1_908x1210.webp',
      '/images/projects/p6_img2_1210x1613.webp',
      '/images/projects/p7_img4_675x900.webp',
    ],
    badge3D: 'bacteria',
  },
  {
    id: 'kwarsa-avifauna',
    category: 'field',
    categoryLabel: { id: 'Survei Lapangan AMDAL', en: 'AMDAL Field Survey' },
    title: {
      id: 'Survei Avifauna Proyek PLTA Grindulu Pump Storage',
      en: 'Avifauna Biodiversity Survey - PLTA Grindulu Pump Storage',
    },
    organization: 'PT. Kwarsa Hexagon (Bandung - Site Pacitan)',
    period: 'Sep 2026 - Dec 2026',
    location: 'Pacitan, Jawa Timur',
    shortDesc: {
      id: 'Survei keanekaragaman burung menggunakan metode transect, point count, dan vantage point (radius ±2 km) di 10 titik pengamatan proyek PLTA Grindulu.',
      en: 'Avifauna biodiversity assessment across 10 observation stations at PLTA Grindulu using transect, point count, and ±2 km vantage-point methods for raptors and waterbirds.',
    },
    fullDesc: {
      id: 'Bertugas sebagai Avifauna Surveyor pada proyek pembangunan PLTA Grindulu Pump Storage. Melakukan pendataan keanekaragaman burung dengan metode transect dan point count, serta metode vantage point yang berfokus pada burung pemangsa (raptor) dan burung air dengan mencatat rute terbang, ketinggian, dan jenis burung pada jangkauan ±2 km di 10 titik pengamatan, lalu menyusun laporan hasil survei tiap metode.',
      en: 'Served as Avifauna Surveyor for the PLTA Grindulu Pump Storage development project. Conducted biodiversity sampling via transect and point count, plus ±2 km vantage-point tracking focused on raptors and waterbirds (recording flight paths, altitude, and species) across 10 stations, delivering full method-specific survey reports.',
    },
    highlights: [
      { id: '10 titik pengamatan aktif menggunakan transect & point count', en: '10 active stations covered via transect & point count' },
      { id: 'Pemantauan raptor & burung air (vantage point radius ±2 km)', en: 'Raptor & waterbird flight tracking (vantage point ±2 km range)' },
      { id: 'Rekapitulasi data spasial & penyusunan laporan hasil survei', en: 'Flight route data synthesis & formal survey reporting' },
    ],
    tags: ['Avifauna', 'Transect', 'Vantage Point', 'AMDAL'],
    thumbnail: '/images/projects/p12_img2_1440x927.webp',
    gallery: [
      '/images/projects/p12_img2_1440x927.webp',
      '/images/projects/p11_img2_1600x901.webp',
      '/images/projects/p13_img1_1728x972.webp',
      '/images/projects/p13_img2_1728x972.webp',
    ],
    badge3D: 'cell',
  },
  {
    id: 'bisi-tissue-culture',
    category: 'industry',
    categoryLabel: { id: 'Magang Industri Agribisnis', en: 'Agribusiness Internship' },
    title: {
      id: 'Produksi Planlet Kultur Jaringan Kentang',
      en: 'In-Vitro Tissue Culture Planlet Production',
    },
    organization: 'PT. BISI International Tbk.',
    period: 'Jul 2026 - Aug 2026',
    location: 'Kediri, Jawa Timur',
    shortDesc: {
      id: 'Produksi laboratorium 30 botol/hari (@ 20 planlet/botol), formulasi media kultur 20 liter per 2 hari, evaluasi pertumbuhan, serta sortasi kontaminasi.',
      en: 'Laboratory production of 30 culture bottles/day (20 planlets/bottle), 20L culture media preparation every 2 days, growth evaluation, and contamination sorting.',
    },
    fullDesc: {
      id: 'Program magang mandiri selama 2 bulan di divisi produksi planlet PT. BISI International Tbk. (perusahaan pangan jagung, kentang, dan tomat). Fokus utama mencakup penanaman eksplan kentang secara aseptis di laminar airflow sebanyak 30 botol per hari, persiapan 20 liter media kultur tiap 2 hari, optimasi pertumbuhan, dan pengendalian mutu melalui pemilahan botol bebas kontaminasi.',
      en: 'Two-month independent internship in plantlet production at PT. BISI International Tbk. Executed aseptic in-vitro propagation producing 30 bottles daily (20 planlets each), formulated 20 liters of tissue culture medium every 2 days, monitored growth kinetics, and maintained contamination-free stock.',
    },
    highlights: [
      { id: '30 botol/hari produksi planlet (@ 20 planlet setiap botol)', en: '30 bottles/day planlet propagation (20 planlets per bottle)' },
      { id: 'Pembuatan 20 liter media kultur jaringan setiap 2 hari', en: 'Formulated 20L tissue culture media every 2 days' },
      { id: 'Optimasi laju tumbuh & sortasi ketat kontaminasi', en: 'Growth optimization & strict contamination screening' },
    ],
    tags: ['Tissue Culture', 'Planlet QC', 'Aseptic Lab', 'Media Prep'],
    thumbnail: '/images/projects/p9_img2_508x901.webp',
    gallery: [
      '/images/projects/p9_img2_508x901.webp',
      '/images/projects/p9_img3_508x901.webp',
      '/images/projects/p9_img4_508x901.webp',
      '/images/projects/p9_img5_761x1352.webp',
    ],
    badge3D: 'dna',
  },
  {
    id: 'intiland-environment',
    category: 'industry',
    categoryLabel: { id: 'Magang Industri Lingkungan', en: 'Environmental Internship' },
    title: {
      id: 'Uji Kualitas Air WTP & Hidroponik DFT',
      en: 'Daily WTP Water Quality Testing & DFT Hydroponics',
    },
    organization: 'PT. Intiland Development Tbk.',
    period: 'Oct 2024 - Jan 2025',
    location: 'Indonesia',
    shortDesc: {
      id: 'Evaluasi 30 sampel kualitas air setiap hari pada divisi Lingkungan & Water Treatment Plant (WTP), serta pemanfaatan taman kantor menjadi kebun hidroponik sistem DFT.',
      en: 'Evaluated 30 daily water quality samples across Environment and Water Treatment Plant (WTP) divisions while converting office grounds into a DFT hydroponic garden.',
    },
    fullDesc: {
      id: 'Program magang kurikulum akademik 4 bulan di PT. Intiland Development Tbk. Terlibat pada 3 divisi (Lingkungan, Water Treatment Plant/WTP, dan Administrasi) dengan tugas harian menguji 30 sampel kualitas air, merancang kebun hidroponik sistem DFT, menyelenggarakan event Hari Kesehatan Nasional (pembagian 50 pack wedang uwuh & tanaman mint), serta rekapitulasi data materil kompleks perumahan.',
      en: 'Four-month academic internship rotating across Environment, Water Treatment Plant (WTP), and Administration divisions. Conducted 30 daily water quality tests, built a DFT hydroponic garden, organized a National Health Day event (distributing 50 packs of wedang uwuh and mint plants), and compiled residential facility records.',
    },
    highlights: [
      { id: 'Evaluasi 30 sampel kualitas air setiap hari selama magang', en: 'Tested 30 water quality samples daily throughout internship' },
      { id: 'Transformasi taman belakang kantor menjadi kebun hidroponik DFT', en: 'Converted backyard plot into functional DFT hydroponic garden' },
      { id: 'Eksekusi acara HKN (50 pack wedang uwuh & tanaman mint)', en: 'Led HKN community health event (50 herbal & mint packs)' },
    ],
    tags: ['Water Quality', 'WTP', 'Hydroponics DFT', 'Environment'],
    thumbnail: '/images/projects/p8_img3_1210x908.webp',
    gallery: [
      '/images/projects/p8_img3_1210x908.webp',
      '/images/projects/p8_img2_896x504.webp',
      '/images/projects/p8_img4_900x1200.webp',
      '/images/projects/p8_img5_504x896.webp',
    ],
    badge3D: 'bacteria',
  },
  {
    id: 'xylaria-alas-purwo',
    category: 'research',
    categoryLabel: { id: 'Riset Lapangan Mikologi', en: 'Mycology Field Research' },
    title: {
      id: 'Eksplorasi Makrofungi KP Xylaria - TN Alas Purwo',
      en: 'KP Xylaria Macrofungi Survey - Alas Purwo National Park',
    },
    organization: 'HIMBIO Universitas Airlangga (P3L)',
    period: 'Jul 2024',
    location: 'Taman Nasional Alas Purwo, Banyuwangi',
    shortDesc: {
      id: 'Sampling, identifikasi morfologi, dan dokumentasi makrofungi di 10 stasiun Taman Nasional Alas Purwo dalam kegiatan Pelatihan, Pengembangan, dan Penelitian (P3L).',
      en: 'Sampled, identified, and documented macrofungi biodiversity across 10 forest stations in Alas Purwo National Park as part of the P3L research expedition.',
    },
    fullDesc: {
      id: 'Anggota Kelompok Penelitian (KP) Xylaria pada kegiatan P3L di bawah naungan Himpunan Mahasiswa Biologi UNAIR. Melakukan sampling langsung di 10 stasiun pengamatan hutan Taman Nasional Alas Purwo, identifikasi taksonomi makrofungi, dokumentasi spesimen di habitat alami, penyusunan laporan ilmiah, serta seminar hasil penelitian.',
      en: 'Member of the Xylaria Research Group during P3L HIMBIO UNAIR. Conducted field collection across 10 designated stations in Alas Purwo National Park, morphological identification of macrofungi specimens, in-situ photography, scientific report writing, and research seminar presentation.',
    },
    highlights: [
      { id: 'Sampling jamur makrofungi pada 10 stasiun di TN Alas Purwo', en: 'Sampled macrofungi across 10 forest stations in Alas Purwo' },
      { id: 'Identifikasi spesimen & dokumentasi habitat lapangan', en: 'Taxonomic specimen identification & habitat documentation' },
      { id: 'Penyusunan laporan ilmiah & seminar hasil penelitian', en: 'Authored technical report & presented findings at seminar' },
    ],
    tags: ['Mycology', 'Biodiversity', 'Field Sampling', 'Alas Purwo'],
    thumbnail: '/images/projects/p5_img1_1600x1200.webp',
    gallery: [
      '/images/projects/p5_img1_1600x1200.webp',
      '/images/projects/p5_img2_1024x683.webp',
      '/images/projects/p5_img3_1248x936.webp',
    ],
    badge3D: 'cell',
  },
  {
    id: 'lpjphki-scopus',
    category: 'industry',
    categoryLabel: { id: 'Magang Manajemen Riset', en: 'Research Operations Internship' },
    title: {
      id: 'Monitoring Scopus h-index & Hak Cipta 350 Dosen',
      en: 'Scopus h-index Monitoring & IP Registration (350 Lecturers)',
    },
    organization: 'LPJPHKI Universitas Airlangga',
    period: 'Aug 2026 - Sep 2026',
    location: 'Surabaya, Indonesia',
    shortDesc: {
      id: 'Rekapitulasi data pendaftaran hak cipta dan publikasi ilmiah, monitoring h-index Scopus 350 dosen dari 4 fakultas, serta produksi konten apresiasi publikasi.',
      en: 'Managed copyright & publication records, monitored Scopus h-index across 350 lecturers from 4 faculties, and produced social media appreciation campaigns.',
    },
    fullDesc: {
      id: 'Magang kerja sebagai Data Entry di Lembaga Pengembangan Jurnal, Publikasi, dan Hak Kekayaan Intelektual (LPJPHKI) Universitas Airlangga. Bertanggung jawab dalam pendataan dan registrasi hak cipta dosen, pelacakan performa h-index Scopus untuk 350 dosen lintas 4 fakultas, pelaporan acara resmi lembaga, dan pembuatan konten Instagram apresiasi capaian publikasi.',
      en: 'Data Entry internship at UNAIR Institute for Journal, Publication, and Intellectual Property Development (LPJPHKI). Handled copyright filing records, tracked Scopus h-index metrics for 350 faculty members across 4 faculties, documented institutional events, and designed publication milestone content.',
    },
    highlights: [
      { id: 'Monitoring h-index Scopus 350 dosen dari 4 fakultas UNAIR', en: 'Monitored Scopus h-index for 350 faculty across 4 faculties' },
      { id: 'Rekapitulasi data & pendaftaran hak cipta karya ilmiah dosen', en: 'Compiled & registered faculty copyright and publication datasets' },
      { id: 'Dokumentasi acara resmi & desain konten Instagram lembaga', en: 'Event documentation & institutional Instagram content creation' },
    ],
    tags: ['Scopus Metrics', 'Intellectual Property', 'Data Entry', 'Media'],
    thumbnail: '/images/projects/p10_img2_1200x676.webp',
    gallery: [
      '/images/projects/p10_img2_1200x676.webp',
      '/images/projects/p10_img3_1200x676.webp',
      '/images/projects/p10_img4_508x901.webp',
      '/images/projects/p10_img5_508x901.webp',
    ],
    badge3D: 'dna',
  },
];

export const TEACHING_EXPERIENCES: TeachingItem[] = [
  {
    role: { id: 'Asisten Dosen Praktikum Biodiversitas Hewan', en: 'Teaching Assistant - Animal Biodiversity Lab' },
    period: 'Mar 2026 - May 2026',
    students: '15 mahasiswa',
    focus: {
      id: 'Membimbing praktikum vertebrata (aves, mamalia, reptil, amfibi), monitoring softskill & hardskill, serta pengawasan praktikum lapangan.',
      en: 'Guided vertebrate lab & fieldwork (aves, mammals, reptiles, amphibians), evaluating soft & technical skills for 15 students.',
    },
  },
  {
    role: { id: 'Asisten Dosen Praktikum Embriologi Tumbuhan', en: 'Teaching Assistant - Plant Embryology Lab' },
    period: 'Mar 2026 - May 2026',
    students: '15 mahasiswa',
    focus: {
      id: 'Koordinasi praktikum, persiapan alat & bahan mikroskopi embrio tumbuhan, penyampaian materi, dan evaluasi 15 mahasiswa.',
      en: 'Coordinated lab execution, prepared embryology specimens/apparatus, delivered instruction, and graded 15 students.',
    },
  },
  {
    role: { id: 'Asisten Dosen Praktikum Metode Analisis Molekuler (MAM)', en: 'Teaching Assistant - Molecular Analysis Methods (MAM)' },
    period: 'Feb 2025 - Jul 2025',
    students: '20 - 22 mahasiswa',
    focus: {
      id: 'Monitoring dan pendampingan teknis ekstraksi protein dan DNA serta evaluasi pemahaman 20 - 22 mahasiswa praktikan.',
      en: 'Supervised protein and DNA extraction workflows, guided bench protocols, and evaluated 20 - 22 students.',
    },
  },
  {
    role: { id: 'Asisten Dosen Praktikum Biologi Dasar', en: 'Teaching Assistant - General Biology Lab' },
    period: 'Feb 2025 - Jul 2025',
    students: '20 mahasiswa',
    focus: {
      id: 'Mengawasi jalannya praktikum dasar, mengarahkan praktikan, serta menilai keterampilan laboratorium 20 mahasiswa.',
      en: 'Directed foundational biology lab sessions, mentored freshmen, and graded practical assessments for 20 students.',
    },
  },
];

export const ORGANIZATIONS: OrgItem[] = [
  {
    org: 'Korean Asian Joint Symposium (KAJS) x WURCD',
    role: { id: 'Staff Bidang Dokumentasi & Perlengkapan', en: 'Documentation & Logistics Staff' },
    period: 'Jun 2026',
    location: 'Bali, Indonesia',
    summary: {
      id: 'Mendokumentasikan rangkaian pertemuan peneliti Korea dan Asia di 3 ruangan (@ 20 peserta), pemilahan arsip visual, dan pengadaan perlengkapan.',
      en: 'Documented symposium sessions across 3 rooms (20 researchers each), organized media archives, and managed equipment logistics.',
    },
  },
  {
    org: 'International Conference of Bioscience, Biodiversity & Biotechnology (ICB3)',
    role: { id: 'Staff Bidang Dokumentasi & Sponsor', en: 'Documentation & Sponsorship Staff' },
    period: 'Oct 2025',
    location: 'Surabaya, Indonesia',
    summary: {
      id: 'Mendesain proposal sponsor, ID card, banner, VBG, merchandise, dan guidebook, serta produksi dokumentasi & after movie konferensi.',
      en: 'Designed sponsorship decks, ID cards, banners, virtual backgrounds, merch, and guidebooks plus event after-movie production.',
    },
  },
  {
    org: 'Airlangga Community Development Hub',
    role: { id: 'Surveyor Avifauna & Pengabdian Masyarakat', en: 'Avifauna Surveyor & Community Outreach' },
    period: 'Oct 2025',
    location: 'Desa Wringin Putih & TN Alas Purwo, Banyuwangi',
    summary: {
      id: 'Pendataan keanekaragaman burung metode jelajah (menemukan 25 jenis burung) untuk ekowisata desa serta sosialisasi biofertilizer.',
      en: 'Surveyed 25 bird species via exploratory trails for local ecotourism planning and introduced biofertilizer practices.',
    },
  },
  {
    org: 'Himpunan Mahasiswa Biologi (HIMBIO) UNAIR',
    role: { id: 'Sekretaris Jendral / Wakil Ketua', en: 'Secretary General / Vice President' },
    period: 'Jan 2024 - Dec 2024',
    location: 'Surabaya, Indonesia',
    summary: {
      id: 'Mengkoordinasikan alur informasi 13 departemen dan 72 anggota serta melakukan monitoring menyeluruh terhadap 6 hingga 7 program kerja himpunan.',
      en: 'Coordinated communications across 13 departments and 72 members while supervising 6 to 7 annual student association programs.',
    },
  },
  {
    org: 'UKM Sinematografi Universitas Airlangga',
    role: { id: 'Staff Divisi Produksi', en: 'Production Division Staff' },
    period: 'Jan 2023 - Present',
    location: 'Surabaya, Indonesia',
    summary: {
      id: 'Mengadakan seminar skill editing tiap 4 bulan sekali bagi seluruh staf serta mengelola proyek film tahunan (Lunar Film Project).',
      en: 'Hosted quarterly video-editing workshops for staff and monitored the annual Lunar Film Project production pipeline.',
    },
  },
];

export const EDUCATION = [
  {
    school: 'Universitas Airlangga (UNAIR)',
    degree: { id: 'Sarjana Sains (S.Si) - Biologi', en: 'Bachelor of Biology Science (S.Si)' },
    period: 'Aug 2022 - 2026',
    score: 'IPK / GPA: 3.55 / 4.00',
    details: {
      id: 'Fokus pada mikrobiologi, biologi molekuler, bioteknologi, botani, kultur jaringan, formulasi PGPB/PGPR biofertilizer, PCR, 16S rRNA amplicon sequencing, dan biologi lingkungan.',
      en: 'Focused on microbiology, molecular biology, biotechnology, botany, tissue culture, PGPB/PGPR biofertilizer formulation, PCR, 16S rRNA amplicon sequencing, and environmental biology.',
    },
  },
  {
    school: 'SMAN 2 Kota Blitar',
    degree: { id: 'Jurusan MIPA / IPA', en: 'Mathematics & Natural Sciences (MIPA)' },
    period: '2019 - 2022',
    score: 'Rata-rata: 88 / 100',
    details: {
      id: 'Fondasi kuat di bidang ilmu hayati, kimia dasar, dan analisis ilmiah.',
      en: 'Strong academic foundation in biology, chemistry, and analytical sciences.',
    },
  },
];

export const SOFT_SKILLS = {
  id: [
    'Analytical Thinking',
    'Problem Solving',
    'Critical Thinking',
    'Team Collaboration',
    'Communication',
    'Time Management',
    'Adaptability & Flexibility',
    'Organizational Leadership',
    'Continuous Learning',
  ],
  en: [
    'Analytical Thinking',
    'Problem Solving',
    'Critical Thinking',
    'Team Collaboration',
    'Communication',
    'Time Management',
    'Adaptability & Flexibility',
    'Organizational Leadership',
    'Continuous Learning',
  ],
};

export const CERTIFICATES: CertItem[] = [
  { id: 'c1', title: { id: 'Sertifikat Kompetensi / Praktikum 01', en: 'Competency & Lab Certificate 01' }, category: { id: 'Akademik & Lab', en: 'Academic & Lab' }, image: '/images/certs/cert_1_639x436.webp' },
  { id: 'c2', title: { id: 'Sertifikat Kompetensi / Praktikum 02', en: 'Competency & Lab Certificate 02' }, category: { id: 'Akademik & Lab', en: 'Academic & Lab' }, image: '/images/certs/cert_2_607x428.webp' },
  { id: 'c3', title: { id: 'Sertifikat Pengalaman & Pelatihan 03', en: 'Training & Experience Certificate 03' }, category: { id: 'Riset & Industri', en: 'Research & Industry' }, image: '/images/certs/cert_3_900x642.webp' },
  { id: 'c4', title: { id: 'Sertifikat Pengalaman & Pelatihan 04', en: 'Training & Experience Certificate 04' }, category: { id: 'Riset & Industri', en: 'Research & Industry' }, image: '/images/certs/cert_4_900x662.webp' },
  { id: 'c5', title: { id: 'Dokumen Kredensial Resmi 05', en: 'Official Credential Document 05' }, category: { id: 'Sertifikasi & ELPT', en: 'Certification & ELPT' }, image: '/images/certs/cert_5_639x902.webp' },
  { id: 'c6', title: { id: 'Dokumen Kredensial Resmi 06', en: 'Official Credential Document 06' }, category: { id: 'Sertifikasi & ELPT', en: 'Certification & ELPT' }, image: '/images/certs/cert_6_621x925.webp' },
  { id: 'c7', title: { id: 'Sertifikat Kepanitiaan & Konferensi 07', en: 'Conference & Committee Certificate 07' }, category: { id: 'Konferensi & Organisasi', en: 'Conference & Org' }, image: '/images/certs/cert_7_433x309.webp' },
  { id: 'c8', title: { id: 'Sertifikat Kepanitiaan & Konferensi 08', en: 'Conference & Committee Certificate 08' }, category: { id: 'Konferensi & Organisasi', en: 'Conference & Org' }, image: '/images/certs/cert_8_440x310.webp' },
  { id: 'c9', title: { id: 'Sertifikat Kegiatan Mahasiswa 09', en: 'Student Leadership Certificate 09' }, category: { id: 'Konferensi & Organisasi', en: 'Conference & Org' }, image: '/images/certs/cert_9_470x332.webp' },
  { id: 'c10', title: { id: 'Sertifikat Kegiatan Mahasiswa 10', en: 'Student Leadership Certificate 10' }, category: { id: 'Konferensi & Organisasi', en: 'Conference & Org' }, image: '/images/certs/cert_10_469x332.webp' },
  { id: 'c11', title: { id: 'Sertifikat Pengabdian & Riset 11', en: 'Outreach & Research Certificate 11' }, category: { id: 'Riset & Pengabdian', en: 'Research & Outreach' }, image: '/images/certs/cert_11_467x331.webp' },
  { id: 'c12', title: { id: 'Sertifikat Pengabdian & Riset 12', en: 'Outreach & Research Certificate 12' }, category: { id: 'Riset & Pengabdian', en: 'Research & Outreach' }, image: '/images/certs/cert_12_441x311.webp' },
];

export const FAQS: FaqItem[] = [
  {
    code: '01//',
    question: {
      id: 'Teknik laboratorium dan molekuler apa saja yang dikuasai secara mandiri?',
      en: 'Which laboratory and molecular workflows can you execute independently?',
    },
    answer: {
      id: 'Ekstraksi DNA tanaman dan bakteri rizosfer, PCR, persiapan analisis komunitas mikroba 16S rRNA amplicon sequencing (NGS), isolasi serta peremajaan kultur bakteri, formulasi biofertilizer PGPR, kultur jaringan tanaman in vitro (pembuatan media hingga sortasi kontaminasi), pembuatan preparat histologi, dan uji kualitas air WTP.',
      en: 'Plant and rhizosphere DNA extraction, PCR, 16S rRNA amplicon sequencing (NGS) preparation, bacterial isolation and rejuvenation, PGPR biofertilizer formulation, in-vitro plant tissue culture (media prep to contamination sorting), histology slides, and WTP water quality analysis.',
    },
  },
  {
    code: '02//',
    question: {
      id: 'Apakah bersedia untuk peran kerja lapangan (AMDAL) maupun laboratorium industri QA/QC?',
      en: 'Are you available for both field ecology (AMDAL) and industrial QA/QC lab roles?',
    },
    answer: {
      id: 'Ya. Saya berpengalaman langsung di lingkungan industri (uji kualitas air PT. Intiland Development Tbk. dan kultur jaringan PT. BISI International Tbk.) serta survei lapangan intensif (Avifauna Surveyor PLTA Grindulu di PT. Kwarsa Hexagon dan TN Alas Purwo).',
      en: 'Yes. I have direct experience in industrial QA/QC environments (WTP water quality at PT. Intiland Development Tbk. and tissue culture at PT. BISI International Tbk.) as well as intensive field deployments (Avifauna Surveyor at PLTA Grindulu and Alas Purwo National Park).',
    },
  },
  {
    code: '03//',
    question: {
      id: 'Perangkat lunak analisis data, bioinformatika, dan dokumentasi apa yang biasa dipakai?',
      en: 'What bioinformatics, statistical analysis, and documentation software do you use?',
    },
    answer: {
      id: 'Untuk visualisasi protein dan docking saya menggunakan PyMOL dan PyRx. Untuk olah data statistik saya memakai SPSS, GraphPad Prism, Microsoft Excel, dan Google Sheets. Untuk dokumentasi dan media ilmiah saya terbiasa dengan Canva, CapCut, VN, Adobe Lightroom, dan Notion.',
      en: 'For protein visualization and docking I use PyMOL and PyRx. For statistical and experimental data analysis I work with SPSS, GraphPad Prism, Microsoft Excel, and Google Sheets. For scientific media and reporting I use Canva, CapCut, VN, Adobe Lightroom, and Notion.',
    },
  },
  {
    code: '04//',
    question: {
      id: 'Bagaimana cara mengunduh CV lengkap dan menghubungi untuk peluang kerja atau kolaborasi?',
      en: 'How can I download your full CV and get in touch for roles or collaborations?',
    },
    answer: {
      id: 'Anda dapat mengunduh CV resmi langsung melalui tombol Download CV di bagian Hero atau Footer, atau menghubungi saya via email afin12blitar@gmail.com, WhatsApp +62 878-6449-6190, maupun LinkedIn.',
      en: 'You can download my official CV PDF directly from the Hero or Footer buttons, or reach out via email at afin12blitar@gmail.com, WhatsApp +62 878-6449-6190, or LinkedIn.',
    },
  },
];
