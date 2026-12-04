import type {
  AdvantageItem,
  BuildingSpec,
  CostBreakdownItem,
  FaqItem,
  FloorplanHotspot,
  KprDocumentItem,
  KprTenorOption,
  LocationLandmark,
  ProfessionTabConfig,
  TourCheckpoint,
} from "../types/property";

export const SITE_CONFIG = {
  brandName: "Barokah Regency Jatinangor",
  shortName: "Barokah Regency",
  unitTypeLabel: "TIPE 30/60",
  developerName: "PT.\u00A0Barokah Abadi Mulialand (PT.\u00A0BAM)",
  developerShort: "PT.\u00A0BAM",
  whatsappDisplay: "0811 2049 804",
  whatsappE164: "628112049804",
  instagramHandle: "@barokahregency",
  instagramUrl: "https://instagram.com/barokahregency",
  address: "Desa Cinanjung, Kec. Tanjungsari, Kab. Sumedang, Jawa Barat",
  galleryHours: "setiap hari, 08.00 – 17.00 WIB",
  googleMapsUrl: "https://maps.app.goo.gl/znZTaessdDSZR5L49",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s7388807926911646522!3m1!1sid!5m1!1sid",
  // shortcut: immutable Cache-Control in vercel.json means any updated image must use a new filename
  assets: {
    logoBarokah: "/images/logo-barokah-regency.webp",
    logoDeveloper: "/images/logo-pt-bam-transparan.webp",
    logoBtn: "/images/logo-btn.webp",
    logoBtnSyariah: "/images/logo-btn-syariah.webp",
    logoTapera: "/images/logo-tapera.webp",
    hero: "/images/fasad-rumah.webp",
    facade: "/images/fasad-rumah.webp",
    promoTv: "/images/smart-tv.webp",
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
    observedSectionIds: ["simulasi", "syarat-kpr", "faq"],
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
      "Dekat kawasan kampus Jatinangor (UNPAD, ITB, IPDN) dan pusat perdagangan harian.",
    iconName: "MapPin",
  },
  {
    id: "akses-mudah",
    title: "Akses Tol & Transportasi",
    description:
      "Akses cepat ke gerbang Tol Cisumdawu / Pamulihan serta jalur angkutan utama.",
    iconName: "Route",
  },
  {
    id: "lingkungan-asri",
    title: "Sejuk & 100% Bebas Banjir",
    description:
      "Udara lereng bukit Cinanjung yang sejuk dengan kontur kawasan tertata.",
    iconName: "Trees",
  },
  {
    id: "fasilitas-lengkap",
    title: "Masjid & One Gate System",
    description:
      "Masjid kawasan, keamanan 24 jam, jalan paving, drainase tertutup, dan taman.",
    iconName: "Building2",
  },
  {
    id: "desain-investasi",
    title: "Desain Scandinavian 30/60",
    description:
      "Fasad modern minimalis dengan prospek nilai sewa dan investasi di koridor Jatinangor.",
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
    label: "Koridor Industri / PT.\u00A0WIN Distribusi Nusantara",
    category: "Kawasan Kerja",
  },
];

// shortcut: room dimensions and rects calibrated to the 600x1000 cm lot in the developer CAD (KT 2,28x3,00; KM 1,30x2,00; Dapur 2,18x2,00; R. Keluarga 2,9x3,0); update if as-built layout changes
export const FLOORPLAN_HOTSPOTS: FloorplanHotspot[] = [
  {
    id: "ruang-tamu",
    name: "Ruang Keluarga",
    shortLabel: "Ruang Keluarga",
    dimensions: "2,9 × 3,0 m",
    functionSummary:
      "Ruang keluarga sekaligus ruang tamu utama dengan akses langsung dari teras depan tanpa sekat kaku.",
    materials: [
      "Lantai keramik 30×30 putih / 40×40",
      "Dinding hebel plester aci finish cat",
      "Plafon gypsum tinggi & jendela kayu mahoni",
    ],
    images: [
      {
        src: "/images/inspirasi-ruang-keluarga.webp",
        alt: "Inspirasi desain ruang keluarga Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    rect: { x: 210, y: 440, w: 390, h: 220 },
  },
  {
    id: "kamar-tidur-1",
    name: "Kamar Tidur 1 (Utama)",
    shortLabel: "Kamar Utama",
    dimensions: "2,3 × 3,0 m",
    functionSummary:
      "Kamar tidur utama yang proporsional untuk ranjang double/queen dan lemari pakaian.",
    materials: [
      "Lantai keramik 30×30 putih / 40×40",
      "Kusen & daun jendela kayu mahoni",
      "Daun pintu kayu & plafon gypsum",
    ],
    images: [
      {
        src: "/images/inspirasi-kamar-utama.webp",
        alt: "Inspirasi desain kamar tidur utama Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    rect: { x: 0, y: 160, w: 230, h: 280 },
  },
  {
    id: "kamar-tidur-2",
    name: "Kamar Tidur 2 (Anak)",
    shortLabel: "Kamar Anak",
    dimensions: "2,3 × 3,0 m",
    functionSummary:
      "Kamar tidur kedua untuk anak atau ruang kerja dengan pencahayaan alami.",
    materials: [
      "Lantai keramik 30×30 putih / 40×40",
      "Dinding hebel plester aci finish cat",
      "Plafon gypsum & pintu kayu standar SNI",
    ],
    images: [
      {
        src: "/images/inspirasi-kamar-anak.webp",
        alt: "Inspirasi desain kamar tidur anak Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    rect: { x: 370, y: 160, w: 230, h: 280 },
  },
  {
    id: "kamar-mandi",
    name: "Kamar Mandi",
    shortLabel: "Kamar Mandi",
    dimensions: "1,3 × 2,0 m",
    functionSummary:
      "Kamar mandi di area tengah yang praktis diakses dari kedua kamar tidur maupun ruang keluarga.",
    materials: [
      "Sanitair kloset jongkok",
      "Lantai & dinding keramik anti-slip",
      "Sumber air artesis / submersible bersih",
    ],
    images: [
      {
        src: "/images/inspirasi-kamar-mandi.webp",
        alt: "Inspirasi desain kamar mandi Rumah Tipe 30/60 Barokah Regency",
        objectPosition: "50% 62%",
      },
    ],
    rect: { x: 230, y: 160, w: 140, h: 210 },
  },
  {
    id: "dapur",
    name: "Dapur & Area Belakang",
    shortLabel: "Dapur",
    dimensions: "2,2 × 2,0 m + Area Terbuka",
    functionSummary:
      "Zona dapur dengan akses pintu ke area terbuka belakang/samping untuk sirkulasi udara, cuci jemur, dan pengembangan ruang.",
    materials: [
      "Titik instalasi air bersih & pembuangan",
      "Akses langsung ke area terbuka belakang/samping",
      "Fleksibel untuk meja dapur & ruang cuci",
    ],
    images: [
      {
        src: "/images/inspirasi-dapur.webp",
        alt: "Inspirasi desain dapur Rumah Tipe 30/60 Barokah Regency",
      },
    ],
    // Rear yard + kitchen service band along the top/rear edge so Pin 5 sits in the rear zone with zero pin overlap
    rect: { x: 0, y: 0, w: 600, h: 160 },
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
  { label: "Kusen & Jendela", value: "Kayu mahoni" },
  { label: "Daun Pintu", value: "Kayu" },
  { label: "Sanitair", value: "Kloset jongkok" },
  { label: "Sumber Air", value: "Artesis / Submersible" },
  { label: "Daya Listrik", value: "2200 VA", highlight: true },
];

export const KPR_SUMMARY = {
  sellingPrice: 166_000_000,
  downPayment: 1_620_000,
  interestRatePercent: 5,
  interestRateLabel: "Bunga flat 5% tetap hingga lunas",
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

// shortcut: residual Rp 3.380.000 bundles remaining akad/BPHTB/insurance/escrow costs to reconcile Rp 10.000.000 total; split into exact developer line items once pricelist sheet is confirmed
export const COST_BREAKDOWN: CostBreakdownItem[] = [
  {
    label: "Uang Muka (DP Subsidi FLPP)",
    amount: KPR_SUMMARY.downPayment,
    note: "Sesuai simulasi KPR FLPP di atas",
  },
  {
    label: "Booking Fee & Administrasi Developer",
    amount: 2_000_000,
  },
  {
    label: "Biaya Proses Bank & Notaris",
    amount: 3_000_000,
  },
  {
    label: "Estimasi BPHTB, Asuransi, AJB & Saldo Mengendap",
    amount: 3_380_000,
    note: "Menyesuaikan hasil verifikasi bank saat akad",
  },
];

export const HOOK_LAND_PRICE_PER_SQM = 1_500_000;

export const GENERAL_TERMS: string[] = [
  "Pelunasan uang muka maksimal 2 hari sebelum Akad Kredit.",
  "Penyerahan kelengkapan persyaratan maksimal 7 hari setelah masuk uang muka.",
  "Pembatalan jual beli dikenakan biaya administrasi Rp\u00A01.000.000 dari uang muka.",
];

export const OFFICIAL_BANK_ACCOUNT = {
  bankName: "Bank BTN Bandung",
  accountHolder: "PT.\u00A0BAROKAH ABADI MULIALAND",
  accountNumber: "00455.01.30.000059.1",
  receiptEntity: "Barokah Regency Jatinangor",
  securityNote:
    "Bukti pembayaran sah hanya melalui kwitansi resmi Barokah Regency Jatinangor (PT.\u00A0Barokah Abadi Mulialand). Manajemen tidak bertanggung jawab atas transfer ke rekening pribadi.",
} as const;

export const FLPP_FAQ: FaqItem[] = [
  {
    id: "syarat-flpp",
    question: "Siapa saja yang memenuhi syarat KPR Subsidi FLPP?",
    answer:
      "WNI berusia minimal 21 tahun (atau sudah menikah), belum pernah memiliki rumah maupun menerima subsidi perumahan pemerintah, memiliki penghasilan tetap/usaha sesuai batas penghasilan FLPP yang berlaku, serta lolos pengecekan SLIK OJK. Tim marketing membantu cek kelayakan gratis via WhatsApp.",
  },
  {
    id: "total-biaya-akad",
    question: "Berapa total estimasi biaya awal hingga akad kredit?",
    answer:
      "Total estimasi biaya hingga akad adalah Rp\u00A010.000.000 yang mencakup Uang Muka FLPP (Rp\u00A01.620.000), Booking Fee & Administrasi Developer (Rp\u00A02.000.000), Biaya Proses Bank & Notaris (Rp\u00A03.000.000), serta estimasi BPHTB, asuransi, AJB, dan saldo mengendap (Rp\u00A03.380.000). Kelebihan tanah sudut/hook bersifat opsional.",
  },
  {
    id: "bunga-flat",
    question: "Apakah angsuran KPR FLPP benar-benar tetap sampai lunas?",
    answer:
      "Ya. Program KPR FLPP subsidi pemerintah menggunakan suku bunga flat/tetap 5% per tahun hingga masa tenor berakhir (10, 15, atau 20 tahun), sehingga nominal cicilan bulanan tidak naik mengikuti fluktuasi bunga pasar.",
  },
  {
    id: "proses-serah-terima",
    question: "Bagaimana alur dari survei lokasi hingga serah terima kunci?",
    answer:
      "Dimulai dari survei unit contoh di Cinanjung dan pemilihan kavling, dilanjutkan pengumpulan berkas maksimal 7 hari setelah uang muka, verifikasi & wawancara Bank BTN / BTN Syariah, Akad Kredit, hingga serah terima kunci sesuai jadwal kesiapan blok unit.",
  },
];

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
