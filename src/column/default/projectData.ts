import { mlProjects } from "./mlProjectData";

/**
 * Data proyek portfolio.
 *
 * Aturan pengisian:
 * - Isi hanya informasi yang benar-benar diketahui/dapat diverifikasi.
 * - Gunakan array kosong ("[]") atau string kosong ("") untuk data yang belum tersedia.
 * - Jangan mengisi kontribusi pribadi dengan asumsi; isi bagian `role` dan
 *   `contributions` hanya sesuai kontribusi nyata.
 * - Screenshot disimpan di public/projects/ lalu tulis path-nya ("/projects/...").
 * - Tombol Live Demo muncul jika `demoUrl` diisi.
 * - Tombol GitHub muncul jika `githubUrl` diisi. Daftar repositori tambahan
 *   dapat diisi di `repositories`.
 * - Presentasi proyek dapat ditautkan lewat `presentationUrl` jika tersedia.
 */

export const PROJECT_CATEGORIES = [
  "Deep Learning",
  "Machine Learning",
  "Data Science",
  "Frontend",
  "Backend",
  "Full Stack",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const ALL_PROJECTS_FILTER = "All Projects" as const;

export type ProjectFilter = typeof ALL_PROJECTS_FILTER | ProjectCategory;

/**
 * status:
 * - "verified"   : kode/demo publik dapat diverifikasi dan sesuai deskripsi.
 * - "partial"    : sebagian terverifikasi, sebagian bergantung pada komponen
 *                  yang tidak publik/belum dapat diverifikasi.
 * - "unverified" : belum ada artefak publik; bersumber dari dokumentasi proyek.
 */
export type ProjectStatus = "verified" | "partial" | "unverified";

export interface ProjectTechnology {
  name: string;
  /** Fungsi teknologi dalam proyek ini */
  purpose: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface WorkflowStep {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
  /** Alasan teknis / konteks tambahan (opsional) */
  reason?: string;
}

export interface ProjectResult {
  label: string;
  /** Angka, metrik, atau ringkasan hasil (opsional) */
  value?: string;
  description: string;
}

export interface ProjectScreenshot {
  /** Letakkan file di public/projects/ lalu tulis "/projects/nama-file.jpg" */
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectContributions {
  /** Tanggung jawab utama. Kosongkan jika belum diisi. */
  responsibilities: string[];
  /** Fitur yang dikerjakan sendiri. */
  featuresImplemented: string[];
  /** Keputusan teknis yang diambil. */
  technicalDecisions: string[];
  /** Peran/kolaborasi dengan tim atau pihak lain. */
  teamCollaboration: string;
}

export interface ProjectRepository {
  label: string;
  url: string;
  note?: string;
}

export interface Project {
  id: number;
  title: string;
  /** Dipakai di URL: /projects/:slug */
  slug: string;
  /** Kategori untuk filter; satu proyek dapat memiliki beberapa kategori. */
  category: ProjectCategory[];
  /** Label tambahan yang tampil di kartu & halaman detail. */
  tags: string[];
  /** Deskripsi singkat untuk kartu proyek. */
  description: string;
  /** Deskripsi proyek untuk halaman detail. */
  overview: string;
  /** Tujuan proyek. */
  objective: string;
  /** Jenis proyek (mis. "Aplikasi web full stack"). */
  projectType: string;
  /** Pengguna sasaran. */
  users: string;
  problem: string;
  solution: string;
  /** Peran pemilik proyek. Kosongkan jika belum diisi. */
  role: string;
  contributions: ProjectContributions;
  technologies: ProjectTechnology[];
  features: ProjectFeature[];
  businessWorkflow: WorkflowStep[];
  technicalWorkflow: WorkflowStep[];
  challenges: ProjectChallenge[];
  results: ProjectResult[];
  lessonsLearned: string[];
  screenshots: ProjectScreenshot[];
  /** Ilustrasi pendukung kartu, bukan screenshot aplikasi. */
  coverImage?: { src: string; alt: string };
  /** Repositori utama (tampil sebagai tombol GitHub di kartu). */
  githubUrl: string | null;
  /** Repositori tambahan yang tampil di halaman detail. */
  repositories: ProjectRepository[];
  demoUrl: string | null;
  /** Tautan presentasi khusus proyek (opsional). */
  presentationUrl: string | null;
  status: ProjectStatus;
  /** Penjelasan jujur mengenai status verifikasi. */
  statusNote: string;
  featured: boolean;
}

const noContributions = (): ProjectContributions => ({
  responsibilities: [],
  featuresImplemented: [],
  technicalDecisions: [],
  teamCollaboration: "",
});

export const projects: Project[] = [
  // ---------------------------------------------------------------------------
  // FEATURED PROJECTS
  // ---------------------------------------------------------------------------
  {
    id: 1,
    title: "WALLASIDE.Edu",
    slug: "wallaside-edu",
    coverImage: { src: "/projects/wallaside-education.svg", alt: "Ilustrasi alur program, pendaftaran, dan dashboard pendidikan" },
    category: ["Frontend"],
    tags: ["Interactive Platform", "Education"],
    description:
      "Platform pendidikan interaktif yang dimigrasikan dari prototipe ke React dan TypeScript.",
    overview:
      "WALLASIDE.Edu adalah platform pendidikan interaktif yang dimigrasikan dari prototipe ke React dan TypeScript. Aplikasi mencakup alur eksplorasi program, pendaftaran bertahap, assessment, tutor matching, pemilihan paket, hingga dashboard untuk lima peran pengguna.",
    objective:
      "Menghadirkan alur layanan pendidikan interaktif dalam satu aplikasi web yang terstruktur, dari eksplorasi program hingga dashboard pengguna.",
    projectType: "Aplikasi web pendidikan interaktif (frontend)",
    users:
      "Lima peran pengguna yang diakomodasi dashboard, dengan fitur program, tutor, pendaftaran, assessment, matching, dan checkout.",
    problem:
      "Calon peserta membutuhkan alur yang jelas untuk mengenal program, mendaftar, mengikuti assessment, menemukan tutor yang sesuai, hingga memilih paket belajar. Tanpa alur terpadu, setiap tahap terasa terpisah dan sulit diikuti.",
    solution:
      "WALLASIDE.Edu menyatukan alur tersebut dalam satu aplikasi web bertahap: eksplorasi program dan tutor, pendaftaran, assessment, tutor matching, pemilihan paket, lalu dashboard sesuai peran. Mode demo menyimpan data di localStorage sehingga alur dapat dicoba tanpa backend terpusat.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React",
        purpose: "Membangun antarmuka pengguna berbasis komponen.",
      },
      {
        name: "TypeScript",
        purpose: "Memberi tipe statis pada data dan komponen aplikasi.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "Tailwind CSS",
        purpose: "Styling antarmuka yang responsif.",
      },
      {
        name: "Three.js",
        purpose: "Menghadirkan elemen visual 3D di halaman.",
      },
      {
        name: "Leaflet",
        purpose: "Menampilkan peta interaktif.",
      },
      {
        name: "GSAP",
        purpose: "Membuat animasi antarmuka.",
      },
    ],
    features: [
      {
        title: "Dashboard lima peran",
        description: "Tampilan dan akses fitur untuk lima peran pengguna.",
      },
      {
        title: "Program dan tutor",
        description: "Eksplorasi daftar program pendidikan dan tutor.",
      },
      {
        title: "Pendaftaran bertahap",
        description: "Alur pendaftaran yang dibagi ke beberapa langkah.",
      },
      {
        title: "Assessment",
        description: "Tahap assessment sebagai bagian dari alur pengguna.",
      },
      {
        title: "Tutor matching",
        description: "Proses pencocokan pengguna dengan tutor.",
      },
      {
        title: "Checkout",
        description: "Pemilihan paket dan proses checkout.",
      },
      {
        title: "Mode demo",
        description:
          "Data demo disimpan di localStorage sesuai dokumentasi proyek sehingga alur dapat dicoba tanpa backend.",
      },
    ],
    businessWorkflow: [
      {
        title: "Eksplorasi program",
        description: "Pengguna melihat program dan tutor yang tersedia.",
      },
      {
        title: "Pendaftaran",
        description: "Pengguna mengisi pendaftaran bertahap.",
      },
      {
        title: "Assessment",
        description: "Pengguna mengikuti tahap assessment.",
      },
      {
        title: "Matching",
        description: "Alur tutor matching mencocokkan pengguna dengan tutor.",
      },
      {
        title: "Pilih paket",
        description: "Pengguna memilih paket yang ditawarkan.",
      },
      {
        title: "Dashboard",
        description:
          "Pengguna masuk ke dashboard sesuai perannya; data mode demo tersimpan di localStorage.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Antarmuka React + TypeScript",
        description:
          "Halaman dan komponen dibangun dengan React dan TypeScript, lalu di-bundle menggunakan Vite.",
      },
      {
        title: "Alur multi-tahap di sisi klien",
        description:
          "Navigasi dan state alur (program → pendaftaran → assessment → matching → paket → dashboard) dikelola di sisi klien.",
      },
      {
        title: "Visual interaktif",
        description:
          "Three.js untuk visual 3D, Leaflet untuk peta interaktif, dan GSAP untuk animasi.",
      },
      {
        title: "Mode demo",
        description:
          "Data demo disimpan di localStorage sesuai dokumentasi proyek; tidak ada klaim backend terpusat.",
      },
      {
        title: "Dashboard multi-peran",
        description:
          "Dashboard menampilkan tampilan dan akses fitur untuk lima peran pengguna.",
      },
    ],
    challenges: [
      {
        challenge:
          "Alur panjang dari eksplorasi program hingga checkout perlu dapat dicoba tanpa backend terpusat.",
        solution:
          "Mode demo menyimpan data di localStorage sesuai dokumentasi proyek sehingga alur tetap dapat dijalankan di sisi klien.",
      },
    ],
    results: [
      {
        value: "5 peran",
        label: "Dashboard multi-peran",
        description: "Dashboard disiapkan untuk lima peran pengguna.",
      },
      {
        value: "6 tahap",
        label: "Alur pengguna",
        description:
          "Eksplorasi program → pendaftaran → assessment → matching → pilih paket → dashboard.",
      },
      {
        value: "React + TypeScript",
        label: "Migrasi prototipe",
        description:
          "Prototipe dimigrasikan ke React dan TypeScript dengan build Vite.",
      },
    ],
    lessonsLearned: [],
    screenshots: [],
    githubUrl: null,
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "unverified",
    statusNote:
      "Kode dan demo belum dipublikasikan; informasi berdasarkan dokumentasi proyek. Mode demo berjalan dengan data di localStorage dan tidak mengklaim backend terpusat.",
    featured: false,
  },
  {
    id: 2,
    title: "IULIUS.STUDIO",
    slug: "iulius-studio",
    coverImage: { src: "/projects/iulius-fashion.svg", alt: "Ilustrasi katalog fashion, keranjang, dan pesanan" },
    category: ["Full Stack", "Frontend", "Backend"],
    tags: ["E-commerce", "Fashion"],
    description:
      "Aplikasi toko fashion dengan katalog pelanggan dan dashboard admin.",
    overview:
      "IULIUS.STUDIO adalah aplikasi toko fashion yang menggabungkan katalog produk untuk pelanggan dengan dashboard admin untuk mengelola produk dan pesanan. Frontend dibangun dengan React dan TypeScript, sedangkan backend menggunakan Node.js, Express, Prisma, dan PostgreSQL.",
    objective:
      "Menyediakan pengalaman belanja online yang lengkap—dari katalog hingga checkout—sekaligus memberi admin alat untuk mengelola produk dan pesanan.",
    projectType: "Aplikasi e-commerce full stack",
    users: "Pelanggan toko (tamu maupun login) dan admin toko.",
    problem:
      "Toko fashion membutuhkan katalog online yang mampu menampilkan produk, menyimpan wishlist dan keranjang, serta memproses checkout dengan harga dan stok yang akurat. Di sisi lain, admin membutuhkan kendali atas produk dan pesanan.",
    solution:
      "Aplikasi menyediakan katalog dan detail produk, wishlist, keranjang, checkout tamu maupun pelanggan login, dan dashboard admin. Backend memvalidasi ulang harga dan stok di dalam transaksi database, mengelola status pesanan, mengembalikan stok saat pesanan dibatalkan, serta menyediakan API terautentikasi untuk admin.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React",
        purpose:
          "Membangun antarmuka katalog, keranjang, checkout, dan dashboard admin.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk data produk, pesanan, dan API.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "Tailwind CSS",
        purpose: "Styling antarmuka yang responsif.",
      },
      {
        name: "Node.js 22",
        purpose: "Runtime JavaScript untuk backend.",
      },
      {
        name: "Express 4",
        purpose: "Framework REST API.",
      },
      {
        name: "Prisma 6",
        purpose: "ORM dan migrasi skema database.",
      },
      {
        name: "PostgreSQL 16",
        purpose: "Database relasional untuk produk, pesanan, dan akun.",
      },
      {
        name: "JWT",
        purpose: "Autentikasi berbasis token untuk customer dan admin.",
      },
      {
        name: "bcryptjs",
        purpose: "Hashing password pengguna.",
      },
      {
        name: "Multer",
        purpose: "Upload foto produk dengan batas ukuran 5 MB.",
      },
    ],
    features: [
      {
        title: "Katalog produk",
        description: "Menampilkan daftar produk fashion untuk pelanggan.",
      },
      {
        title: "Detail produk",
        description: "Halaman informasi produk sebelum masuk keranjang.",
      },
      {
        title: "Wishlist",
        description:
          "Menyimpan produk favorit; wishlist tamu digabungkan ke akun saat login.",
      },
      {
        title: "Keranjang belanja",
        description: "Mengelola produk yang dipilih sebelum checkout.",
      },
      {
        title: "Checkout",
        description:
          "Checkout tamu atau pelanggan login; server menghitung ulang harga dan stok.",
      },
      {
        title: "Manajemen pesanan",
        description:
          "Admin memantau dan mengelola pesanan; pembatalan mengembalikan stok.",
      },
      {
        title: "Dashboard admin",
        description:
          "Ringkasan produk, pesanan, pelanggan, wishlist, omzet, stok menipis, dan pesanan terbaru.",
      },
      {
        title: "Manajemen produk",
        description:
          "Admin mengelola produk termasuk departemen, ukuran, warna, gambar, stok, dan status.",
      },
      {
        title: "Newsletter",
        description: "Pendaftaran newsletter dengan upsert per email.",
      },
    ],
    businessWorkflow: [
      {
        title: "Buka katalog",
        description: "Pelanggan membuka katalog produk toko.",
      },
      {
        title: "Pilih produk",
        description: "Pelanggan melihat detail produk yang diminati.",
      },
      {
        title: "Kelola keranjang",
        description:
          "Pelanggan mengelola produk di keranjang dan wishlist.",
      },
      {
        title: "Checkout",
        description:
          "Pelanggan melakukan checkout sebagai tamu atau akun terdaftar.",
      },
      {
        title: "Verifikasi harga & stok",
        description:
          "Backend memeriksa dan menghitung ulang harga serta stok dari database.",
      },
      {
        title: "Pesanan tercatat",
        description:
          "Pesanan disimpan dan stok diperbarui dalam transaksi database.",
      },
      {
        title: "Admin mengelola pesanan",
        description:
          "Admin memantau dan mengelola pesanan melalui dashboard.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Frontend React",
        description:
          "Halaman toko dan admin mengirim permintaan ke REST API.",
      },
      {
        title: "Autentikasi & otorisasi",
        description:
          "Endpoint customer dan admin dilindungi JWT; password di-hash dengan bcryptjs.",
      },
      {
        title: "Validasi & aturan bisnis",
        description:
          "API memvalidasi input dan aturan bisnis, termasuk upload gambar maksimal 5 MB.",
      },
      {
        title: "Transaksi database",
        description:
          "Prisma menjalankan query ke PostgreSQL; checkout dan pembatalan pesanan memperbarui stok dalam transaksi.",
      },
      {
        title: "Response API",
        description:
          "Data terbaru dikembalikan ke frontend untuk memperbarui katalog, keranjang, dan dashboard admin.",
      },
    ],
    challenges: [
      {
        challenge:
          "Harga dan stok dapat berubah antara saat produk dilihat dan saat checkout.",
        solution:
          "Backend memvalidasi dan menghitung ulang harga serta stok dari database, lalu mengurangi stok di dalam transaksi.",
        reason:
          "Mencegah pesanan tercatat dengan harga atau stok yang sudah tidak sesuai.",
      },
      {
        challenge:
          "Pesanan yang dibatalkan harus mengembalikan ketersediaan produk.",
        solution: "Pembatalan pesanan mengembalikan stok produk.",
        reason:
          "Menjaga jumlah stok tetap konsisten dengan pesanan yang aktif.",
      },
      {
        challenge:
          "Wishlist tamu berisiko hilang setelah pengguna login.",
        solution:
          "Wishlist guest digabungkan (merge) ke wishlist pelanggan saat login.",
      },
      {
        challenge: "Akses admin dan pelanggan harus terpisah.",
        solution:
          "Autentikasi JWT untuk customer dan admin, password di-hash dengan bcryptjs, serta dashboard admin memakai data agregat (omzet tanpa pesanan dibatalkan).",
      },
      {
        challenge: "Upload foto produk berukuran besar.",
        solution:
          "Multer membatasi upload maksimal 5 MB dengan tipe gambar yang diizinkan (JPG/PNG/WEBP/GIF).",
      },
    ],
    results: [
      {
        value: "166",
        label: "Pemeriksaan alur API",
        description:
          "Skrip scripts/test-flows.ts di backend menjalankan 166 pemeriksaan alur API, termasuk auth, katalog, upload, wishlist, checkout/stok, status pesanan, pelanggan, password admin, newsletter, dan cascade delete.",
      },
      {
        value: "Transaksi DB",
        label: "Checkout & stok",
        description:
          "Harga dan stok dihitung ulang di backend; stok berkurang saat checkout dan kembali saat pesanan dibatalkan.",
      },
    ],
    lessonsLearned: [
      "Aturan bisnis kritis—harga, stok, dan pembatalan—lebih aman dihitung ulang di backend; frontend tidak dijadikan sumber kebenaran.",
    ],
    screenshots: [],
    githubUrl: null,
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "partial",
    statusNote:
      "Repositori dan demo tidak dipublikasikan. Detail backend mengacu pada dokumentasi repositori backend; frontend dan demo belum dapat diverifikasi publik.",
    featured: false,
  },
  {
    id: 3,
    title: "TERATUR",
    slug: "teratur",
    coverImage: { src: "/projects/teratur-operations.svg", alt: "Ilustrasi alur transaksi dan laporan operasional" },
    category: ["Frontend"],
    tags: ["Business Management", "Web Application"],
    description: "Aplikasi manajemen operasional bisnis berbasis web.",
    overview:
      "TERATUR adalah aplikasi manajemen operasional bisnis berbasis web. Frontend dibangun dengan React, TypeScript, dan Vite, menggunakan Ant Design, Tailwind CSS, Zustand, TanStack Query, dan Axios untuk menangani tampilan, state, serta permintaan data.",
    objective:
      "Membantu tim operasional melihat ringkasan bisnis dan mengelola data operasional melalui dashboard dan modul-modul terstruktur.",
    projectType: "Aplikasi web manajemen bisnis (frontend)",
    users: "Pengguna internal yang mengelola operasional bisnis.",
    problem:
      "Operasional bisnis membutuhkan satu dashboard dan modul kerja yang menyatukan pengelolaan data, formulir, dan informasi terbaru. Tanpa itu, pekerjaan operasional tersebar di banyak alat dan data sulit dipantau.",
    solution:
      "TERATUR menyediakan business dashboard dan modul operasional dengan formulir terstruktur. Zustand mengelola state aplikasi, TanStack Query menangani pengambilan data dari API, dan Axios menjadi klien HTTP. Cakupan backend mengikuti implementasi yang tersedia dan belum diverifikasi publik.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React",
        purpose: "Membangun dashboard dan modul operasional.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk data dan komponen.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "Ant Design",
        purpose: "Komponen UI untuk dashboard dan formulir.",
      },
      {
        name: "Tailwind CSS",
        purpose: "Styling layout dan komponen.",
      },
      {
        name: "Zustand",
        purpose: "Pengelolaan state aplikasi di sisi klien.",
      },
      {
        name: "TanStack Query",
        purpose: "Pengambilan dan sinkronisasi data dari API.",
      },
      {
        name: "Axios",
        purpose: "Klien HTTP untuk permintaan ke API.",
      },
    ],
    features: [
      {
        title: "Business dashboard",
        description: "Ringkasan informasi bisnis dalam satu halaman.",
      },
      {
        title: "Modul operasional",
        description: "Halaman kerja untuk proses operasional bisnis.",
      },
      {
        title: "Formulir",
        description: "Input data terstruktur pada modul operasional.",
      },
      {
        title: "Pengelolaan state",
        description: "State aplikasi dikelola dengan Zustand.",
      },
      {
        title: "Integrasi API",
        description:
          "Permintaan data melalui Axios dan TanStack Query sesuai implementasi.",
      },
    ],
    businessWorkflow: [
      {
        title: "Buka dashboard",
        description: "Pengguna membuka business dashboard.",
      },
      {
        title: "Pilih modul",
        description: "Pengguna memilih modul operasional yang dituju.",
      },
      {
        title: "Isi formulir",
        description: "Pengguna mengisi formulir data pada modul tersebut.",
      },
      {
        title: "Proses permintaan data",
        description:
          "Aplikasi memproses permintaan data melalui lapisan API.",
      },
      {
        title: "Tampilkan informasi terbaru",
        description:
          "Modul menampilkan informasi terbaru hasil permintaan data.",
      },
    ],
    technicalWorkflow: [
      {
        title: "UI React + Ant Design/Tailwind",
        description:
          "Halaman dashboard dan modul dirender dari komponen React dengan komponen Ant Design dan styling Tailwind.",
      },
      {
        title: "State aplikasi",
        description: "Zustand menyimpan state aplikasi di sisi klien.",
      },
      {
        title: "Data fetching",
        description:
          "TanStack Query memanggil API melalui Axios dan mengelola data yang diambil.",
      },
      {
        title: "Tampilan modul",
        description:
          "Hasil permintaan data ditampilkan kembali pada modul terkait.",
      },
      {
        title: "Batas backend (belum terverifikasi)",
        description:
          "Rancangan backend belum terverifikasi publik; halaman ini tidak mengklaim sistem end-to-end berjalan.",
      },
    ],
    challenges: [
      {
        challenge:
          "Banyak modul operasional membutuhkan state klien dan data server sekaligus.",
        solution:
          "Tanggung jawab dipisahkan: Zustand untuk state aplikasi, TanStack Query untuk data server, dan Axios untuk transport HTTP.",
        reason: "Agar alur data lebih terstruktur dan mudah ditelusuri.",
      },
    ],
    results: [
      {
        value: "Dashboard + Modul",
        label: "Cakupan frontend",
        description:
          "Business dashboard dan modul operasional dengan formulir, state management, serta lapisan API.",
      },
    ],
    lessonsLearned: [],
    screenshots: [],
    githubUrl: null,
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "unverified",
    statusNote:
      "Repositori dan demo belum dipublikasikan; informasi berdasarkan dokumentasi proyek. Frontend dan rancangan backend tidak diklaim sebagai sistem end-to-end yang terverifikasi.",
    featured: false,
  },
  {
    id: 4,
    title: "MINERAL CLASSIFICATION USING CNN",
    slug: "mineral-classification-cnn",
    category: ["Deep Learning", "Machine Learning", "Data Science"],
    tags: ["Deep Learning", "Computer Vision"],
    description:
      "Eksperimen klasifikasi citra batuan dan mineral menggunakan CNN khusus dan transfer learning MobileNetV2.",
    overview:
      "Proyek eksperimen klasifikasi citra batuan dan mineral menggunakan deep learning. Dataset terdiri dari 4.212 gambar JPEG 640×640 dalam 9 kelas. Eksperimen membandingkan CNN khusus dengan transfer learning MobileNetV2, mengevaluasi hasil pada holdout dan 5-fold cross-validation, serta menyiapkan ekspor TensorFlow Lite.",
    objective:
      "Menguji sejauh mana model CNN dan transfer learning dapat membedakan 9 kelas batuan/mineral, sekaligus membangun pipeline yang dapat direproduksi dari validasi dataset hingga ekspor model.",
    projectType: "Eksperimen machine learning / computer vision",
    users:
      "Eksperimen riset machine learning; belum ada aplikasi pengguna akhir.",
    problem:
      "Mengklasifikasikan citra batuan dan mineral secara otomatis bukan tugas yang mudah karena kemiripan visual antar kelas. Diperlukan eksperimen terukur untuk mengetahui seberapa baik model CNN mampu membedakan 9 kelas pada dataset yang tersedia.",
    solution:
      "Pipeline menyiapkan dan memvalidasi dataset, melakukan preprocessing dan augmentasi, melatih CNN khusus serta MobileNetV2, lalu mengevaluasi dengan holdout 27 gambar dan 5-fold cross-validation. Analisis error dilakukan dengan confusion matrix dan Grad-CAM, dan model diekspor ke TensorFlow Lite (FP32 & FP16).",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "Python",
        purpose: "Bahasa utama pipeline eksperimen.",
      },
      {
        name: "TensorFlow & Keras",
        purpose: "Membangun, melatih, dan mengekspor model CNN/MobileNetV2.",
      },
      {
        name: "NumPy & pandas",
        purpose: "Pengolahan array dan tabel data.",
      },
      {
        name: "scikit-learn",
        purpose: "Split data, metrik evaluasi, dan classification report.",
      },
      {
        name: "Matplotlib & Seaborn",
        purpose:
          "Membuat plot evaluasi, distribusi kelas, dan confusion matrix.",
      },
      {
        name: "OpenCV & Pillow",
        purpose: "Membaca dan memeriksa citra.",
      },
      {
        name: "PyYAML",
        purpose: "Membaca konfigurasi eksperimen.",
      },
      {
        name: "tqdm",
        purpose: "Menampilkan progres proses.",
      },
    ],
    features: [
      {
        title: "Validasi dataset",
        description:
          "4.212 gambar JPEG 640×640 dalam 9 kelas; 0 file corrupt dan 0 duplikat.",
      },
      {
        title: "Preprocessing gambar",
        description: "Menyiapkan citra sebelum pelatihan model.",
      },
      {
        title: "Augmentasi data",
        description: "Menghasilkan variasi citra untuk pelatihan.",
      },
      {
        title: "Custom CNN",
        description: "Model CNN yang dibangun khusus sebagai pembanding.",
      },
      {
        title: "MobileNetV2",
        description: "Transfer learning dengan backbone MobileNetV2.",
      },
      {
        title: "Evaluasi model",
        description:
          "Holdout 27 gambar (3 per kelas) dan stratified 5-fold cross-validation.",
      },
      {
        title: "Confusion matrix",
        description: "Analisis kesalahan klasifikasi 9×9.",
      },
      {
        title: "Grad-CAM",
        description:
          "Visualisasi area citra yang memengaruhi prediksi model.",
      },
      {
        title: "Ekspor TensorFlow Lite",
        description: "Model TFLite FP32 dan FP16 tersedia di repositori.",
      },
    ],
    businessWorkflow: [
      {
        title: "Dataset",
        description:
          "Mengumpulkan 4.212 citra batuan dan mineral dalam 9 kelas.",
      },
      {
        title: "Validasi",
        description:
          "Memeriksa integritas data: format JPEG 640×640, 0 file corrupt, 0 duplikat.",
      },
      {
        title: "Preprocessing",
        description:
          "Menyiapkan citra dan augmentasi untuk pelatihan model.",
      },
      {
        title: "Training",
        description:
          "Melatih Custom CNN dan transfer learning MobileNetV2.",
      },
      {
        title: "Evaluation",
        description:
          "Mengukur performa pada holdout 27 gambar dan 5-fold cross-validation.",
      },
      {
        title: "Error analysis",
        description:
          "Menganalisis kesalahan dengan confusion matrix dan Grad-CAM.",
      },
      {
        title: "Model export",
        description:
          "Mengekspor model ke TensorFlow Lite (FP32 & FP16) untuk kesiapan deployment.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Data & validasi",
        description:
          "Dataset 4.212 JPEG 640×640, 9 kelas; validasi menemukan 0 corrupt dan 0 duplikat.",
      },
      {
        title: "Preprocessing & augmentasi",
        description:
          "Normalisasi sesuai arsitektur (Custom CNN vs MobileNetV2) dan augmentasi ringan (rotation, flip, zoom, contrast).",
      },
      {
        title: "Training",
        description:
          "Custom CNN baseline dan MobileNetV2 transfer learning dilatih dengan EarlyStopping (maks. 15 epoch) sesuai pipeline di repositori.",
      },
      {
        title: "Evaluasi",
        description:
          "Holdout 27 gambar (3 per kelas) dan stratified 5-fold cross-validation dengan 21–22 gambar validasi per fold.",
      },
      {
        title: "Analisis error",
        description:
          "Confusion matrix 9×9 dan Grad-CAM untuk melihat area yang memengaruhi prediksi.",
      },
      {
        title: "Ekspor model",
        description:
          "Model diekspor ke TensorFlow Lite FP32 dan FP16; aplikasi deployment/inference (Phase 2) belum dibuat.",
      },
    ],
    challenges: [
      {
        challenge: "Kualitas dataset harus dipastikan sebelum pelatihan.",
        solution:
          "Validasi dataset memeriksa 4.212 gambar: JPEG 640×640, 9 kelas sesuai, 0 corrupt, dan 0 duplikat.",
      },
      {
        challenge: "Kemampuan generalisasi model masih rendah.",
        solution:
          "Evaluasi dilakukan pada holdout 27 gambar dan 5-fold cross-validation; kesalahan dianalisis dengan confusion matrix 9×9 dan Grad-CAM.",
        reason:
          "Untuk memahami pola kesalahan sebelum mengambil kesimpulan.",
      },
      {
        challenge: "Model perlu siap untuk perangkat ringan.",
        solution:
          "Model diekspor ke TensorFlow Lite FP32 dan FP16; aplikasi inference/deployment belum dibuat (Phase 2).",
      },
    ],
    results: [
      {
        value: "0.2963",
        label: "Akurasi holdout MobileNetV2",
        description:
          "Holdout 27 gambar (3 per kelas): 8 dari 27 prediksi benar, 23 salah (error rate 85,19%).",
      },
      {
        value: "0.2469",
        label: "Macro F1 holdout MobileNetV2",
        description:
          "Macro precision 0.2185 dan macro recall 0.2963.",
      },
      {
        value: "0.2589 ± 0.0334",
        label: "Akurasi 5-fold cross-validation",
        description:
          "MobileNetV2: mean akurasi 0.2589 ± 0.0334; mean macro F1 0.2331 ± 0.0405; 21–22 gambar validasi per fold.",
      },
      {
        value: "656,96 ms",
        label: "Waktu inference MobileNetV2",
        description:
          "Setara ±1,5 fps; ukuran model 9,312 MB.",
      },
      {
        value: "4.212 gambar",
        label: "Dataset tervalidasi",
        description:
          "9 kelas, JPEG 640×640, 0 file corrupt, 0 duplikat.",
      },
      {
        value: "TFLite FP32 & FP16",
        label: "Ekspor model",
        description:
          "Model TensorFlow Lite tersedia; deployment Phase 2 belum dibuat.",
      },
    ],
    lessonsLearned: [
      "Pada holdout 27 gambar (3 per kelas), MobileNetV2 mencapai akurasi 0.2963 dengan 23 dari 27 prediksi salah; hasil ini menunjukkan model belum layak untuk klasifikasi umum dan perlu evaluasi pada sampel lebih besar.",
      "Rata-rata akurasi 5-fold cross-validation 0.2589 ± 0.0334 konsisten menunjukkan performa masih rendah, sehingga perbaikan data dan model menjadi prioritas sebelum deployment.",
      "Pipeline ekspor TensorFlow Lite sudah tersedia, tetapi tanpa aplikasi inference (Phase 2) model belum dapat digunakan pengguna akhir.",
    ],
    screenshots: [
      {
        src: "/projects/mineral-sample-grid.jpg",
        alt: "Grid sampel representatif 9 kelas batuan dari dataset",
        caption:
          "Sampel representatif 9 kelas batuan pada dataset (total 4.212 gambar).",
      },
      {
        src: "/projects/mineral-confusion-matrix.png",
        alt: "Confusion matrix 9x9 MobileNetV2",
        caption:
          "Confusion matrix 9×9 MobileNetV2 pada holdout 27 gambar (3 gambar per kelas).",
      },
      {
        src: "/projects/mineral-gradcam.jpg",
        alt: "Visualisasi Grad-CAM pada enam contoh batuan",
        caption:
          "Grad-CAM menampilkan area citra yang memengaruhi prediksi model pada enam contoh batuan.",
      },
      {
        src: "/projects/mineral-augmentation.jpg",
        alt: "Perbandingan citra asli dan lima variasi augmentasi",
        caption:
          "Perbandingan citra asli dengan lima variasi hasil augmentasi.",
      },
    ],
    githubUrl:
      "https://github.com/Niervash/Mineral-Classification-Using-CNN",
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "verified",
    statusNote:
      "Repositori publik, dataset, pipeline, dan artefak evaluasi telah diperiksa. Metrik diambil dari artefak evaluasi holdout 27 gambar dan 5-fold cross-validation; deployment Phase 2 belum tersedia.",
    featured: true,
  },
  {
    id: 5,
    title: "SIKAPAS",
    slug: "sikapas",
    category: ["Full Stack", "Frontend", "Backend"],
    tags: ["Information System", "Kepegawaian"],
    description:
      "Sistem informasi kepegawaian untuk pengelolaan data pegawai, pengajuan kenaikan pangkat, dan kenaikan gaji berkala.",
    overview:
      "SIKAPAS adalah sistem informasi kepegawaian yang mengelola data pegawai, pengajuan kenaikan pangkat, kenaikan gaji berkala (KGB), dan approval dokumen. Aplikasi memiliki tiga peran pengguna—Admin, Pimpinan, dan Pegawai—dengan frontend React 19 + Vite serta backend Express + Sequelize + MySQL.",
    objective:
      "Menyediakan satu sistem untuk mengelola data kepegawaian, memproses pengajuan kenaikan pangkat/KGB secara terjadwal, dan memudahkan persetujuan dokumen oleh pejabat berwenang.",
    projectType: "Sistem informasi kepegawaian (full stack)",
    users: "Admin kepegawaian, pimpinan, dan pegawai.",
    problem:
      "Pengelolaan data pegawai, kenaikan pangkat, dan kenaikan gaji berkala melibatkan banyak dokumen dan persetujuan berjenjang. Tanpa sistem terpusat, status pengajuan sulit dilacak dan jadwal kenaikan berisiko terlewat.",
    solution:
      "SIKAPAS menyatukan data pegawai, pengajuan, dan approval dokumen dalam satu aplikasi berbasis peran. Pegawai mengajukan dokumen, Admin/Pimpinan meninjau dan memberi keputusan (termasuk alasan penolakan), lalu status diperbarui dan dashboard menampilkan hasil. Sistem juga membantu menjadwalkan kenaikan pangkat dan KGB berdasarkan TMT serta menampilkan reminder.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React 19",
        purpose: "Membangun antarmuka aplikasi.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk kode frontend dan backend.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "TanStack Router & Query",
        purpose: "Routing halaman dan pengelolaan data dari API.",
      },
      {
        name: "Tailwind CSS v4",
        purpose: "Styling antarmuka yang responsif.",
      },
      {
        name: "shadcn/ui & Radix",
        purpose: "Komponen UI yang aksesibel.",
      },
      {
        name: "Axios",
        purpose: "Klien HTTP untuk permintaan ke backend.",
      },
      {
        name: "Recharts",
        purpose: "Grafik statistik dashboard.",
      },
      {
        name: "React Hook Form & Zod",
        purpose: "Pengelolaan formulir dan validasi input.",
      },
      {
        name: "Node.js & Express",
        purpose: "Runtime dan framework REST API backend.",
      },
      {
        name: "Sequelize & MySQL",
        purpose: "ORM dan database relasional data kepegawaian.",
      },
      {
        name: "JWT, Multer & Helmet",
        purpose:
          "Autentikasi token (JWT), upload dokumen (Multer), dan header keamanan HTTP (Helmet).",
      },
    ],
    features: [
      {
        title: "RBAC 3 peran",
        description:
          "Tampilan dan fitur menyesuaikan peran Admin, Pimpinan, dan Pegawai.",
      },
      {
        title: "Dashboard",
        description:
          "Statistik pegawai, pengajuan menunggu persetujuan, jadwal KGB terdekat, dan quick upload dokumen.",
      },
      {
        title: "Manajemen pegawai",
        description:
          "Data induk (NIP, golongan, jabatan, riwayat pendidikan), penerbitan akun, serta filter masa kerja/golongan.",
      },
      {
        title: "Pengajuan dokumen",
        description:
          "Pegawai mengajukan dokumen kenaikan pangkat atau KGB dengan unggah file PDF.",
      },
      {
        title: "Approval workflow",
        description:
          "Admin/Pimpinan meninjau PDF di browser lalu menyetujui atau menolak dengan alasan; status pengajuan terlacak.",
      },
      {
        title: "Kenaikan pangkat & KGB otomatis",
        description:
          "Perhitungan jadwal berikutnya berdasarkan TMT terakhir, dilengkapi reminder.",
      },
      {
        title: "Master data",
        description: "Pengelolaan master golongan dan jabatan.",
      },
      {
        title: "Laporan",
        description: "Halaman laporan untuk memantau data kepegawaian.",
      },
      {
        title: "Pengaturan",
        description: "Halaman pengaturan aplikasi dan profil pengguna.",
      },
    ],
    businessWorkflow: [
      {
        title: "Pengajuan dokumen",
        description:
          "Pegawai mengunggah dokumen pengajuan kenaikan pangkat atau KGB.",
      },
      {
        title: "Peninjauan",
        description:
          "Admin atau pimpinan meninjau dokumen pengajuan dan isi PDF-nya.",
      },
      {
        title: "Keputusan",
        description:
          "Peninjau menyetujui atau menolak pengajuan; penolakan menyertakan alasan.",
      },
      {
        title: "Status diperbarui",
        description: "Status pengajuan berubah dan dapat dipantau pegawai.",
      },
      {
        title: "Dashboard menampilkan hasil",
        description:
          "Dashboard, laporan, dan reminder menampilkan data terbaru.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Frontend React 19 + Vite",
        description:
          "UI dibangun dengan TypeScript, TanStack Router/Query, Tailwind v4, shadcn/Radix, Recharts, serta React Hook Form + Zod.",
      },
      {
        title: "Klien HTTP",
        description:
          "Axios mengirim permintaan ke backend melalui konfigurasi VITE_API_URL.",
      },
      {
        title: "Backend Express + TypeScript",
        description:
          "REST API dengan Sequelize, autentikasi JWT, upload Multer, dan Helmet.",
      },
      {
        title: "Database MySQL",
        description:
          "Menyimpan data pegawai, pengajuan, master golongan/jabatan, dan data terkait.",
      },
      {
        title: "Response API",
        description:
          "UI memperbarui status pengajuan, approval, dashboard, dan laporan.",
      },
    ],
    challenges: [
      {
        challenge:
          "Akses fitur harus berbeda untuk Admin, Pimpinan, dan Pegawai.",
        solution:
          "RBAC dengan peran admin, pimpinan, dan pegawai diterapkan pada menu serta rute aplikasi.",
      },
      {
        challenge:
          "Approval dokumen membutuhkan pemeriksaan isi berkas.",
        solution:
          "Peninjau membuka dokumen PDF langsung di browser pada halaman approval; penolakan menyertai alasan.",
      },
      {
        challenge:
          "Jadwal kenaikan pangkat dan KGB perlu dihitung otomatis.",
        solution:
          "Perhitungan jadwal berikutnya berdasarkan TMT terakhir dan ditampilkan di dashboard serta reminder.",
      },
      {
        challenge:
          "Backend hasil fork perlu dipadukan dengan konfigurasi frontend.",
        solution:
          "Kode frontend dan backend diselaraskan; URL API diatur melalui VITE_API_URL.",
        reason: "Agar frontend dapat diarahkan ke backend yang aktif.",
      },
    ],
    results: [
      {
        value: "3 peran",
        label: "RBAC",
        description: "Admin, Pimpinan, dan Pegawai.",
      },
      {
        value: "Demo publik",
        label: "Frontend terverifikasi",
        description:
          "Demo live dapat diakses dan kode frontend tersedia di repositori publik.",
      },
      {
        value: "Fork backend",
        label: "Repositori backend",
        description:
          "backend-pegawai merupakan fork AwanArdy/backend-pegawai dengan 2 commit Niervash (\"Update datbase\", \"update server\").",
      },
    ],
    lessonsLearned: [
      "Integrasi frontend–backend bergantung pada URL API yang aktif. Pada lingkungan demo, konfigurasi mengarah ke tunnel sementara sehingga backend perlu dipastikan berjalan sebelum demo end-to-end digunakan.",
    ],
    screenshots: [
      {
        src: "/projects/sikapas.jpg",
        alt: "Landing page SIKAPAS dengan headline Otomatisasi Kepegawaian tanpa terlewat sehari pun",
        caption:
          "Landing page SIKAPAS—ringkasan fitur, alur kerja, peran, dan tombol masuk sistem.",
      },
    ],
    githubUrl:
      "https://github.com/Niervash/kepegawaian_Count-maintenance",
    repositories: [
      {
        label: "Frontend — React + Vite",
        url: "https://github.com/Niervash/kepegawaian_Count-maintenance",
        note: "Repositori utama aplikasi SIKAPAS.",
      },
      {
        label: "Backend — Express + Sequelize (fork)",
        url: "https://github.com/Niervash/backend-pegawai",
        note: "Fork dari AwanArdy/backend-pegawai dengan 2 commit Niervash.",
      },
    ],
    demoUrl: "https://kepegawaian-count-maintenance.vercel.app",
    presentationUrl: null,
    status: "partial",
    statusNote:
      "Frontend dan demo live terverifikasi. Backend merupakan fork dengan penyesuaian database & server; runtime backend pada demo bergantung pada URL API (tunnel sementara), sehingga integrasi end-to-end belum terverifikasi.",
    featured: false,
  },
  {
    id: 6,
    title: "AI-POWERED DOCUMENT INTELLIGENCE SYSTEM",
    slug: "ai-document-intelligence",
    coverImage: { src: "/projects/document-intelligence.svg", alt: "Ilustrasi pemrosesan dokumen menjadi informasi terstruktur" },
    category: ["Frontend"],
    tags: ["AI Application", "Document Processing"],
    description:
      "Frontend modular untuk alur pemeriksaan dan pengolahan dokumen.",
    overview:
      "AI-Powered Document Intelligence System adalah frontend modular untuk alur pemeriksaan dan pengolahan dokumen. Aplikasi menyediakan workspace dokumen, modul check-file, shared UI components, serta layout dan routing.",
    objective:
      "Menghadirkan antarmuka kerja yang terstruktur untuk memeriksa dokumen dan meninjau hasil pengolahan.",
    projectType: "Frontend aplikasi AI (modular)",
    users: "Pengguna yang memeriksa dan mengolah dokumen.",
    problem:
      "Alur pemeriksaan dan pengolahan dokumen membutuhkan workspace yang menyatukan pemilihan dokumen, proses pemeriksaan, dan tampilan hasil. Tanpa antarmuka modular, alur ini sulit dikembangkan dan dipelihara.",
    solution:
      "Aplikasi menyediakan workspace dokumen dan modul check-file yang modular, didukung shared UI components serta layout dan routing. Alur dirancang untuk membuka workspace, memilih dokumen, menjalankan pemeriksaan, lalu meninjau hasil bila layanan tersedia.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React",
        purpose: "Membangun antarmuka modular.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk komponen dan data.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "Tailwind CSS / CSS Modules",
        purpose:
          "Styling antarmuka (pilihan pastinya belum terverifikasi publik).",
      },
    ],
    features: [
      {
        title: "Document workspace",
        description: "Ruang kerja untuk menangani dokumen.",
      },
      {
        title: "Modul check-file",
        description: "Modul khusus untuk memeriksa file/dokumen.",
      },
      {
        title: "Shared UI components",
        description: "Komponen antarmuka yang dipakai bersama.",
      },
      {
        title: "Layout dan routing",
        description: "Struktur halaman dan navigasi aplikasi.",
      },
    ],
    businessWorkflow: [
      {
        title: "Buka workspace",
        description: "Pengguna membuka document workspace.",
      },
      {
        title: "Pilih dokumen",
        description: "Pengguna memilih dokumen yang akan diperiksa.",
      },
      {
        title: "Pemeriksaan",
        description: "Dokumen melewati alur pemeriksaan pada modul check-file.",
      },
      {
        title: "Tinjau hasil",
        description:
          "Pengguna meninjau hasil pemeriksaan jika layanan yang dibutuhkan tersedia.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Layout & routing",
        description:
          "React dan TypeScript mengatur struktur halaman, navigasi, dan shared UI components.",
      },
      {
        title: "Document workspace",
        description:
          "Pengguna memilih dokumen yang akan diperiksa dari workspace.",
      },
      {
        title: "Modul check-file",
        description:
          "Modul check-file menjalankan alur pemeriksaan dan menampilkan status pada UI.",
      },
      {
        title: "Layanan AI (belum terverifikasi)",
        description:
          "Peninjauan hasil mengandalkan layanan AI yang belum dapat diverifikasi berjalan; halaman ini tidak mengklaim pemrosesan AI aktif.",
      },
    ],
    challenges: [
      {
        challenge:
          "Alur pemeriksaan dokumen perlu dipisahkan dari komponen umum.",
        solution:
          "Dokumen workspace, modul check-file, shared UI components, layout, dan routing dipisahkan.",
        reason: "Agar setiap bagian dapat dikembangkan tanpa mengubah bagian lain.",
      },
    ],
    results: [
      {
        value: "Modular",
        label: "Struktur aplikasi",
        description:
          "Workspace dokumen, modul check-file, shared components, layout, dan routing.",
      },
    ],
    lessonsLearned: [],
    screenshots: [],
    githubUrl: null,
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "unverified",
    statusNote:
      "Repositori dan demo belum dapat diakses publik; informasi berdasarkan dokumentasi proyek. Pemrosesan AI belum terverifikasi berjalan.",
    featured: false,
  },

  // ---------------------------------------------------------------------------
  // OTHER PROJECTS
  // ---------------------------------------------------------------------------
  {
    id: 7,
    title: "Golden Gate School Dashboard",
    slug: "golden-gate-school-dashboard",
    category: ["Full Stack", "Frontend"],
    tags: ["Education", "School Management System"],
    description:
      "Dashboard sekolah (SIMAK) dengan akses berbasis peran untuk Admin TU, Kepsek, Guru, dan Siswa.",
    overview:
      "Golden Gate School Dashboard adalah sistem manajemen sekolah (SIMAK) berbasis web dengan akses berbasis peran untuk Admin TU, Kepala Sekolah, Guru, dan Siswa. Frontend React terintegrasi dengan API backend untuk mengelola data akademik, absensi, PPDB, perpustakaan, dan administrasi sekolah.",
    objective:
      "Menyatukan administrasi sekolah dalam satu dashboard yang aksesnya disesuaikan dengan peran masing-masing pengguna.",
    projectType: "Sistem informasi manajemen sekolah (frontend + integrasi API)",
    users:
      "Admin TU, Kepala Sekolah, Guru, Siswa, serta publik untuk PPDB dan berita sekolah.",
    problem:
      "Sekolah mengelola banyak data dan proses berbeda—data siswa dan guru, jadwal, absensi, nilai/rapor, PPDB, perpustakaan, hingga pengumuman. Setiap peran membutuhkan akses berbeda, sehingga diperlukan satu dashboard terpusat dengan hak akses yang jelas.",
    solution:
      "Golden Gate Dashboard menyediakan login multi-identitas (email staf atau NIS/NISN siswa), matriks akses dinamis per peran, pengelolaan data siswa/guru dengan kartu siswa QR, modul akademik dan absensi, PPDB publik, perpustakaan, laporan, hingga backup. Frontend berkomunikasi dengan API backend melalui VITE_API_BASE_URL.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React 19",
        purpose: "Membangun antarmuka dashboard dan halaman publik.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk data dan komponen.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "Tailwind CSS v4 & Radix UI",
        purpose: "Styling dan komponen UI yang aksesibel.",
      },
      {
        name: "React Router 7",
        purpose: "Routing halaman dengan pembatasan akses per peran.",
      },
      {
        name: "Axios",
        purpose: "Klien HTTP untuk API backend.",
      },
      {
        name: "React Hook Form + Zod",
        purpose: "Formulir dan validasi input.",
      },
      {
        name: "Ant Design 6",
        purpose: "Komponen UI untuk tabel dan formulir lanjutan.",
      },
      {
        name: "Framer Motion",
        purpose: "Animasi antarmuka.",
      },
      {
        name: "Leaflet & react-leaflet",
        purpose: "Peta interaktif.",
      },
      {
        name: "html5-qrcode",
        purpose: "Pemindaian kode QR (kartu siswa).",
      },
      {
        name: "jsPDF, XLSX, docx & html2canvas",
        purpose: "Ekspor laporan/dokumen dan cetak.",
      },
      {
        name: "i18next",
        purpose: "Dukungan multi-bahasa.",
      },
    ],
    features: [
      {
        title: "RBAC 4 peran",
        description:
          "Admin TU, Kepsek, Guru, dan Siswa dengan matriks akses dinamis.",
      },
      {
        title: "Login multi-identifier",
        description:
          "Email staf atau NIS/NISN siswa, dengan verifikasi sesi melalui /api/auth/me.",
      },
      {
        title: "Manajemen siswa & guru",
        description:
          "CRUD data siswa/guru, kartu siswa QR, aktivasi akun, dan wali kelas.",
      },
      {
        title: "Master akademik & jadwal",
        description: "Master kelas, mata pelajaran, dan jadwal pelajaran.",
      },
      {
        title: "Absensi",
        description: "Pencatatan kehadiran dengan dukungan local cache.",
      },
      {
        title: "Nilai & rapor",
        description: "Pengelolaan nilai dan rapor siswa.",
      },
      {
        title: "BK, ekstrakurikuler & prestasi",
        description:
          "Modul bimbingan konseling, kegiatan ekstrakurikuler, dan prestasi siswa.",
      },
      {
        title: "PPDB publik",
        description: "Pendaftaran peserta didik baru untuk publik.",
      },
      {
        title: "Perpustakaan",
        description: "Katalog buku dan log membaca siswa (reading logs).",
      },
      {
        title: "Sarpras & inventaris",
        description: "Pengelolaan sarana prasarana sekolah.",
      },
      {
        title: "Lesson plan & arsip digital",
        description: "Perencanaan pembelajaran dan arsip dokumen digital.",
      },
      {
        title: "Laporan & ekspor",
        description:
          "Laporan dengan dukungan ekspor PDF/XLSX/DOCX dan cetak.",
      },
      {
        title: "Pengumuman, kalender & CMS berita",
        description:
          "Pengumuman internal, kalender kegiatan, dan publikasi berita sekolah.",
      },
      {
        title: "Dashboard, pengaturan & backup",
        description:
          "Statistik sekolah, profil sekolah, dan backup data sistem.",
      },
    ],
    businessWorkflow: [
      {
        title: "Login",
        description:
          "Pengguna masuk dengan email staf atau NIS/NISN untuk siswa.",
      },
      {
        title: "Verifikasi sesi & peran",
        description:
          "Frontend memeriksa sesi ke /api/auth/me dan mengenali peran Admin TU, Kepsek, Guru, atau Siswa.",
      },
      {
        title: "Akses menu sesuai peran",
        description:
          "Matriks akses dinamis menentukan menu dan halaman yang dapat dibuka.",
      },
      {
        title: "Operasional sekolah",
        description:
          "Pengguna mengelola data siswa/guru, akademik, absensi, PPDB, perpustakaan, atau administrasi sesuai perannya.",
      },
      {
        title: "Laporan & publikasi",
        description:
          "Data dirangkum di dashboard/laporan yang dapat diekspor, dan informasi sekolah dipublikasikan melalui pengumuman serta CMS berita.",
      },
    ],
    technicalWorkflow: [
      {
        title: "React 19 + Vite + TypeScript",
        description:
          "UI dibangun dengan Tailwind CSS 4, komponen Radix, Ant Design, dan animasi Framer Motion.",
      },
      {
        title: "Routing berbasis peran",
        description:
          "React Router 7 dengan ProtectedRoute/GuestRoute membatasi halaman sesuai daftar peran yang diizinkan.",
      },
      {
        title: "State & form",
        description:
          "Context Auth/Student serta React Hook Form + Zod untuk formulir dan validasi input.",
      },
      {
        title: "API layer",
        description:
          "Axios memanggil backend melalui VITE_API_BASE_URL (default http://localhost:5001).",
      },
      {
        title: "Fitur pendukung",
        description:
          "Leaflet/react-leaflet (peta), html5-qrcode (kartu QR), jsPDF/XLSX/docx/html2canvas (ekspor & cetak), i18next (multi-bahasa), dan local cache untuk absensi.",
      },
      {
        title: "Status backend",
        description:
          "Repositori backend tidak dipublikasikan; STATUS_INTEGRASI_BACKEND.txt menegaskan status terintegrasi tidak otomatis berarti API aktif.",
      },
    ],
    challenges: [
      {
        challenge: "Hak akses pengguna berbeda-beda.",
        solution:
          "Matriks akses dinamis dan ProtectedRoute dengan daftar peran yang diizinkan (Admin TU, Kepsek, Guru, Siswa).",
      },
      {
        challenge: "Pengguna memiliki identitas login yang berbeda.",
        solution:
          "Login multi-identifier: email staf untuk staf/guru dan NIS/NISN untuk siswa.",
      },
      {
        challenge:
          "Laporan dan dokumen perlu dibagikan dalam berbagai format.",
        solution:
          "Ekspor dan cetak didukung jsPDF, XLSX, docx, dan html2canvas.",
      },
    ],
    results: [
      {
        value: "4 peran",
        label: "RBAC",
        description:
          "Admin TU, Kepsek, Guru, dan Siswa dengan matriks akses dinamis.",
      },
      {
        value: "Demo publik",
        label: "Frontend terverifikasi",
        description:
          "Demo live dapat diakses dan repositori frontend tersedia publik.",
      },
    ],
    lessonsLearned: [
      "Frontend dengan RBAC dan banyak modul dapat didemokan secara publik, tetapi integrasi data end-to-end baru dapat dipastikan ketika backend API aktif dan dapat diakses.",
    ],
    screenshots: [
      {
        src: "/projects/golden-gate-dashboard.jpg",
        alt: "Halaman utama Golden Gate School Dashboard",
        caption:
          "Halaman utama Golden Gate School Palu—informasi PPDB, program, dan navigasi menuju portal sekolah.",
      },
    ],
    githubUrl: "https://github.com/Niervash/Golden-Gate-Dashboard",
    repositories: [],
    demoUrl: "https://golden-gate-dashboard.vercel.app",
    presentationUrl: null,
    status: "partial",
    statusNote:
      "Demo live dan repositori frontend terverifikasi. Repositori backend tidak dipublikasikan; STATUS_INTEGRASI_BACKEND.txt menegaskan status terintegrasi tidak otomatis berarti API aktif, sehingga integrasi data end-to-end belum terverifikasi.",
    featured: false,
  },
  {
    id: 8,
    title: "Lapor Parkir",
    slug: "lapor-parkir",
    category: ["Frontend", "Machine Learning"],
    tags: ["Civic Tech", "Parking Reporting", "Flask API"],
    description:
      "Aplikasi pelaporan parkir liar dengan peta interaktif dan layanan prediksi ML berbasis Flask.",
    overview:
      "Lapor Parkir menggabungkan aplikasi frontend untuk pelaporan parkir (peta laporan serta dashboard pengguna dan admin) dengan layanan machine learning Flask yang memprediksi status pelaporan parkir. Kedua bagian berada di repositori terpisah dan ditampilkan sebagai satu proyek.",
    objective:
      "Memudahkan masyarakat melaporkan parkir liar secara terpetakan dan menyediakan layanan prediksi untuk mengolah data laporan.",
    projectType:
      "Aplikasi pelaporan berbasis peta + layanan machine learning",
    users: "Masyarakat pelapor, pengguna terdaftar, dan admin.",
    problem:
      "Laporan parkir liar perlu tercatat lengkap dengan lokasi dan dapat ditinjau petugas. Dibutuhkan antarmuka pelaporan yang sederhana sekaligus layanan prediksi untuk mengolah data laporan.",
    solution:
      "Frontend Lapor Parkir menyediakan peta laporan (Leaflet), formulir tambah laporan, tabel data, statistik (Recharts), serta dashboard untuk pengguna dan admin. Layanan ML Flask menyediakan endpoint prediksi Petugas_parkir dan Parkir_Liar yang mengembalikan Status Pelaporan dan Akurasi Prediksi.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React 19",
        purpose: "Membangun antarmuka pelaporan dan dashboard.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk data laporan dan komponen.",
      },
      {
        name: "Vite",
        purpose: "Tooling pengembangan dan build frontend.",
      },
      {
        name: "Tailwind CSS v4 & Ant Design 6",
        purpose: "Styling dan komponen UI.",
      },
      {
        name: "Leaflet & react-leaflet",
        purpose: "Peta interaktif untuk menampilkan laporan.",
      },
      {
        name: "Axios",
        purpose: "Klien HTTP untuk API backend.",
      },
      {
        name: "Recharts",
        purpose: "Visualisasi statistik laporan.",
      },
      {
        name: "Framer Motion",
        purpose: "Animasi antarmuka.",
      },
      {
        name: "Flask (Python)",
        purpose: "Framework API layanan prediksi ML.",
      },
      {
        name: "pandas & scikit-learn",
        purpose: "Pengolahan data dan pelatihan model.",
      },
      {
        name: "joblib",
        purpose: "Menyimpan dan memuat model .pkl.",
      },
      {
        name: "Gunicorn",
        purpose: "Server WSGI Flask yang tercantum di requirements.",
      },
    ],
    features: [
      {
        title: "Peta laporan",
        description: "Laporan ditampilkan pada peta interaktif Leaflet.",
      },
      {
        title: "Tambah laporan",
        description: "Formulir pelaporan parkir liar melalui modal.",
      },
      {
        title: "Dashboard pengguna & admin",
        description: "Halaman berbeda untuk pengguna dan admin.",
      },
      {
        title: "Statistik & tabel laporan",
        description:
          "Data laporan disajikan dalam tabel dan visualisasi statistik.",
      },
      {
        title: "Autentikasi",
        description: "Akses pengguna terdaftar melalui halaman masuk.",
      },
      {
        title: "Landing page",
        description: "Bagian hero, about, dan how-it-works.",
      },
      {
        title: "API prediksi petugas parkir",
        description:
          "POST /Petugas_parkir dengan input Lokasi dan Identitas_Petugas, mengembalikan Status Pelaporan dan Akurasi Prediksi.",
      },
      {
        title: "API prediksi parkir liar",
        description:
          "POST /Parkir_Liar dengan input Deskripsi_Masalah, Jenis_Kendaraan, dan Waktu.",
      },
      {
        title: "Model & notebook",
        description:
          "Model .pkl, notebook pelatihan, dan aset evaluasi tersedia di repositori ML.",
      },
    ],
    businessWorkflow: [
      {
        title: "Buka aplikasi",
        description:
          "Pengguna melihat landing page dan peta laporan parkir.",
      },
      {
        title: "Tambah laporan",
        description: "Pengguna mengisi formulir laporan melalui modal.",
      },
      {
        title: "Laporan tercatat",
        description:
          "Laporan ditampilkan di peta, tabel, dan statistik dashboard.",
      },
      {
        title: "Tinjau dashboard",
        description:
          "Pengguna dan admin mengakses dashboard masing-masing untuk memantau laporan.",
      },
      {
        title: "Prediksi ML (layanan terpisah)",
        description:
          "Layanan Flask menerima input laporan dan mengembalikan Status Pelaporan beserta Akurasi Prediksi.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Frontend React 19 + Vite",
        description:
          "UI dibangun dengan TypeScript, Tailwind 4, Ant Design 6, Leaflet/react-leaflet, Recharts, dan Framer Motion.",
      },
      {
        title: "Data layer frontend",
        description:
          "Axios memanggil backend API yang beralamat di https://parkir-production-b2ec.up.railway.app.",
      },
      {
        title: "Halaman & komponen",
        description:
          "Landing page, peta laporan, modal tambah laporan, tabel, dan dashboard pengguna/admin.",
      },
      {
        title: "Layanan ML Flask",
        description:
          "Flask memuat model joblib; POST /Petugas_parkir (Lokasi, Identitas_Petugas) dan POST /Parkir_Liar (Deskripsi_Masalah, Jenis_Kendaraan, Waktu) mengembalikan Status Pelaporan dan Akurasi Prediksi.",
      },
      {
        title: "Training & artefak",
        description:
          "pandas dan scikit-learn digunakan untuk train-test split serta classification report; model disimpan sebagai file .pkl.",
      },
    ],
    challenges: [
      {
        challenge:
          "Layanan prediksi harus menangani dua jenis input yang berbeda.",
        solution:
          "Dua endpoint Flask terpisah: /Petugas_parkir dan /Parkir_Liar, masing-masing dengan input dan model sendiri.",
        reason:
          "Input laporan petugas dan parkir liar memiliki field yang berbeda.",
      },
    ],
    results: [
      {
        value: "2 repositori",
        label: "Frontend + ML",
        description:
          "Frontend React (LAPOR-PARKIR-FE-NFEW) dan layanan ML Flask (LAPOR-PARKIR-ML-TRAIN-NOT-PRODUCTION).",
      },
      {
        value: "2 endpoint",
        label: "Prediksi ML",
        description:
          "POST /Petugas_parkir dan POST /Parkir_Liar mengembalikan Status Pelaporan dan Akurasi Prediksi.",
      },
      {
        value: "1 proyek",
        label: "Konsolidasi",
        description:
          "Frontend dan layanan ML yang sebelumnya terpisah ditampilkan sebagai satu studi kasus.",
      },
    ],
    lessonsLearned: [
      "Memisahkan frontend dan layanan ML memudahkan pengembangan masing-masing, tetapi konsistensi path model dan status layanan produksi perlu dipastikan sebelum integrasi penuh.",
    ],
    screenshots: [
      {
        src: "/projects/lapor-parkir.jpg",
        alt: "Landing page Lapor Parkir dengan ajakan melaporkan parkir liar",
        caption:
          "Landing page Lapor Parkir—diambil dari build lokal repositori frontend, bukan demo publik.",
      },
    ],
    githubUrl: "https://github.com/Niervash/LAPOR-PARKIR-FE-NFEW",
    repositories: [
      {
        label: "Frontend — React + Vite",
        url: "https://github.com/Niervash/LAPOR-PARKIR-FE-NFEW",
        note: "Aplikasi pelaporan parkir (peta, formulir, dashboard).",
      },
      {
        label: "Machine Learning — Flask",
        url: "https://github.com/Niervash/LAPOR-PARKIR-ML-TRAIN-NOT-PRODUCTION",
        note: "Layanan prediksi ML; nama repositori menandakan belum untuk produksi.",
      },
    ],
    demoUrl: null,
    presentationUrl: null,
    status: "partial",
    statusNote:
      "Kedua repositori publik telah diperiksa. Screenshot diambil dari build lokal repositori frontend (bukan demo publik). Layanan ML memiliki catatan path model dan Parkir.py yang ditandai tidak digunakan lagi; runtime end-to-end belum diverifikasi.",
    featured: false,
  },
  {
    id: 9,
    title: "Teratur POS",
    slug: "teratur-pos",
    category: ["Frontend"],
    tags: ["POS", "F&B Management"],
    description:
      "Aplikasi POS dan manajemen F&B (TERATUR.ID) dengan kasir multi-channel, laporan, dan analisis stok.",
    overview:
      "Teratur POS (TERATUR.ID - Smart F&B Management) adalah aplikasi kasir dan manajemen keuangan untuk bisnis F&B. Aplikasi menangani transaksi dine-in, take-away, GoFood, dan GrabFood, member/loyalty, karyawan, pengeluaran, laporan profitabilitas, hingga analisis harga dan stok.",
    objective:
      "Membantu pemilik dan staf F&B mengelola transaksi harian, biaya, dan performa bisnis dalam satu aplikasi.",
    projectType: "Aplikasi web POS & manajemen F&B (frontend + API)",
    users: "Pemilik usaha F&B, kasir/staf, dan admin operasional.",
    problem:
      "Bisnis F&B menangani transaksi dari berbagai kanal penjualan sekaligus harus memantau HPP, pengeluaran, dan stok. Tanpa sistem terintegrasi, pemilik sulit melihat profitabilitas dan pergerakan stok secara utuh.",
    solution:
      "Teratur POS menyatukan kasir untuk dine-in, take-away, GoFood, dan GrabFood; katalog produk; member & poin; karyawan; pengeluaran; laporan profitabilitas; serta analisis harga, Pareto, dan pembelian. Aplikasi juga memiliki penyimpanan lokal (localStorage) sebagai fallback saat API tidak tersedia.",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "React 18",
        purpose: "Membangun antarmuka kasir dan dashboard.",
      },
      {
        name: "TypeScript",
        purpose: "Tipe statis untuk data dan komponen.",
      },
      {
        name: "Vite 5",
        purpose: "Tooling pengembangan dan build.",
      },
      {
        name: "Tailwind CSS 3 & Radix UI",
        purpose: "Styling dan komponen UI.",
      },
      {
        name: "Ant Design 5",
        purpose: "Komponen UI untuk tabel dan formulir.",
      },
      {
        name: "TanStack Query 5",
        purpose: "Pengelolaan data dari API.",
      },
      {
        name: "React Router 6",
        purpose: "Routing halaman aplikasi.",
      },
      {
        name: "React Hook Form + Zod",
        purpose: "Formulir dan validasi input.",
      },
      {
        name: "Recharts & ECharts",
        purpose: "Visualisasi laporan dan analisis.",
      },
      {
        name: "Framer Motion",
        purpose: "Animasi antarmuka.",
      },
      {
        name: "Capacitor 8 & vite-plugin-pwa",
        purpose: "Dukungan PWA dan pembungkusan aplikasi mobile.",
      },
      {
        name: "Vitest",
        purpose: "Pengujian unit.",
      },
    ],
    features: [
      {
        title: "Kasir multi-channel",
        description:
          "Transaksi Dine-in, Take-away, serta pesanan online GoFood dan GrabFood.",
      },
      {
        title: "Produk & HPP",
        description:
          "Katalog produk dan kalkulasi HPP (BBB + BTKL + BOP) otomatis per menu.",
      },
      {
        title: "Member & loyalty",
        description: "Member dengan sistem poin dan diskon otomatis.",
      },
      {
        title: "Karyawan & pengeluaran",
        description:
          "Halaman Employees dan Expenses untuk data staf dan biaya operasional.",
      },
      {
        title: "Laporan profitabilitas",
        description: "Laporan keuangan dan profitabilitas usaha.",
      },
      {
        title: "Analisis harga, Pareto & pembelian",
        description:
          "Halaman AnalisisHarga, AnalisisPareto (stok bahan baku), dan AnalisisPembelian.",
      },
      {
        title: "Master data",
        description: "Master gudang, kategori, dan satuan.",
      },
      {
        title: "PWA & mobile",
        description:
          "Dukungan PWA (vite-plugin-pwa) dan Capacitor 8 untuk aplikasi mobile.",
      },
      {
        title: "Penyimpanan lokal",
        description:
          "Produk, bahan, dan data awal disimpan di localStorage sebagai fallback saat API tidak tersedia.",
      },
    ],
    businessWorkflow: [
      {
        title: "Buka aplikasi",
        description: "Pengguna login dan membuka dashboard.",
      },
      {
        title: "Pilih kanal & produk",
        description:
          "Kasir memilih kanal penjualan (Dine-in, Take-away, GoFood, GrabFood) dan produk.",
      },
      {
        title: "Hitung transaksi",
        description:
          "HPP dihitung dari BBB + BTKL + BOP; member mendapatkan poin/diskon.",
      },
      {
        title: "Catat operasional",
        description:
          "Transaksi, pengeluaran, karyawan, dan stok tercatat di modul terkait.",
      },
      {
        title: "Tinjau laporan & analisis",
        description:
          "Pemilik melihat laporan profitabilitas serta analisis harga, Pareto, dan pembelian.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Frontend React 18 + Vite 5",
        description:
          "UI dibangun dengan Tailwind 3, Radix UI, Ant Design 5, dan animasi Framer Motion.",
      },
      {
        title: "Routing, state & form",
        description:
          "React Router 6 untuk halaman, TanStack Query 5 untuk data, serta React Hook Form + Zod untuk formulir.",
      },
      {
        title: "API layer",
        description:
          "src/lib/api.ts memakai fetch ke API (VITE_API_URL dengan default URL ngrok) dan menyertakan token teratur_token dari localStorage.",
      },
      {
        title: "Fallback lokal",
        description:
          "Data produk, bahan, dan data awal memiliki fallback localStorage (ProductList/DataInitializer) saat API tidak tersedia.",
      },
      {
        title: "Laporan & distribusi",
        description:
          "Recharts/ECharts untuk visualisasi; vite-plugin-pwa dan Capacitor 8 untuk distribusi web/mobile.",
      },
    ],
    challenges: [
      {
        challenge:
          "Aplikasi tetap dapat digunakan saat API eksternal tidak tersedia.",
        solution:
          "Data produk, bahan, dan data awal memakai fallback localStorage di sisi klien.",
      },
      {
        challenge:
          "Transaksi F&B perlu menghitung biaya pokok, bukan hanya total jual.",
        solution: "HPP dihitung dari BBB + BTKL + BOP per menu.",
      },
      {
        challenge:
          "Aplikasi perlu dapat dipasang seperti aplikasi mobile.",
        solution: "Didukung PWA (vite-plugin-pwa) dan Capacitor 8.",
      },
    ],
    results: [
      {
        value: "4 kanal",
        label: "Penjualan",
        description: "Dine-in, Take-away, GoFood, dan GrabFood.",
      },
      {
        value: "Demo publik",
        label: "Terverifikasi",
        description:
          "Demo live dan repositori publik dapat diakses.",
      },
      {
        value: "PWA + Mobile",
        label: "Distribusi",
        description: "Dukungan PWA dan Capacitor 8.",
      },
    ],
    lessonsLearned: [
      "Fallback localStorage membantu demo tetap berjalan tanpa API, tetapi data yang tersimpan di perangkat tidak otomatis tersinkron dengan server.",
    ],
    screenshots: [
      {
        src: "/projects/teratur-pos.jpg",
        alt: "Landing page TERATUR.ID dengan headline Kelola Biaya Produksi dengan Presisi",
        caption:
          "Landing page TERATUR.ID (Teratur POS)—kalkulasi HPP, tracking margin, laporan keuangan, dan multi-role access control.",
      },
    ],
    githubUrl: "https://github.com/Niervash/Teratur-ID--POS-",
    repositories: [],
    demoUrl: "https://teratur-id.vercel.app",
    presentationUrl: null,
    status: "verified",
    statusNote:
      "Demo live (teratur-id.vercel.app) dan repositori publik telah diperiksa. Aplikasi memakai API eksternal dengan fallback localStorage; data pada demo lokal tidak otomatis tersinkron dengan server.",
    featured: false,
  },
  {
    id: 10,
    title: "Image Augmentation",
    slug: "image-augmentation",
    coverImage: { src: "/projects/image-augmentation.svg", alt: "Ilustrasi variasi citra batik melalui augmentasi" },
    category: ["Machine Learning", "Data Science"],
    tags: ["Computer Vision", "Data Preprocessing"],
    description:
      "Skrip augmentasi citra batik menggunakan TensorFlow/Keras ImageDataGenerator dan scikit-image.",
    overview:
      "Image Augmentation adalah repositori berisi skrip Python (batik_augmented.py) untuk menghasilkan variasi citra batik menggunakan TensorFlow/Keras ImageDataGenerator dan scikit-image. Output augmentasi disimpan sebagai file PNG di folder data_augmented.",
    objective:
      "Memperbanyak variasi data citra batik secara otomatis untuk mendukung pelatihan model computer vision.",
    projectType: "Skrip / pipeline augmentasi data (machine learning)",
    users: "Pengembang model computer vision (tahap persiapan data).",
    problem:
      "Model computer vision membutuhkan variasi data pelatihan yang cukup. Skrip augmentasi diperlukan agar citra batik dapat divariasikan secara otomatis dan konsisten sebelum pelatihan model.",
    solution:
      "Skrip membaca folder citra sumber batik_skripsi/ dengan ImageDataGenerator, menerapkan rotasi 0–45°, pergeseran lebar/tinggi 0,2, shear 0,2, zoom 0,2, horizontal flip, dan fill mode reflect, lalu menyimpan hasilnya sebagai PNG 150×150 di data_augmented dengan prefix aug. Augmentasi dibatasi sekitar 150 batch (batch size 15).",
    role: "",
    contributions: noContributions(),
    technologies: [
      {
        name: "Python",
        purpose: "Bahasa skrip augmentasi.",
      },
      {
        name: "TensorFlow",
        purpose: "Runtime deep learning yang digunakan skrip.",
      },
      {
        name: "Keras",
        purpose: "ImageDataGenerator untuk augmentasi dan pembacaan folder citra.",
      },
      {
        name: "scikit-image",
        purpose:
          "Dependensi yang dicantumkan di requirements dan diimpor di skrip.",
      },
    ],
    features: [
      {
        title: "Augmentasi geometris",
        description:
          "Rotasi 0–45°, pergeseran lebar/tinggi 0,2, shear 0,2, zoom 0,2, dan horizontal flip.",
      },
      {
        title: "Fill mode reflect",
        description:
          "Area kosong hasil transformasi diisi dengan pola refleksi citra.",
      },
      {
        title: "Output PNG 150×150",
        description:
          "Hasil disimpan ke data_augmented/ dengan prefix aug dalam format PNG, color mode RGB.",
      },
      {
        title: "Batas batch",
        description:
          "Generator berjalan dengan batch size 15 dan berhenti setelah melewati 150 batch.",
      },
    ],
    businessWorkflow: [
      {
        title: "Siapkan citra sumber",
        description:
          "Folder batik_skripsi/ berisi citra batik yang akan divariasikan.",
      },
      {
        title: "Jalankan skrip",
        description: "Skrip batik_augmented.py dijalankan.",
      },
      {
        title: "Transformasi citra",
        description:
          "Generator menerapkan transformasi acak pada citra berukuran 150×150.",
      },
      {
        title: "Simpan output",
        description:
          "Hasil augmentasi tersimpan di data_augmented/ sebagai file PNG.",
      },
      {
        title: "Siap untuk pelatihan",
        description:
          "Folder output dapat digunakan sebagai data pelatihan model.",
      },
    ],
    technicalWorkflow: [
      {
        title: "Input",
        description:
          "Direktori batik_skripsi/ dibaca melalui flow_from_directory.",
      },
      {
        title: "Preprocessing",
        description:
          "Resize target 150×150, color mode RGB, dan batch size 15.",
      },
      {
        title: "Augmentasi",
        description:
          "ImageDataGenerator menerapkan rotasi, shift, shear, zoom, horizontal flip, dan fill mode reflect.",
      },
      {
        title: "Output",
        description:
          "save_to_dir=data_augmented, prefix aug, format PNG; loop berhenti setelah indeks batch melewati 150.",
      },
    ],
    challenges: [
      {
        challenge:
          "Menambah variasi citra tanpa mengubah data sumber.",
        solution:
          "Generator augmentasi membaca folder batik_skripsi/ dan menulis hasil ke folder terpisah data_augmented/.",
      },
      {
        challenge:
          "Jumlah variasi perlu dibatasi agar proses tidak berjalan tanpa henti.",
        solution:
          "Loop dihentikan setelah indeks batch melewati 150.",
      },
    ],
    results: [
      {
        value: "150×150",
        label: "Ukuran output",
        description:
          "Citra hasil resize dan augmentasi disimpan sebagai PNG RGB.",
      },
      {
        value: "±150 batch",
        label: "Batas output",
        description:
          "Batch size 15; setiap batch disimpan dengan prefix aug.",
      },
    ],
    lessonsLearned: [
      "Augmentasi berbasis generator memudahkan pembuatan variasi citra dalam jumlah banyak; parameter dan jumlah output perlu disesuaikan dengan kebutuhan pelatihan.",
    ],
    screenshots: [],
    githubUrl: "https://github.com/Niervash/Image-Augmentation",
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "verified",
    statusNote:
      "Repositori publik berisi batik_augmented.py, README, dan requirements.txt; proyek ini berupa skrip tanpa antarmuka atau demo web.",
    featured: true,
  },
  ...mlProjects,
];

const featuredPriority = [
  "mineral-classification-cnn",
  "customer-churn-prediction",
  "industrial-predictive-maintenance",
  "image-augmentation",
];

export const featuredProjects: Project[] = projects
  .filter((project) => project.featured)
  .sort((a, b) => {
    const rank = (project: Project) => {
      const index = featuredPriority.indexOf(project.slug);
      return index < 0 ? featuredPriority.length : index;
    };
    return rank(a) - rank(b);
  });

export const otherProjects: Project[] = projects.filter(
  (project) => !project.featured,
);

/**
 * Cari proyek berdasarkan slug (utama) atau id numerik (kompatibilitas URL lama).
 */
export const getProjectByIdentifier = (
  identifier: string,
): Project | undefined => {
  const normalized = identifier.trim().toLowerCase();
  return projects.find(
    (project) =>
      project.slug.toLowerCase() === normalized ||
      String(project.id) === normalized,
  );
};

export default projects;
