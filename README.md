# Julian Witjaksono — Portfolio Website

Website portfolio pribadi yang dibangun dengan React, TypeScript, Vite, Tailwind CSS, dan React Router.

## Fitur

- Landing page: About Me, Projects, Certificates, Skills, Contact.
- Section **Project & Portfolio**:
  - 6 proyek unggulan + section **Other Projects**.
  - Filter multi-kategori: All Projects, Frontend, Backend, Full Stack, Machine Learning, Data Science (satu proyek dapat memiliki beberapa kategori).
  - Kartu proyek menampilkan screenshot (atau placeholder yang jelas), nama, kategori, deskripsi singkat, tech stack, status verifikasi, serta tombol **View Case Study**, **Live Demo** (jika ada), dan **GitHub** (jika repo publik).
  - Tombol **View Portfolio PPT** muncul hanya jika file presentasi benar-benar tersedia.
- Halaman **studi kasus** (`/projects/:slug`, tetap mendukung `/projects/:id` numerik lama) berisi bagian A–L:
  - A. Project Overview, B. Business Problem, C. Solution, D. My Contribution, E. Business Workflow, F. Technical Workflow, G. Technology Stack (beserta fungsi tiap teknologi), H. Key Features, I. Screenshots (dengan lightbox + placeholder), J. Challenges & Solutions, K. Results & Lessons Learned, L. Project Links.
  - Bagian tanpa data ditampilkan sebagai placeholder jujur atau disembunyikan; tautan hanya muncul jika URL tersedia.
- Halaman **Portfolio Presentation** (`/portfolio-ppt`): viewer PPTX (Microsoft Office Online Viewer) dan/atau PDF, tab pilihan format bila keduanya tersedia, serta tombol unduh yang muncul hanya jika file ada.
- Halaman CV (`/cv`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev       # development server (Vite)
npm run build     # type-check + build production ke folder dist/
npm start         # jalankan server production (server.js) di PORT / 3000
npm run lint      # ESLint
```

## Mengelola Data

Semua data terpusat di folder `src/column/default/` dan diekspor lewat `src/column/index.tsx`.

### 1. Menambahkan Sertifikat

File data: `src/column/default/certificateData.ts`

1. Simpan gambar sertifikat di `public/certificates/` (format gambar: jpg, png, webp).
2. Tambahkan objek ke array `certificates`:

```ts
{
  id: "cert-1",
  title: "Nama Sertifikat",
  issuer: "Nama Penerbit",
  date: "2024",
  imageUrl: "/certificates/nama-file.jpg",
}
```

`imageUrl` juga bisa diisi URL publik (misalnya thumbnail Google Drive).

### 2. Menambahkan / Memperbarui Proyek

File data: `src/column/default/projectData.ts`

Data memakai satu array `projects`. Field `featured: true` menempatkan proyek di grid unggulan, sedangkan `featured: false` menempatkannya di section **Other Projects**. `featuredProjects` dan `otherProjects` diturunkan otomatis dari array tersebut.

Skema field:

| Field | Keterangan |
| --- | --- |
| `id`, `slug`, `title` | Identitas proyek. `slug` dipakai di URL (`/projects/:slug`). |
| `category` | Array kategori untuk filter: `"Frontend"`, `"Backend"`, `"Full Stack"`, `"Machine Learning"`, `"Data Science"` (boleh lebih dari satu). |
| `tags` | Label tambahan yang tampil di kartu & detail. |
| `description` | Deskripsi singkat untuk kartu. |
| `overview`, `objective`, `projectType`, `users` | Isi bagian Project Overview. |
| `problem`, `solution` | Isi Business Problem & Solution. |
| `role` | Peran Anda di proyek. **Kosongkan jika belum yakin.** |
| `contributions` | Objek `{ responsibilities, featuresImplemented, technicalDecisions, teamCollaboration }`. |
| `technologies` | Array `{ name, purpose }` — nama teknologi + fungsinya di proyek. |
| `features` | Array `{ title, description }`. |
| `businessWorkflow`, `technicalWorkflow` | Array langkah `{ title, description }` yang ditampilkan berurutan. |
| `challenges` | Array `{ challenge, solution, reason? }`. |
| `results` | Array `{ label, value?, description }`. |
| `lessonsLearned` | Array string. |
| `screenshots` | Array `{ src, alt, caption }`. Screenshot pertama dipakai sebagai cover kartu. |
| `githubUrl` | URL repo utama untuk tombol GitHub di kartu (isi `null` jika tidak dipublikasikan). |
| `repositories` | Array `{ label, url, note? }` untuk repo tambahan (mis. frontend + backend) di bagian Project Links. |
| `demoUrl` | URL demo live (isi `null` jika tidak ada). |
| `presentationUrl` | URL presentasi khusus proyek (isi `null` jika tidak ada). |
| `status` | `"verified"` (Terverifikasi), `"partial"` (Terverifikasi sebagian), atau `"unverified"` (Belum terverifikasi publik). |
| `statusNote` | Penjelasan jujur mengenai apa yang terverifikasi dan apa yang belum. |
| `featured` | `true` untuk proyek unggulan, `false` untuk Other Projects. |

Aturan penting:

- Jangan mengisi fitur, kontribusi, hasil pengujian, atau metrik yang belum benar-benar ada.
- Tombol **GitHub** hanya muncul jika `githubUrl` diisi; tombol **Live Demo** hanya muncul jika `demoUrl` diisi.
- Jangan menautkan repositori privat.
- Jika kontribusi pribadi belum diisi, halaman detail menampilkan placeholder jujur (tidak mengklaim authorship).

Contoh objek minimal:

```ts
{
  id: 11,
  title: "Nama Proyek Baru",
  slug: "nama-proyek-baru",
  category: ["Frontend"],
  tags: ["Web Application"],
  description: "Deskripsi singkat untuk kartu proyek.",
  overview: "Deskripsi proyek untuk halaman detail.",
  objective: "Tujuan proyek.",
  projectType: "Aplikasi web frontend",
  users: "Siapa penggunanya.",
  problem: "Masalah yang diselesaikan.",
  solution: "Solusi yang dibangun.",
  role: "",
  contributions: {
    responsibilities: [],
    featuresImplemented: [],
    technicalDecisions: [],
    teamCollaboration: "",
  },
  technologies: [{ name: "React", purpose: "Membangun antarmuka." }],
  features: [{ title: "Fitur A", description: "Penjelasan fitur A." }],
  businessWorkflow: [{ title: "Langkah 1", description: "Penjelasan." }],
  technicalWorkflow: [{ title: "Langkah 1", description: "Penjelasan." }],
  challenges: [{ challenge: "Tantangan", solution: "Solusi" }],
  results: [{ label: "Hasil", description: "Penjelasan hasil." }],
  lessonsLearned: [],
  screenshots: [],
  githubUrl: null,
  repositories: [],
  demoUrl: null,
  presentationUrl: null,
  status: "unverified",
  statusNote: "Penjelasan status verifikasi.",
  featured: false,
}
```

### 3. Mengganti / Menambah Screenshot Proyek

1. Letakkan file gambar di `public/projects/` (mis. `public/projects/nama-proyek.jpg`).
2. Tambahkan/ubah entri `screenshots` pada proyek terkait:

```ts
screenshots: [
  {
    src: "/projects/nama-proyek.jpg", // path diawali "/" (langsung dari folder public)
    alt: "Deskripsi gambar untuk aksesibilitas",
    caption: "Keterangan yang tampil di bawah gambar",
  },
],
```

- Screenshot pertama menjadi cover kartu proyek dan hero di halaman detail.
- Jika `screenshots` kosong (`[]`), website menampilkan placeholder jelas (`/images/project-placeholder.svg`) dan label "Screenshot belum tersedia".
- Jika file gambar gagal dimuat, otomatis jatuh ke placeholder yang sama.
- Disarankan gambar rasio 16:9, lebar ±1600px, format JPG/PNG/WebP teroptimasi.

### 4. Mengisi Kontribusi Pribadi

Di `projectData.ts`, isi bagian berikut HANYA sesuai kontribusi nyata Anda:

```ts
role: "Frontend Developer",
contributions: {
  responsibilities: [
    "Membangun antarmuka dashboard untuk peran admin.",
  ],
  featuresImplemented: [
    "Halaman manajemen pengguna (CRUD + validasi form).",
  ],
  technicalDecisions: [
    "Memilih React Query untuk caching data server.",
  ],
  teamCollaboration:
    "Bekerja bersama 2 rekan backend; mengikuti kontrak API yang disepakati.",
},
```

- `teamCollaboration` berupa teks bebas (boleh multi-baris).
- Jangan menulis bahwa Anda mengerjakan seluruh kode jika proyek dikerjakan bersama tim.
- Setelah semua field terisi, placeholder "kontribusi belum diisi" otomatis hilang.

### 5. Menambahkan File Presentasi (PPT / PDF)

File data: `src/column/default/presentationData.ts`

1. Letakkan file PPTX di `public/presentations/portfolio.pptx`.
2. (Opsional) Letakkan file PDF di `public/presentations/portfolio.pdf`.
3. Sesuaikan `title`, `description`, `fileUrl`, `downloadFileName`, `pdfUrl`, dan `pdfDownloadFileName` bila perlu. Jika tidak menyediakan PDF, isi `pdfUrl: null`.
4. Keberadaan file dicek otomatis lewat hook `src/hooks/usePresentationAvailability.ts` (request `HEAD`, dan menolak respons `text/html` dari fallback SPA):
   - Jika PPTX ada: viewer Microsoft Office Online + tombol **Download PPT**.
   - Jika PDF ada: viewer PDF (iframe) + tombol **Download PDF**.
   - Jika keduanya ada: muncul tab untuk memilih tampilan Slide PPT / PDF.
   - Jika keduanya tidak ada: tombol **Lihat Portfolio PPT** (About Me), **View Portfolio PPT** (section Projects & halaman detail), dan tombol unduh tidak dirender; halaman `/portfolio-ppt` menampilkan pesan "Presentasi belum tersedia".
5. Viewer PPTX (Office Online) memerlukan URL publik yang dapat diakses internet (mis. domain produksi). Pada `localhost`, preview PPTX bisa tidak tampil, tetapi tombol Download tetap berfungsi jika file ada. PDF dapat dipreview langsung di lokal.

## Status Verifikasi & Informasi yang Masih Perlu Dilengkapi

Status "Terverifikasi" berarti kode/demo publik sudah diperiksa dan sesuai deskripsi; "Terverifikasi sebagian" berarti sebagian komponen tidak publik atau belum dapat diverifikasi; "Belum terverifikasi publik" berarti belum ada artefak publik dan informasi bersumber dari dokumentasi proyek.

**Perlu dilengkapi oleh pemilik:**

1. **Kontribusi pribadi** (`role`, `contributions`) untuk seluruh 10 proyek — saat ini masih kosong dan ditampilkan sebagai placeholder.
2. **Screenshot asli** untuk: WALLASIDE.Edu, IULIUS.STUDIO, TERATUR, AI-Powered Document Intelligence System, dan Image Augmentation.
3. **File presentasi**: `public/presentations/portfolio.pptx` sudah tersedia (27 slide) sehingga tombol presentasi & viewer PPTX aktif. File PDF (`portfolio.pdf`) belum ada; tambahkan bila ingin menyediakan opsi/unduhan PDF.
4. **Link publik** untuk proyek yang belum memiliki URL terverifikasi:
   - WALLASIDE.Edu, TERATUR, AI-Powered Document Intelligence System: repo/demo belum dapat diakses publik.
   - IULIUS.STUDIO: frontend/demo belum terverifikasi; backend (`IULIUS.STUDIO-BE`) terdeteksi publik di GitHub tetapi sengaja tidak ditautkan karena instruksi untuk tidak menampilkan repositori privat. Jika ingin ditampilkan, tambahkan URL-nya secara eksplisit di `repositories`.
   - Lapor Parkir: tidak ada URL demo UI terverifikasi; layanan ML memiliki catatan repo "not production".
   - Golden Gate School Dashboard: backend tidak publik sehingga integrasi data end-to-end belum terverifikasi.
   - SIKAPAS: backend merupakan fork dengan 2 commit; runtime demo bergantung pada URL API (tunnel sementara) via `VITE_API_URL`.
   - Mineral Classification Using CNN: deployment Phase 2 (aplikasi inference) belum dibuat.
5. **Repository Grade Genie dan Batik Classification** tidak ditampilkan di Other Projects karena repositori tidak dapat diakses publik / kosong. Jika sudah dipublikasikan, tambahkan sebagai proyek baru.

Catatan metrik Mineral Classification: hanya metrik terverifikasi dari artefak evaluasi yang ditampilkan (holdout 27 gambar dan 5-fold cross-validation untuk MobileNetV2). Metrik Custom CNN tidak ditampilkan karena terdapat dua file evaluasi yang saling berbeda angkanya.

## Deployment

### Heroku

Konfigurasi yang sudah disiapkan:

- `Procfile` → `web: node server.js`
- `server.js` → server statis Node.js tanpa dependency tambahan untuk folder `dist/`, mendukung SPA fallback (`/home`, `/cv`, `/projects/:slug`, `/portfolio-ppt`), MIME type yang benar (termasuk `.pptx` dan `.pdf`), serta `GET` dan `HEAD`. File berekstensi yang tidak ditemukan mengembalikan 404 (bukan `index.html`) sehingga pengecekan ketersediaan presentasi/screenshot akurat.
- `package.json` → script `heroku-postbuild` (menjalankan build) dan `start`, serta `engines.node`.

Langkah deploy (butuh Heroku CLI dan akun Heroku):

```bash
heroku login
heroku create nama-app-anda
git push heroku main
heroku open
```

Semua file di `public/` (`certificates/`, `projects/`, `presentations/`) otomatis disalin ke `dist/` saat build sehingga dapat diakses di production.

### Vercel

`vercel.json` tetap dipertahankan (rewrite SPA ke `index.html`). Catatan: pada Vercel, request file yang tidak ada dapat dikembalikan sebagai `index.html`; hook pengecekan presentasi sudah menolak respons `text/html` sehingga tombol tidak menautkan file kosong.

## Struktur Penting

```
public/
  certificates/             # gambar sertifikat
  projects/                 # screenshot & artefak proyek
  presentations/            # file PPT/PDF (portfolio.pptx, portfolio.pdf)
  images/                   # fallback placeholder (project-placeholder.svg, certificate-placeholder.svg)
src/
  column/
    index.tsx               # barrel export data & tipe
    default/
      certificateData.ts
      projectData.ts        # data proyek + tipe + helper getProjectByIdentifier
      presentationData.ts
      cv.json
  hooks/
    usePresentationAvailability.ts  # cek ketersediaan file PPT/PDF
  component/
    about-me/
    certificate-page/
    project/
      default/              # section Projects (filter, featured + other)
      detailpage/           # halaman studi kasus A–L
      status-badge.tsx      # badge status verifikasi
    ppt-page/
  pages/user-pages/
  routes/user-routes/default/
server.js                   # server production untuk Heroku
Procfile                    # konfigurasi proses Heroku
```
