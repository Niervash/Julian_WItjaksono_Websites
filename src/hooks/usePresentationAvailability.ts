import { useEffect, useState } from "react";
import { portfolioPresentation } from "../column";

export type PresentationStatus = "checking" | "available" | "unavailable";

export interface PresentationAvailability {
  status: PresentationStatus;
  hasPptx: boolean;
  hasPdf: boolean;
}

/**
 * Cek apakah file presentasi benar-benar tersedia sebelum menampilkan
 * tombol/tautan. File yang tidak ada tidak boleh menghasilkan tombol kosong.
 */
const isFileAvailable = async (url: string | null): Promise<boolean> => {
  if (!url) return false;
  try {
    const response = await fetch(url, {
      method: "HEAD",
      cache: "no-store",
    });
    if (!response.ok) return false;

    const contentType = (
      response.headers.get("content-type") || ""
    ).toLowerCase();
    // Vite dev server / SPA fallback mengembalikan index.html (text/html)
    // untuk file yang tidak ada; anggap tidak tersedia.
    if (contentType.includes("text/html")) return false;

    return true;
  } catch {
    return false;
  }
};

const usePresentationAvailability = (): PresentationAvailability => {
  const [availability, setAvailability] = useState<PresentationAvailability>({
    status: "checking",
    hasPptx: false,
    hasPdf: false,
  });

  useEffect(() => {
    let active = true;

    const checkPresentation = async () => {
      const [hasPptx, hasPdf] = await Promise.all([
        isFileAvailable(portfolioPresentation.fileUrl),
        isFileAvailable(portfolioPresentation.pdfUrl),
      ]);

      if (!active) return;

      setAvailability({
        status: hasPptx || hasPdf ? "available" : "unavailable",
        hasPptx,
        hasPdf,
      });
    };

    void checkPresentation();

    return () => {
      active = false;
    };
  }, []);

  return availability;
};

export default usePresentationAvailability;
