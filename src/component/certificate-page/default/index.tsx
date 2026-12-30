import React, { useCallback, useEffect, useState } from "react";
import { X, Award, Calendar, ZoomIn } from "lucide-react";
import { certificates } from "../../../column";
import type { Certificate } from "../../../column";

const CERTIFICATE_FALLBACK_IMAGE = "/images/certificate-placeholder.svg";

const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget;
  if (image.getAttribute("src") !== CERTIFICATE_FALLBACK_IMAGE) {
    image.src = CERTIFICATE_FALLBACK_IMAGE;
  }
};

const CertificatesPage: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const openModal = (cert: Certificate) => {
    setSelectedCert(cert);
  };

  const closeModal = useCallback(() => {
    setSelectedCert(null);
  }, []);

  useEffect(() => {
    if (!selectedCert) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert, closeModal]);

  return (
    <section id="certificates" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Credentials & Achievements
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
            Sertifikat & Lisensi
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-sans mt-2">
            Dokumentasi sertifikasi akademik & profesional yang telah saya raih.
          </p>
        </div>

        {/* Certificates Grid */}
        {certificates.length === 0 ? (
          <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl px-6 py-14 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Award size={24} />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-sans">
              Belum ada sertifikat untuk ditampilkan
            </h3>
            <p className="text-slate-500 text-sm font-sans mt-1">
              Sertifikat akan segera dipublikasikan di halaman ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="group bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Image Preview */}
                <button
                  type="button"
                  onClick={() => openModal(cert)}
                  aria-label={`View Certificate: ${cert.title}`}
                  className="relative block w-full aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100 text-left cursor-zoom-in"
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    loading="lazy"
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-lg shadow flex items-center gap-1.5 font-sans">
                      <ZoomIn size={14} /> Perbesar
                    </span>
                  </span>
                </button>

                {/* Content */}
                <div className="p-5 flex flex-col grow gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-sans">
                    <span className="flex items-center gap-1.5 text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded min-w-0">
                      <Award size={13} className="shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 shrink-0">
                      <Calendar size={13} /> {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-sans leading-snug line-clamp-2">
                    {cert.title}
                  </h3>

                  <div className="mt-auto pt-2">
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold font-sans bg-slate-100 text-slate-800 hover:bg-slate-900 hover:text-white transition-colors"
                    >
                      <ZoomIn size={14} /> View Certificate
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal Image Viewer */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={closeModal}
          className="fixed inset-0 bg-slate-900/80 z-[60] flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative bg-white rounded-2xl p-4 sm:p-6 max-w-4xl w-full shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-sans leading-snug pr-2">
                  {selectedCert.title}
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 font-sans">
                  <span className="flex items-center gap-1.5 text-blue-600 font-semibold">
                    <Award size={13} /> {selectedCert.issuer}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Calendar size={13} /> {selectedCert.date}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup preview sertifikat"
                className="shrink-0 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-auto flex justify-center bg-slate-50 rounded-xl p-2 border border-slate-100">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                onError={handleImageError}
                className="max-h-[65vh] max-w-full w-auto object-contain rounded-lg shadow-sm"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors font-sans"
              >
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificatesPage;
