import type {
  AdvantageItem,
  BuildingSpec,
  CostBreakdownItem,
  FloorplanHotspot,
  KprDocumentItem,
  KprTenorOption,
  LocationLandmark,
  ProfessionTabConfig,
  TourCheckpoint,
} from "../types/property";

export const SITE_CONFIG = {
  projectName: "Barokah Regency — Jatinangor, Sumedang",
  shortName: "Barokah Regency",
  unitTypeLabel: "TIPE 30/60",
  developerName: "PT. Barokah Abadi Mulialand (PT. BAM)",
  developerShort: "PT. BAM",
  whatsappDisplay: "0811 2049 804",
  whatsappE164: "628112049804",
  instagramHandle: "@barokahregency",
  instagramUrl: "https://instagram.com/barokahregency",
  address:
    "Desa Cinanjung, Kec. Tanjungsari, Kab. Sumedang, Jawa Barat",
  galleryHours: "Setiap Hari, 08.00 – 17.00 WIB",
  googleMapsUrl: "https://maps.app.goo.gl/Kxtxmj7ZseKdZGjr9",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=-6.916487,107.7993405&z=17&output=embed",
  // shortcut: calibrated to actual files in public/images/ (uses logo-pt-bam-transparan.png)
  assets: {
    logoBarokah: "/images/logo-barokah-regency.png",
    logoDeveloper: "/images/logo-pt-bam-transparan.png",
    logoBtn: "/images/logo-btn.png",
    logoBtnSyariah: "/images/logo-btn-syariah.png",
    logoTapera: "/images/logo-tapera.png",
    hero: "/images/fasad-rumah.webp",
    facade: "/images/fasad-rumah.webp",
    floorplan: "/images/denah-30-60.webp",
  },
} as const;

export const TOUR_CHECKPOINTS: TourCheckpoint[] = [
  {
    id: "kawasan",
    stepNumber: 1,
    label: "Kawasan",
    href: "#beranda",
    observedSectionIds: ["beranda", "keunggulan"],
  },
  {
    id: "lokasi",
    stepNumber: 2,
    label: "Lokasi",
    href: "#lokasi",
    observedSectionIds: ["lokasi"],
  },
  {
    id: "unit",
    stepNumber: 3,
    label: "Cek Unit",
    href: "#tipe-unit",
    observedSectionIds: ["tipe-unit"],
  },
  {
    id: "kpr",
    stepNumber: 4,
    label: "Simulasi KPR",
    href: "#simulasi",
    observedSectionIds: ["simulasi", "syarat-kpr"],
  },
  {
    id: "survei",
    stepNumber: 5,
    label: "Survei",
    href: "#survei",
    observedSectionIds: ["survei"],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "lokasi-strategis",
    title: "Lokasi Strategis",
    description:
      "Dekat kawasan pendidikan Jatinangor (UNPAD, ITB, IPDN) serta pusat aktivitas dan perdagangan harian.",
    iconName: "MapPin",
  },
  {
    id: "akses-mudah",
    title: "Akses Mudah",
    description:
      "Akses cepat menuju gerbang Tol Cisumdawu / Cileunyi serta dilalui jalur transportasi yang praktis.",
    iconName: "Route",
  },
  {
    id: "lingkungan-asri",
    title: "Lingkungan Nyaman & Asri",
    description:
      "Udara sejuk alami khas lereng bukit Cinanjung dengan kawasan tertata dan 100% bebas banjir.",
    iconName: "Trees",
  },
  {
    id: "fasilitas-lengkap",
    title: "Fasilitas Tempat Ibadah & Sarana Umum",
    description:
      "Dilengkapi Masjid, One Gate System, keamanan 24 jam, jalan paving, drainase tertutup, dan taman kawasan.",
    iconName: "Building2",
  },
  {
    id: "desain-investasi",
    title: "Desain Rumah Minimalis & Investasi Menarik",
    description:
      "Fasad modern Tipe 30/60 yang fungsional sekaligus bernilai investasi tinggi di koridor berkembang Jatinangor.",
    iconName: "Home",
  },
];

export const LOCATION_LANDMARKS: LocationLandmark[] = [
  {
    id: "pasar-tanjungsari",
    minutes: 10,
    label: "Pasar Tradisional Tanjungsari",
    category: "Belanja Harian",
  },
  {
    id: "rs-amc",
    minutes: 12,
    label: "RS AMC & Fasilitas Medis",
    category: "Kesehatan",
  },
  {
    id: "tol-pamulihan",
    minutes: 15,
    label: "Tol Pamulihan / Cisumdawu",
    category: "Akses Tol",
  },
  {
    id: "kampus-jatinangor",
    minutes: 18,
    label: "Kampus UNPAD, ITB & IPDN Jatinangor",
    category: "Pendidikan",
  },
  {
    id: "koridor-industri",
    minutes: 32,
    label: "Koridor Industri / PT. WIN Distribusi Nusantara",
    category: "Kawasan Kerja",
  },
];

// Coordinates calibrated directly to the layout of public/images/denah-30-60.webp (917x663)
export const FLOORPLAN_HOTSPOTS: FloorplanHotspot[] = [
  {
    id: "ruang-tamu",
    name: "Ruang Keluarga",
    shortLabel: "R. Keluarga",
    dimensions: "3.0 × 3.2 m",
    functionSummary:
      "Ruang keluarga sekaligus ruang tamu utama dengan tata letak lega tanpa sekat kaku.",
    materials: [
      "Lantai keramik 30×30 putih / 40×40",
      "Dinding hebel plester aci finish cat",
      "Plafon gypsum tinggi & jendela kayu mahoni",
    ],
    images: [
      {
        src: "/images/inspirasi-ruang-keluarga.jpg",
        alt: "Inspirasi desain ruang keluarga Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    xPercent: 49,
    yPercent: 45,
  },
  {
    id: "kamar-tidur-1",
    name: "Kamar Tidur 1 (Utama)",
    shortLabel: "KT Utama",
    dimensions: "3.0 × 2.8 m",
    functionSummary:
      "Kamar tidur utama yang nyaman untuk ranjang ukuran queen dan lemari pakaian.",
    materials: [
      "Lantai keramik 30×30 putih / 40×40",
      "Kusen & daun jendela kayu mahoni",
      "Daun pintu kayu & plafon gypsum",
    ],
    images: [
      {
        src: "/images/inspirasi-kamar-utama.jpg",
        alt: "Inspirasi desain kamar tidur utama Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    xPercent: 35,
    yPercent: 25,
  },
  {
    id: "kamar-tidur-2",
    name: "Kamar Tidur 2 (Anak)",
    shortLabel: "KT Anak",
    dimensions: "2.7 × 2.5 m",
    functionSummary:
      "Kamar tidur kedua untuk anak atau ruang kerja yang mendapat pencahayaan alami.",
    materials: [
      "Lantai keramik 30×30 putih / 40×40",
      "Dinding hebel plester aci finish cat",
      "Plafon gypsum & pintu kayu standar SNI",
    ],
    images: [
      {
        src: "/images/inspirasi-kamar-anak.jpg",
        alt: "Inspirasi desain kamar tidur anak Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    xPercent: 53,
    yPercent: 25,
  },
  {
    id: "kamar-mandi",
    name: "Kamar Mandi",
    shortLabel: "KM",
    dimensions: "1.5 × 1.5 m",
    functionSummary:
      "Kamar mandi kompak di area tengah yang mudah diakses dari kedua kamar tidur maupun ruang tengah.",
    materials: [
      "Sanitair kloset jongkok",
      "Lantai & dinding keramik anti-slip",
      "Sumber air artesis / sible bersih",
    ],
    images: [
      {
        src: "/images/inspirasi-kamar-mandi.jpg",
        alt: "Inspirasi desain kamar mandi Rumah Tipe 30/60 Barokah Regency",
        objectPosition: "50% 62%",
      },
    ],
    xPercent: 44,
    yPercent: 21,
  },
  {
    id: "dapur",
    name: "Dapur & Sisa Tanah Belakang",
    shortLabel: "Dapur",
    dimensions: "Area Dapur & Pengembangan",
    functionSummary:
      "Zona dapur fungsional dengan akses pintu ke area terbuka untuk sirkulasi udara dan pengembangan ruang.",
    materials: [
      "Titik instalasi air bersih & pembuangan",
      "Akses langsung ke area terbuka/belakang",
      "Fleksibel untuk meja dapur & ruang cuci",
    ],
    images: [
      {
        src: "/images/inspirasi-dapur.jpg",
        alt: "Inspirasi desain dapur Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    xPercent: 38,
    yPercent: 42,
  },
];

export const BUILDING_SPECS: BuildingSpec[] = [
  { label: "Pondasi", value: "Batu belah" },
  { label: "Struktur", value: "Beton bertulang" },
  { label: "Dinding", value: "Hebel, plester aci, finish cat" },
  { label: "Lantai", value: "Keramik 30×30 putih / 40×40" },
  { label: "Plafon", value: "Gypsum" },
  { label: "Rangka Atap", value: "Baja ringan" },
  { label: "Penutup Atap", value: "Metal roof" },
  { label: "Kusen & Daun Jendela", value: "Kayu mahoni" },
  { label: "Daun Pintu", value: "Kayu" },
  { label: "Sanitair", value: "Kloset jongkok" },
  { label: "Sumber Air", value: "Artesis / Sible" },
  { label: "Daya Listrik", value: "2200 VA" },
];

export const KPR_SUMMARY = {
  sellingPrice: 166_000_000,
  downPayment: 1_620_000,
  interestRatePercent: 5,
  interestRateLabel: "Bunga flat/tetap hingga lunas",
} as const;

export const KPR_TENORS: KprTenorOption[] = [
  {
    years: 10,
    months: 120,
    monthlyInstallment: 1_683_600,
  },
  {
    years: 15,
    months: 180,
    monthlyInstallment: 1_255_600,
  },
  {
    years: 20,
    months: 240,
    monthlyInstallment: 1_045_700,
    isFavorite: true,
    badgeText: "PALING FAVORIT",
  },
];

export const COST_BREAKDOWN: CostBreakdownItem[] = [
  { label: "DP Developer", value: "Rp 2.000.000" },
  { label: "Biaya Proses Bank & Notaris", value: "Rp 3.000.000" },
  {
    label: "Total Estimasi Biaya s/d Akad",
    value: "Rp 10.000.000",
    highlight: true,
  },
  { label: "Kelebihan Tanah Sudut / Hook", value: "Rp 1.500.000 / m²" },
];

export const GENERAL_TERMS: string[] = [
  "Pelunasan uang muka maksimal 2 hari sebelum Akad Kredit.",
  "Penyerahan kelengkapan persyaratan maksimal 7 hari setelah masuk uang muka.",
  "Pembatalan jual beli dikenakan biaya administrasi Rp 1.000.000 dari uang muka.",
];

export const OFFICIAL_BANK_ACCOUNT = {
  bankName: "Bank BTN Bandung",
  accountHolder: "PT. BAROKAH ABADI MULIALAND",
  accountNumber: "00455.01.30.000059.1",
  receiptEntity: "JATINANGOR BAROKAH REGENCY (JBR)",
  securityNote:
    "Bukti pembayaran sah hanya melalui kwitansi resmi JATINANGOR BAROKAH REGENCY (JBR). Manajemen tidak bertanggung jawab atas transfer ke rekening pribadi.",
} as const;

export const KPR_DOCUMENTS_MAP: Record<string, KprDocumentItem> = {
  "ktp-kk": {
    id: "ktp-kk",
    label: "Copy KTP & KK Suami Istri",
    note: "Wajib jelas dan masih berlaku",
  },
  "buku-nikah": {
    id: "buku-nikah",
    label: "Copy Buku Nikah / Akta Nikah / Cerai",
    note: "Sesuai status perkawinan pemohon",
  },
  "pas-foto": {
    id: "pas-foto",
    label: "Pas Foto Suami Istri 3×4 (4 Lembar)",
    note: "Latar polos terbaru",
  },
  npwp: {
    id: "npwp",
    label: "Copy NPWP Pemohon",
    note: "Terdaftar aktif",
  },
  "ktp-kerabat": {
    id: "ktp-kerabat",
    label: "Copy KTP & No. Telp Kerabat Terdekat",
    note: "Keluarga tidak serumah untuk kontak darurat",
  },
  "rekening-koran": {
    id: "rekening-koran",
    label: "Copy Rekening Koran Tabungan 3 Bulan Terakhir",
    note: "Mutasi rekening aktif",
  },
  "sk-kerja": {
    id: "sk-kerja",
    label: "Surat Keterangan Kerja Suami/Istri",
    note: "Diterbitkan resmi oleh instansi/perusahaan",
  },
  "slip-gaji": {
    id: "slip-gaji",
    label: "Slip Gaji 3 Bulan Terakhir Suami/Istri",
    note: "Ditandatangani & stempel HRD/bendahara",
  },
  "sk-pengangkatan": {
    id: "sk-pengangkatan",
    label: "Copy SK Awal & Akhir Pengangkatan Kerja",
    note: "Khusus pemohon PNS / ASN",
  },
  "izin-usaha": {
    id: "izin-usaha",
    label: "Copy Perizinan Usaha / SKU",
    note: "Surat Keterangan Usaha atau NIB aktif",
  },
  "denah-usaha": {
    id: "denah-usaha",
    label: "Denah Lokasi Usaha",
    note: "Memuat patokan jalan menuju tempat usaha",
  },
  "foto-usaha": {
    id: "foto-usaha",
    label: "Foto Tampak Muka Usaha (4 Gambar)",
    note: "Menunjukkan aktivitas & papan nama usaha",
  },
  "transaksi-usaha": {
    id: "transaksi-usaha",
    label: "Transaksi Jual Beli 6 Bulan Terakhir (Neraca / Nota)",
    note: "Rekap omzet & bukti catatan usaha",
  },
};

const BASE_DOCUMENT_IDS = [
  "ktp-kk",
  "buku-nikah",
  "pas-foto",
  "npwp",
  "ktp-kerabat",
  "rekening-koran",
] as const;

export const PROFESSION_TABS: ProfessionTabConfig[] = [
  {
    key: "pns",
    label: "PNS / ASN",
    shortLabel: "PNS / ASN",
    documentIds: [
      ...BASE_DOCUMENT_IDS,
      "sk-kerja",
      "slip-gaji",
      "sk-pengangkatan",
    ],
  },
  {
    key: "swasta",
    label: "Karyawan Swasta",
    shortLabel: "Swasta",
    documentIds: [...BASE_DOCUMENT_IDS, "sk-kerja", "slip-gaji"],
  },
  {
    key: "wiraswasta",
    label: "Wiraswasta",
    shortLabel: "Wiraswasta",
    documentIds: [
      ...BASE_DOCUMENT_IDS,
      "izin-usaha",
      "denah-usaha",
      "foto-usaha",
      "transaksi-usaha",
    ],
  },
];
