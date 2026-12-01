/**
 * Data Portofolio & Konfigurasi Mudah Diedit
 * Ubah isi objek di bawah ini untuk menyesuaikan data proyek dan email kontak.
 */

window.PORTFOLIO_CONFIG = {
  email: "faizfairuz2005@gmail.com",
  phone: "081319488895"
};

window.PORTFOLIO_PROJECTS = [
  {
    id: "multistock-pos",
    title: "MultiStock — Multi-store Inventory & POS System",
    category: "fullstack",
    categoryLabel: "Full-Stack · Prototipe Hybrid",
    shortDesc:
      "Aplikasi web full-stack untuk ritel kecil mengelola stok multi-toko, kasir POS (cetak struk thermal ESC/POS), keuangan laba-rugi, dan RBAC dalam satu platform PWA.",
    summary:
      "MultiStock adalah sistem inventaris dan Point of Sale (POS) multi-toko yang dibangun selama magang di PT Baraka Media Solusi menggunakan Next.js 15 (App Router), TypeScript, Tailwind CSS 4, dan Supabase. Dirancang sebagai prototipe tahap awal untuk validasi alur bisnis ritel secara menyeluruh, dengan jalur migrasi penuh ke PostgreSQL/Supabase untuk seluruh tabel operasional.",
    metric: "Next.js 15 · RBAC 5 Role · PWA",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS 4",
      "Supabase (Auth, Postgres, RLS)",
      "ESC/POS",
      "PWA"
    ],
    challenge:
      "Menyatukan alur kasir cepat, pelacakan mutasi stok multi-toko, manajemen pelanggan/supplier, laporan laba-rugi, serta pembatasan akses 5 role dalam satu aplikasi yang cepat divalidasi pada tahap awal.",
    solution:
      "Menerapkan arsitektur prototipe hybrid: autentikasi, data pelanggan, dan audit log terintegrasi ke Supabase (Auth, Postgres, RLS), sedangkan data operasional utama (produk, order, pengeluaran) disimpan di JSON lokal sebagai tahap validasi alur bisnis dengan jalur migrasi ke Postgres/Supabase untuk seluruh tabel.",
    highlights: [
      "Pelacakan inventaris dan mutasi stok multi-toko beserta manajemen pelanggan & supplier",
      "Kasir POS cepat dengan pencetakan struk thermal langsung melalui protokol ESC/POS",
      "Laporan laba-rugi (profit-and-loss) dilengkapi fitur ekspor ke format Excel",
      "Keamanan akses 5-role RBAC dengan permission granular dan audit logging di Supabase",
      "Installable PWA (Progressive Web App) agar nyaman digunakan langsung di perangkat kasir"
    ],
    demoUrl: "",
    repoUrl: "https://github.com/faizfairuz2005-source/shopee-stock-app",
    previewImage: "assets/images/multistock-dashboard.jpg",
    previewSvg: `
      <svg viewBox="0 0 480 300" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi antarmuka MultiStock Inventory dan POS">
        <rect width="480" height="300" fill="#EFF6FF"/>
        <rect x="24" y="24" width="432" height="252" rx="14" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.5"/>
        <!-- Sidebar Multi-store -->
        <rect x="24" y="24" width="92" height="252" rx="14" fill="#F8FAFC"/>
        <rect x="38" y="42" width="64" height="14" rx="5" fill="#1D4ED8"/>
        <rect x="38" y="72" width="56" height="8" rx="4" fill="#DBEAFE"/>
        <rect x="38" y="90" width="62" height="8" rx="4" fill="#CBD5E1"/>
        <rect x="38" y="108" width="50" height="8" rx="4" fill="#CBD5E1"/>
        <rect x="38" y="126" width="58" height="8" rx="4" fill="#CBD5E1"/>
        <rect x="38" y="232" width="64" height="24" rx="6" fill="#EFF6FF" stroke="#BFDBFE"/>
        <!-- Katalog Produk POS -->
        <rect x="132" y="42" width="192" height="28" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="144" y="53" width="84" height="6" rx="3" fill="#94A3B8"/>
        <rect x="132" y="84" width="90" height="68" rx="10" fill="#EFF6FF" stroke="#BFDBFE"/>
        <rect x="144" y="98" width="44" height="8" rx="4" fill="#1D4ED8"/>
        <rect x="144" y="114" width="64" height="7" rx="3.5" fill="#64748B"/>
        <rect x="144" y="130" width="42" height="10" rx="5" fill="#DBEAFE"/>
        <rect x="234" y="84" width="90" height="68" rx="10" fill="#EFF6FF" stroke="#BFDBFE"/>
        <rect x="246" y="98" width="52" height="8" rx="4" fill="#2563EB"/>
        <rect x="246" y="114" width="60" height="7" rx="3.5" fill="#64748B"/>
        <rect x="246" y="130" width="42" height="10" rx="5" fill="#DBEAFE"/>
        <!-- Grafik Stok & Laba-Rugi -->
        <rect x="132" y="166" width="192" height="90" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
        <path d="M148 234L178 212L210 218L244 192L276 200L308 180" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="244" cy="192" r="4" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2"/>
        <circle cx="308" cy="180" r="4" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2"/>
        <!-- Panel Struk Kasir ESC/POS -->
        <rect x="338" y="42" width="102" height="214" rx="10" fill="#F8FAFC" stroke="#BFDBFE"/>
        <rect x="352" y="58" width="74" height="10" rx="5" fill="#0F172A"/>
        <rect x="352" y="82" width="54" height="7" rx="3.5" fill="#CBD5E1"/>
        <rect x="352" y="98" width="68" height="7" rx="3.5" fill="#CBD5E1"/>
        <rect x="352" y="114" width="48" height="7" rx="3.5" fill="#CBD5E1"/>
        <line x1="352" y1="138" x2="426" y2="138" stroke="#CBD5E1" stroke-dasharray="3 3"/>
        <rect x="352" y="152" width="74" height="12" rx="4" fill="#DBEAFE"/>
        <rect x="352" y="210" width="74" height="30" rx="8" fill="#1D4ED8"/>
        <rect x="368" y="222" width="42" height="6" rx="3" fill="#FFFFFF"/>
      </svg>
    `
  }
];
