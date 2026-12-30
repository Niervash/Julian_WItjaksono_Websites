export interface Certificate {
  /** ID unik untuk setiap sertifikat */
  id: string;
  /** Nama sertifikat */
  title: string;
  /** Lembaga / organisasi penerbit sertifikat */
  issuer: string;
  /** Tanggal sertifikat, contoh: "12 Agustus 2024" atau "2024" */
  date: string;
  /**
   * URL gambar sertifikat.
   * - File lokal: letakkan gambar di folder public/certificates/
   *   lalu isi dengan "/certificates/nama-file.jpg"
   * - Atau gunakan URL publik (mis. Google Drive thumbnail)
   */
  imageUrl: string;
}

/**
 * Daftar sertifikat yang ditampilkan di section Certificates.
 * Tambahkan objek baru ke array ini untuk menampilkan sertifikat.
 *
 * Contoh:
 * {
 *   id: "cert-1",
 *   title: "Nama Sertifikat",
 *   issuer: "Nama Penerbit",
 *   date: "2024",
 *   imageUrl: "/certificates/nama-file.jpg",
 * },
 */
export const certificates: Certificate[] = [];

export default certificates;
