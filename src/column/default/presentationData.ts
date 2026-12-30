export interface PortfolioPresentation {
  /** Judul yang tampil di halaman viewer */
  title: string;
  /** Deskripsi singkat presentasi */
  description: string;
  /**
   * Lokasi file presentasi (.pptx) yang dapat diakses publik.
   * Letakkan file di public/presentations/portfolio.pptx
   * sehingga dapat diakses di "/presentations/portfolio.pptx".
   * File yang tidak ada tidak akan menampilkan tombol apa pun.
   */
  fileUrl: string;
  /** Nama file saat diunduh */
  downloadFileName: string;
  /**
   * Lokasi file PDF (opsional). Isi null jika tidak menyediakan PDF.
   * Letakkan file di public/presentations/portfolio.pdf
   */
  pdfUrl: string | null;
  /** Nama file PDF saat diunduh */
  pdfDownloadFileName: string;
}

const portfolioPresentation: PortfolioPresentation = {
  title: "Portfolio Presentation",
  description:
    "Presentasi singkat mengenai profil, keahlian, project, dan pencapaian saya.",
  fileUrl: "/presentations/portfolio.pptx",
  downloadFileName: "Julian-Witjaksono-Portfolio.pptx",
  pdfUrl: "/presentations/portfolio.pdf",
  pdfDownloadFileName: "Julian-Witjaksono-Portfolio.pdf",
};

export default portfolioPresentation;
